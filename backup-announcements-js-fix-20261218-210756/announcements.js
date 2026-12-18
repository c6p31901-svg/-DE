import { auth, dataConnect } from "./firebase.js";
import { onAuthStateChanged } from "firebase/auth";
import { listUsers } from "../../src/dataconnect-generated/esm/index.esm.js";

import {
  adminListAnnouncements as adminListAnnouncementsSdk,
  createAnnouncement as createAnnouncementSdk,
  updateAnnouncement as updateAnnouncementSdk,
  deleteAnnouncement as deleteAnnouncementSdk
} from "../../src/dataconnect-announcements/esm/index.esm.js";

function adminListAnnouncements() {
  return adminListAnnouncementsSdk(dataConnect);
}

function createAnnouncement(vars) {
  return createAnnouncementSdk(dataConnect, vars);
}

function updateAnnouncement(vars) {
  return updateAnnouncementSdk(dataConnect, vars);
}

function deleteAnnouncement(vars) {
  return deleteAnnouncementSdk(dataConnect, vars);
}

const ADMIN_UIDS = [
  "hRlJwg9MjVcKsGm4ugvb37oxRlt2",
  "uRg1XoqhezLs4zu70SynLuBfUpD2"
];

const CATEGORIES = [
  "気象・海象情報",
  "ボランティア募集",
  "危険物情報",
  "その他"
];

const $ = (selector) => document.querySelector(selector);

let adminDbUserId = null;
let announcements = [];
let initialized = false;

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function showStatus(message, isError = false) {
  let status = $("#announcement-status");

  if (!status) {
    status = document.createElement("p");
    status.id = "announcement-status";
    status.setAttribute("role", "status");
    $("#notice-form")?.after(status);
  }

  status.textContent = message;
  status.style.color = isError ? "#c62828" : "";
}

async function getAdminDbUserId(user) {
  if (adminDbUserId) return adminDbUserId;

  const result = await listUsers(dataConnect);
  const users = result.data?.users ?? [];

  const admin = users.find(
    (item) =>
      item.firebaseUid === user.uid &&
      item.userType === "admin"
  );

  if (!admin?.userId) {
    throw new Error("管理者のDBユーザー情報を取得できません。");
  }

  adminDbUserId = admin.userId;
  return adminDbUserId;
}

function formatDate(value) {
  if (!value) return "日時不明";

  const date = value instanceof Date ? value : new Date(value);

  if (Number.isNaN(date.getTime())) return "日時不明";

  return date.toLocaleString("ja-JP");
}

function renderAnnouncements() {
  const list = $("#notice-list");
  if (!list) return;

  if (announcements.length === 0) {
    list.innerHTML = "<p>登録済みのお知らせはありません。</p>";
    return;
  }

  list.innerHTML = announcements.map((item) => `
    <article class="notice-item" data-id="${escapeHtml(item.announcementId)}">
      <small>${escapeHtml(formatDate(item.publishedAt))}</small>
      <div>
        <span class="category-label">${escapeHtml(item.announcementType)}</span>
      </div>
      <strong>${escapeHtml(item.title)}</strong>
      <p>${escapeHtml(item.body)}</p>
      <div class="announcement-actions">
        <button type="button" data-action="edit">編集</button>
        <button type="button" data-action="delete">削除</button>
      </div>
    </article>
  `).join("");
}

async function loadAnnouncements() {
  showStatus("お知らせを読み込んでいます。");

  const result = await adminListAnnouncements();
  announcements = [...(result.data?.announcements ?? [])];

  announcements.sort((a, b) => {
    return new Date(b.publishedAt ?? 0) - new Date(a.publishedAt ?? 0);
  });

  renderAnnouncements();
  showStatus("お知らせを読み込みました。");
}

function getFormValues() {
  return {
    title: $("#notice-title").value.trim(),
    body: $("#notice-body").value.trim(),
    announcementType: $("#notice-category").value
  };
}

function validateValues(values) {
  if (!values.title || !values.body) {
    throw new Error("タイトルと本文を入力してください。");
  }

  if (!CATEGORIES.includes(values.announcementType)) {
    throw new Error("カテゴリを選択し直してください。");
  }
}

async function handleCreate(event, user) {
  event.preventDefault();
  event.stopImmediatePropagation();

  const values = getFormValues();

  try {
    validateValues(values);
    showStatus("お知らせを登録しています。");

    const creatorId = await getAdminDbUserId(user);

    await createAnnouncement({
      creatorId,
      ...values,
      publishedUntil: null
    });

    $("#notice-form").reset();
    await loadAnnouncements();
    showStatus("お知らせを登録しました。");
  } catch (error) {
    console.error("お知らせ登録エラー:", error);
    showStatus(error.message || "お知らせを登録できませんでした。", true);
  }
}

async function handleListAction(event) {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const article = button.closest("[data-id]");
  const id = article?.dataset.id;
  const item = announcements.find((entry) => entry.announcementId === id);

  if (!item) return;

  try {
    if (button.dataset.action === "delete") {
      if (!confirm("このお知らせを削除しますか？")) return;

      button.disabled = true;
      await deleteAnnouncement({ announcementId: id });
      await loadAnnouncements();
      showStatus("お知らせを削除しました。");
      return;
    }

    if (button.dataset.action === "edit") {
      const title = prompt("タイトル", item.title ?? "");
      if (title === null) return;

      const body = prompt("本文", item.body ?? "");
      if (body === null) return;

      const category = prompt(
        "カテゴリ：" + CATEGORIES.join(" / "),
        item.announcementType ?? CATEGORIES[0]
      );
      if (category === null) return;

      const values = {
        title: title.trim(),
        body: body.trim(),
        announcementType: category
      };

      validateValues(values);

      button.disabled = true;

      await updateAnnouncement({
        announcementId: id,
        ...values,
        publishedUntil: item.publishedUntil ?? null
      });

      await loadAnnouncements();
      showStatus("お知らせを更新しました。");
    }
  } catch (error) {
    console.error("お知らせ操作エラー:", error);
    showStatus(error.message || "お知らせの操作に失敗しました。", true);
    button.disabled = false;
  }
}

function initialize(user) {
  if (initialized) return;
  initialized = true;

  const form = $("#notice-form");
  const list = $("#notice-list");

  if (!form || !list) {
    console.error("お知らせ画面のHTML要素が見つかりません。");
    return;
  }

  form.addEventListener(
    "submit",
    (event) => handleCreate(event, user),
    true
  );

  list.addEventListener("click", handleListAction);

  loadAnnouncements().catch((error) => {
    console.error("お知らせ読み込みエラー:", error);
    showStatus("お知らせを読み込めませんでした。", true);
  });
}

onAuthStateChanged(auth, (user) => {
  if (!user) return;

  if (!ADMIN_UIDS.includes(user.uid)) {
    showStatus("管理者権限がありません。", true);
    return;
  }

  initialize(user);
});

