const { getDataConnect } = require("firebase-admin/data-connect");
const { onCall, HttpsError } = require("firebase-functions/v2/https");

const { LambdaClient, InvokeCommand } = require("@aws-sdk/client-lambda");


const { getStorage } = require("firebase-admin/storage");

// Firebase Admin SDKを初期化

const dataConnect = getDataConnect({
  location: "asia-northeast1",
  serviceId: "beach-cleanup-server"
});

// Cloud Functionsの共通設定

// Data Connectから投稿を取得する

async function getGarbagePost(postId) {
  const query = `
    query GetGarbagePost($postId: UUID!) {
      garbagePost(key: { postId: $postId }) {
        postId
        photoUrl
        aiStatus
        user {
          firebaseUid
        }
      }
    }
  `;

  // UUIDをハイフン付きの形式に変換
  const normalizedId = postId
    .replace(/-/g, "")
    .toLowerCase()
    .replace(
      /^(.{8})(.{4})(.{4})(.{4})(.{12})$/,
      "$1-$2-$3-$4-$5"
    );

  const result = await dataConnect.executeGraphqlRead(
    query,
    {
      variables: {
        postId: normalizedId
      }
    }
  );

  return result.data?.garbagePost ?? null;
}

// 危険物として扱うAIラベル
const HAZARDOUS_LABELS = new Set([
  "注射器",
  "ライター",
  "クラゲ"
]);

// AI判定結果をData Connectに保存
async function saveAIResult(postId, aiResult) {

  // AI判定結果の形式を確認
  if (!Array.isArray(aiResult.labels)) {
    throw new Error("AIラベルの形式が不正です");
  }

  const labels = aiResult.labels.map((label) => {

    if (
      typeof label.name !== "string" ||
      !label.name.trim() ||
      typeof label.confidence !== "number" ||
      !Number.isFinite(label.confidence) ||
      label.confidence < 0 ||
      label.confidence > 100
    ) {
      throw new Error("AIラベルのデータが不正です");
    }

    return {
      name: label.name.trim(),
      confidence: label.confidence,
      geometry: label.geometry ?? null
    };
  });

  // 検出数
  const detectedCount = labels.length;

  // 危険物の検出数
  const hazardousCount = labels.filter(
    (label) => HAZARDOUS_LABELS.has(label.name)
  ).length;

  // 検出された種類（重複を除外）
  const labelNames = [
    ...new Set(labels.map((label) => label.name))
  ];

  const summary = labelNames.length > 0
    ? labelNames.join("、")
    : "検出なし";

  const mutation = `
    mutation SaveGarbageAIResult(
      $postId: UUID!
      $hazardous: Boolean!
      $aiResult: String!
      $aiDetails: String!
      $aiDetectedCount: Int!
      $aiHazardousCount: Int!
      $aiImagePath: String
      $aiModelVersion: String
      ) @transaction {

        targetPost: query @redact {
          garbagePost(key: { postId: $postId })
            @check(
              expr: "this.aiStatus == null || this.aiStatus != 'SUCCESS'",
              message: "AI判定結果は保存済みです"
            ) {
            aiStatus
          }
        }

      garbagePost_update(
        key: {
          postId: $postId
        }
        data: {
          hazardous: $hazardous
          aiResult: $aiResult
          aiDetails: $aiDetails
          aiDetectedCount: $aiDetectedCount
          aiHazardousCount: $aiHazardousCount
          aiStatus: "SUCCESS"
          aiAnalyzedAt_expr: "request.time"
          aiImagePath: $aiImagePath
          aiModelVersion: $aiModelVersion
        }
      )
    }
  `;

  const result = await dataConnect.executeGraphql(
    mutation,
    {
      variables: {
        postId: postId,
        hazardous: hazardousCount > 0,
        aiResult: summary,
        aiDetails: JSON.stringify(labels),
        aiDetectedCount: detectedCount,
        aiHazardousCount: hazardousCount,
        aiImagePath: aiResult.storageError
          ? null
          : aiResult.resultImagePath ?? null,
        aiModelVersion:
          typeof aiResult.modelVersion === "string"
            ? aiResult.modelVersion
            : null
      }
    }
  );

  if (!result.data?.garbagePost_update) {
    throw new Error("AI判定結果のDB更新に失敗しました");
  }

  console.log("AI判定結果のDB保存完了:", {
    postId,
    detectedCount,
    hazardousCount,
    summary
  });

  return {
    detectedCount,
    hazardousCount,
    hazardous: hazardousCount > 0,
    summary
  };
}

