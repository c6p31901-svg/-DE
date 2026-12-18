import { auth, announcementsDataConnect } from "./firebase.js";
import { onAuthStateChanged } from "firebase/auth";

import {
  adminListAnnouncements as adminListAnnouncementsSdk,
  adminListHazardousUncollectedPosts as adminListHazardousUncollectedPostsSdk,
  createAnnouncement as createAnnouncementSdk,
  updateAnnouncement as updateAnnouncementSdk,
  setAnnouncementPublished as setAnnouncementPublishedSdk,
  deleteAnnouncement as deleteAnnouncementSdk
} from "../../src/dataconnect-announcements/esm/index.esm.js";

const adminListAnnouncements = () =>
  adminListAnnouncementsSdk(announcementsDataConnect);

const adminListHazardousUncollectedPosts = () =>
  adminListHazardousUncollectedPostsSdk(announcementsDataConnect);

const createAnnouncement = (vars) =>
  createAnnouncementSdk(announcementsDataConnect, vars);

const updateAnnouncement = (vars) =>
  updateAnnouncementSdk(announcementsDataConnect, vars);

const setAnnouncementPublished = (vars) =>
  setAnnouncementPublishedSdk(announcementsDataConnect, vars);

const deleteAnnouncement = (vars) =>
  deleteAnnouncementSdk(announcementsDataConnect, vars);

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

let announcements = [];
let selectedAnnouncementCategory = CATEGORIES[0];
let hazardousPosts = [];
let initialized = false;
let editingId = null;

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function safeHttpUrl(value) {
  const normalized = String(value ?? "").trim();

  if (/^data:image\/(?:jpeg|png|gif|webp);base64,[a-z0-9+/]+=*$/i.test(normalized)) {
    return normalized;
  }

  try {
    const url = new URL(normalized);
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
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

function formatDate(value) {
  if (!value) return "日時未設定";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "日時不明"
    : date.toLocaleString("ja-JP");
}

function toLocalInputValue(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";

  const pad = (number) => String(number).padStart(2, "0");

  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function fromLocalInputValue(value) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString();
}

function updateCategoryFields() {
  const category = $("#notice-category")?.value;
  const externalWrap = $("#notice-external-url-wrap");
  const sourceWrap = $("#notice-source-post-wrap");

  if (externalWrap) {
    externalWrap.hidden = category !== "ボランティア募集";
  }

  if (category === "ボランティア募集") {
    const urlInput = $("#notice-external-url");
    if (urlInput && !urlInput.value.trim()) {
      urlInput.value = "https://www.bikazaidan.or.jp/bcuform_zuiji/";
    }
  }

  if (sourceWrap) {
    sourceWrap.hidden = category !== "危険物情報";
  }

  updateSourcePreview();
}

function updateSourcePreview() {
  const select = $("#notice-source-post");
  const preview = $("#notice-source-preview");
  if (!select || !preview) return;

  const selectedId = select.value;
  const selectedPost = hazardousPosts.find(
    (post) => post.postId === selectedId
  );
  const rawPhotoUrl =
    select.selectedOptions[0]?.dataset.photo ||
    selectedPost?.photoUrl ||
    "";

  const photoUrl = safeHttpUrl(String(rawPhotoUrl).trim());

  preview.onerror = () => {
    preview.removeAttribute("src");
    preview.hidden = true;
    console.warn("危険物投稿の画像を読み込めませんでした:", selectedId);
  };

  if (photoUrl) {
    preview.src = photoUrl;
    preview.alt = "選択した危険物投稿の写真";
    preview.hidden = false;
  } else {
    preview.removeAttribute("src");
    preview.hidden = true;
  }
}

async function loadHazardousPosts() {
  const result = await adminListHazardousUncollectedPosts();
  hazardousPosts = [...(result.data?.garbagePosts ?? [])];

  const select = $("#notice-source-post");
  if (!select) return;

  select.innerHTML = '<option value="">危険物の投稿を選択してください</option>';

  for (const post of hazardousPosts) {
    const option = document.createElement("option");
    option.value = post.postId;
    option.textContent = `${formatDate(post.postedAt)} / ${post.postId}`;
    option.dataset.photo = post.photoUrl ?? "";
    select.appendChild(option);
  }

  updateSourcePreview();
}

function renderAnnouncements() {
  const list = $("#notice-list");
  if (!list) return;

  const tabs = $("#notice-category-tabs");
  if (tabs) {
    tabs.querySelectorAll("[data-category]").forEach((button) => {
      const active = button.dataset.category === selectedAnnouncementCategory;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  if (announcements.length === 0) {
    list.innerHTML = "<p>登録済みのお知らせはありません。</p>";
    return;
  }

  const filteredAnnouncements = announcements.filter(
    (item) => item.announcementType === selectedAnnouncementCategory
  );

  if (filteredAnnouncements.length === 0) {
    list.innerHTML = `<p>「${escapeHtml(selectedAnnouncementCategory)}」のお知らせはありません。</p>`;
    return;
  }

  list.innerHTML = filteredAnnouncements.map((item) => {
    const externalUrl = safeHttpUrl(item.externalUrl);
    return `
      <article class="notice-item" data-id="${escapeHtml(item.announcementId)}">
        <small>登録日時：${escapeHtml(formatDate(item.publishedAt))}</small>
        <div><span class="category-label">${escapeHtml(item.announcementType)}</span></div>
        <strong>${escapeHtml(item.title)}</strong>
        <p>${escapeHtml(item.body)}</p>
        <p>公開開始：${escapeHtml(formatDate(item.publishFrom))}</p>
        <p>公開終了：${escapeHtml(formatDate(item.publishedUntil))}</p>
        <p>公開状態：${item.isPublished ? "公開設定" : "非公開設定"}</p>
        ${externalUrl ? `<p><a href="${escapeHtml(externalUrl)}" target="_blank" rel="noopener noreferrer">関連サイト</a></p>` : ""}
        ${item.sourcePostId ? `<p>関連投稿ID：${escapeHtml(item.sourcePostId)}</p>` : ""}
        <div class="announcement-actions">
          <button type="button" data-action="edit">編集</button>
          <button type="button" data-action="delete">削除</button>
        </div>
      </article>
    `;
  }).join("");
}
async function loadAnnouncements() {
  showStatus("お知らせを読み込んでいます。");

  const result = await adminListAnnouncements();
  announcements = [...(result.data?.announcements ?? [])];

  announcements.sort((a, b) =>
    new Date(b.publishedAt ?? 0) - new Date(a.publishedAt ?? 0)
  );

  renderAnnouncements();
  showStatus("お知らせを読み込みました。");
}

function getFormValues() {
  const category = $("#notice-category").value;
  const externalUrl = $("#notice-external-url").value.trim();
  const sourceSelect = $("#notice-source-post");
  const selectedOption = sourceSelect?.selectedOptions[0];

  return {
    title: $("#notice-title").value.trim(),
    body: $("#notice-body").value.trim(),
    announcementType: category,
    publishFrom: fromLocalInputValue($("#notice-publish-from").value),
    publishedUntil: fromLocalInputValue($("#notice-published-until").value),
    externalUrl: category === "ボランティア募集"
      ? (externalUrl || null)
      : null,
    sourcePostId: category === "危険物情報"
      ? (sourceSelect.value || null)
      : null,
    sourcePhotoUrl: category === "危険物情報"
      ? (selectedOption?.dataset.photo || null)
      : null
  };
}

function validateValues(values) {
  if (!values.title || !values.body) {
    throw new Error("タイトルと本文を入力してください。");
  }

  if (!CATEGORIES.includes(values.announcementType)) {
    throw new Error("カテゴリを選択し直してください。");
  }

  if (!values.publishFrom || !values.publishedUntil) {
    throw new Error("公開開始日時と公開終了日時を入力してください。");
  }

  if (new Date(values.publishedUntil) <= new Date(values.publishFrom)) {
    throw new Error("公開終了日時は公開開始日時より後にしてください。");
  }

  if (values.announcementType === "ボランティア募集") {
    if (!values.externalUrl || !safeHttpUrl(values.externalUrl)) {
      throw new Error("有効なURL（httpまたはhttps）を入力してください。");
    }
  }

  if (values.announcementType === "危険物情報" && !values.sourcePostId) {
    throw new Error("関連する危険物投稿を選択してください。");
  }
}

function resetEditor() {
  const form = $("#notice-form");
  form?.reset();
  editingId = null;

  const submitButton = form?.querySelector('button[type="submit"]');
  if (submitButton) submitButton.textContent = "登録";

  const cancelButton = $("#notice-cancel-edit");
  if (cancelButton) cancelButton.hidden = true;

  updateCategoryFields();
  showStatus("入力内容をリセットしました。");
}

function startEditing(item) {
  editingId = item.announcementId;

  $("#notice-title").value = item.title ?? "";
  $("#notice-body").value = item.body ?? "";
  $("#notice-category").value = item.announcementType ?? CATEGORIES[0];
  $("#notice-publish-from").value = toLocalInputValue(item.publishFrom);
  $("#notice-published-until").value = toLocalInputValue(item.publishedUntil);
  $("#notice-is-published").checked = Boolean(item.isPublished);
  $("#notice-external-url").value = item.externalUrl ?? "";

  const select = $("#notice-source-post");
  if (select) {
    const sourceId = item.sourcePostId ?? "";
    let option = [...select.options].find((entry) => entry.value === sourceId);

    if (sourceId && !option) {
      option = document.createElement("option");
      option.value = sourceId;
      option.textContent = `既存の関連投稿：${sourceId}`;
      option.dataset.photo = item.sourcePhotoUrl ?? "";
      select.appendChild(option);
    }

    select.value = sourceId;
  }

  updateCategoryFields();

  const submitButton = $("#notice-form")?.querySelector('button[type="submit"]');
  if (submitButton) submitButton.textContent = "更新";

  const cancelButton = $("#notice-cancel-edit");
  if (cancelButton) cancelButton.hidden = false;

  showStatus("編集内容を入力し、更新ボタンを押してください。");
  $("#notice-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

async function handleSubmit(event) {
  event.preventDefault();
  event.stopImmediatePropagation();

  const button = $("#notice-form")?.querySelector('button[type="submit"]');
  const wasEditing = Boolean(editingId);
  const currentEditingId = editingId;

  try {
    const values = getFormValues();
    validateValues(values);

    const isPublished = $("#notice-is-published").checked;
    const originalEditingItem = wasEditing
      ? announcements.find((item) => item.announcementId === currentEditingId)
      : null;

    if (wasEditing && !originalEditingItem) {
      throw new Error("編集対象のお知らせを確認できません。再読み込みしてください。");
    }

    if (button) button.disabled = true;

    if (wasEditing) {
      showStatus("お知らせを更新しています。");

      await updateAnnouncement({
        announcementId: currentEditingId,
        ...values
      });

      if (Boolean(originalEditingItem.isPublished) !== isPublished) {
        showStatus("公開状態を更新しています。");
        await setAnnouncementPublished({
          announcementId: currentEditingId,
          isPublished
        });
      }
    } else {
      showStatus("お知らせを登録しています。");
      await createAnnouncement({ ...values, isPublished });
    }

    resetEditor();
    await loadAnnouncements();
    showStatus(wasEditing ? "お知らせを更新しました。" : "お知らせを登録しました。");
  } catch (error) {
    console.error("お知らせ保存エラー:", error);
    showStatus(error.message || "お知らせを保存できませんでした。", true);
  } finally {
    if (button) button.disabled = false;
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
      startEditing(item);
    }
  } catch (error) {
    console.error("お知らせ操作エラー:", error);
    showStatus(error.message || "お知らせの操作に失敗しました。", true);
    button.disabled = false;
  }
}

function initialize() {
  if (initialized) return;

  const form = $("#notice-form");
  const list = $("#notice-list");

  if (!form || !list) {
    console.error("お知らせ画面のHTML要素が見つかりません。");
    return;
  }

  initialized = true;

  form.addEventListener("submit", handleSubmit, true);
  list.addEventListener("click", handleListAction);
  $("#notice-category-tabs")?.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-category]");
    if (!button || !CATEGORIES.includes(button.dataset.category)) return;

    selectedAnnouncementCategory = button.dataset.category;
    renderAnnouncements();
  });

  $("#notice-category")?.addEventListener("change", updateCategoryFields);
  $("#notice-source-post")?.addEventListener("change", updateSourcePreview);
  $("#notice-cancel-edit")?.addEventListener("click", resetEditor);

  updateCategoryFields();

  (async () => {
    try {
      await loadHazardousPosts();
    } catch (error) {
      console.error("危険物投稿読み込みエラー:", error);
      showStatus("危険物投稿を読み込めませんでした。", true);
    }

    try {
      await loadAnnouncements();
    } catch (error) {
      console.error("お知らせ読み込みエラー:", error);
      showStatus("お知らせを読み込めませんでした。", true);
    }
  })();
}

onAuthStateChanged(auth, (user) => {
  if (!user) return;

  if (!ADMIN_UIDS.includes(user.uid)) {
    showStatus("管理者権限がありません。", true);
    return;
  }

  initialize();
});