// AI判定失敗時の状態をData Connectに保存
async function saveAIFailure(postId) {

  const mutation = `
    mutation SaveGarbageAIFailure($postId: UUID!) @transaction {

      targetPost: query @redact {
        garbagePost(key: { postId: $postId })
          @check(
            expr: "this.aiStatus == null || this.aiStatus != 'SUCCESS'",
            message: "AI判定結果は保存済みです"
          ) {
          aiStatus
        }
      }

      garbagePost_update(
        key: {
          postId: $postId
        }
        data: {
          aiStatus: "FAILED"
          aiAnalyzedAt_expr: "request.time"
        }
      )
    }
  `;

  const result = await dataConnect.executeGraphql(
    mutation,
    {
      variables: {
        postId: postId
      }
    }
  );

  if (!result.data?.garbagePost_update) {
    throw new Error("AI判定失敗状態の保存に失敗しました");
  }

  console.log("AI判定失敗状態を保存:", postId);
}

// AI画像認識
exports.detectGarbage = onCall(
  {
    region: "asia-northeast1",
    maxInstances: 2,
    timeoutSeconds: 120,
    memory: "512MiB",
    enforceAppCheck: true,
    secrets: ["AWS_ACCESS_KEY_ID", "AWS_SECRET_ACCESS_KEY"]
  },
  async (request) => {

    // App Checkに加えてFirebase Authも確認する
  if (!request.auth) {
    throw new HttpsError(
      "unauthenticated",
      "ログインが必要です"
    );
  }


    const photoUrl = request.data?.photoUrl;
    const postId = request.data?.postId;

    // 投稿IDの形式を確認
    if (
      typeof postId !== "string" ||
      !/^[0-9a-fA-F]{32}$/.test(postId)
    ) {
      throw new HttpsError(
        "invalid-argument",
        "投稿IDが不正です"
      );
    }

    // JPEGまたはPNGのBase64画像か確認
    if (
      typeof photoUrl !== "string" ||
      !/^data:image\/jpeg;base64,/.test(photoUrl)
    ) {
      throw new HttpsError(
        "invalid-argument",
        "JPEGのBase64画像が必要です"
      );
    }

    // 入力画像のサイズ制限（5MB）
    if (Buffer.byteLength(photoUrl, "utf8") > 5 * 1024 * 1024) {
      throw new HttpsError(
        "invalid-argument",
        "画像データが大きすぎます"
      );
    }

    // Data Connectに保存された投稿を取得
    let post;

    try {
      post = await getGarbagePost(postId);
    } catch (error) {
      console.error("投稿取得エラー:", error);

      throw new HttpsError(
        "internal",
        "投稿情報の取得に失敗しました"
      );
    }

    if (!post) {
      throw new HttpsError(
        "not-found",
        "投稿が見つかりません"
      );
    }

  // 投稿者本人であることを確認
  if (post.user?.firebaseUid !== request.auth.uid) {
    throw new HttpsError(
      "permission-denied",
      "自分の投稿のみAI判定できます"
    );
  }

    // 投稿された元画像と一致するか確認
    if (post.photoUrl !== photoUrl) {
      throw new HttpsError(
        "permission-denied",
        "投稿画像が一致しません"
      );
    }
  // AI判定結果が保存済みの場合は再判定しない
  if (post.aiStatus === "SUCCESS") {
    console.log("AI判定済みの投稿です:", postId);

    return {
      alreadyAnalyzed: true,
      message: "AI判定結果は保存済みです"
    };
  }
    // AWS Lambdaクライアント
    const lambda = new LambdaClient({
      region: "ap-southeast-2"
    });

    try {

      // AWS Lambdaを呼び出す
      const command = new InvokeCommand({
        FunctionName: "kaigan-gomi-detect",
        InvocationType: "RequestResponse",
        Payload: Buffer.from(
          JSON.stringify({ photoUrl })
        )
      });

      const response = await lambda.send(command);

      const raw = Buffer.from(response.Payload).toString("utf8");
      const lambdaResponse = JSON.parse(raw);

      // AWS Lambdaのエラー確認
      if (
        response.FunctionError ||
        lambdaResponse.statusCode !== 200
      ) {
        throw new Error("AWS Lambdaで画像判定に失敗しました");
      }

      // AI判定結果を取得
      const aiResult = JSON.parse(lambdaResponse.body);

      // 元画像とAI判定画像をStorageに保存
      if (typeof aiResult.resultImage === "string") {
        try {
          const originalMatch = photoUrl.match(
            /^data:image\/jpeg;base64,([A-Za-z0-9+/=\r\n]+)$/
          );

          const resultMatch = aiResult.resultImage.match(
            /^data:image\/jpeg;base64,([A-Za-z0-9+/=\r\n]+)$/
          );

          if (!originalMatch || !resultMatch) {
            throw new Error("JPEG画像の形式が不正です");
          }

          const originalBuffer = Buffer.from(originalMatch[1], "base64");
          const resultBuffer = Buffer.from(resultMatch[1], "base64");

          if (
            originalBuffer.length > 5 * 1024 * 1024 ||
            resultBuffer.length > 5 * 1024 * 1024
          ) {
            throw new Error("画像が5MBを超えています");
          }

          const bucket = getStorage().bucket(
            "beach-cleanup-14fd4.firebasestorage.app"
          );

          const originalPath = `ai-results/${postId}/original.jpg`;
          const resultPath = `ai-results/${postId}/result.jpg`;

          // 既存画像を上書きしない
          const options = {
            contentType: "image/jpeg",
            resumable: false,
            preconditionOpts: {
              ifGenerationMatch: 0
            }
          };


          const originalFile = bucket.file(originalPath);
          const resultFile = bucket.file(resultPath);

          // 2枚とも未保存の場合だけ新規保存する
          const [originalExists] = await originalFile.exists();
          const [resultExists] = await resultFile.exists();

          if (originalExists && resultExists) {
            // 過去の画像と今回の判定結果を紐付けない
            throw new Error("既存のAI判定画像が保存されています");

          } else if (originalExists || resultExists) {
            // 片方だけある場合は不整合として扱う
            throw new Error("画像が片方だけ保存されています");

          } else {
            // 両方未保存なら保存する
            await originalFile.save(originalBuffer, options);
            await resultFile.save(resultBuffer, options);
          }


          aiResult.originalImagePath = originalPath;
          aiResult.resultImagePath = resultPath;

          console.log("元画像を保存:", originalPath);
          console.log("AI判定画像を保存:", resultPath);

        } catch (storageError) {
          console.error("画像保存エラー:", storageError);
          aiResult.storageError = true;
        }
      }

      // AI判定結果をData Connectに保存
    const savedResult = await saveAIResult(
      post.postId,
      aiResult
    );

    // DB保存結果を追加
    aiResult.dbSaved = true;
    aiResult.detectedCount = savedResult.detectedCount;
    aiResult.hazardousCount = savedResult.hazardousCount;
    aiResult.hazardous = savedResult.hazardous;
    aiResult.summary = savedResult.summary;

    // AI判定結果をフロントエンドに返す
    return aiResult;

   } catch (error) {

    console.error("AI判定・保存エラー:", error);

      // AI判定失敗状態をData Connectに保存
      try {
        await saveAIFailure(post.postId);
      } catch (dbError) {
        console.error(
          "AI判定失敗状態のDB保存エラー:",
          dbError
        );
      }

      throw new HttpsError(
        "internal",
        "画像判定または判定結果の保存に失敗しました"
      );
    }
  }
);
// 管理者UID
const ADMIN_UIDS = [
  "hRlJwg9MjVcKsGm4ugvb37oxRlt2",
  "uRg1XoqhezLs4zu70SynLuBfUpD2"
];

// 管理者用：AI判定画像の取得
exports.getGarbageImage = onCall(
  {
    region: "asia-northeast1",
    maxInstances: 2,
    memory: "512MiB",
    enforceAppCheck: true
  },
  async (request) => {

    // 管理者認証
    if (
      !request.auth ||
      !ADMIN_UIDS.includes(request.auth.uid)
    ) {
      throw new HttpsError(
        "permission-denied",
        "管理者権限がありません"
      );
    }

    const postId = request.data?.postId;
    const imageType = request.data?.imageType;

    // 投稿IDの形式確認
    if (
      typeof postId !== "string" ||
      !/^[0-9a-fA-F-]{32,36}$/.test(postId)
    ) {
      throw new HttpsError(
        "invalid-argument",
        "投稿IDが不正です"
      );
    }

    if (!["original", "result"].includes(imageType)) {
      throw new HttpsError(
        "invalid-argument",
        "画像の種類が不正です"
      );
    }

    const fileName =
      `ai-results/${postId}/${imageType}.jpg`;

    try {
      const bucket = getStorage().bucket(
        "beach-cleanup-14fd4.firebasestorage.app"
      );

      const file = bucket.file(fileName);

      const [exists] = await file.exists();

      if (!exists) {
        throw new HttpsError(
          "not-found",
          "画像が見つかりません"
        );
      }

      const [buffer] = await file.download();

      // 応答サイズ制限
      if (buffer.length > 5 * 1024 * 1024) {
        throw new HttpsError(
          "resource-exhausted",
          "画像が大きすぎます"
        );
      }

      return {
        imageUrl:
          `data:image/jpeg;base64,${buffer.toString("base64")}`
      };

    } catch (error) {

      if (error instanceof HttpsError) {
        throw error;
      }

      console.error("画像取得エラー:", error);

      throw new HttpsError(
        "internal",
        "画像の取得に失敗しました"
      );
    }
  }
);
