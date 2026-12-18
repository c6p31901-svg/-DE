import { fetchGarbagePosts } from "./database.js";
import { getApp } from "firebase/app";
import { getDataConnect } from "firebase/data-connect";

import {
  connectorConfig as announcementsConnectorConfig,
  publicListAnnouncements
} from "../src/dataconnect-announcements/esm/index.esm.js";

const app = getApp();
const dc = getDataConnect(app, announcementsConnectorConfig);

const $ = (selector) => document.querySelector(selector);

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function safeUrl(value) {
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

function formatDate(value) {
  if (!value) return "日時不明";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "日時不明"
    : date.toLocaleString("ja-JP");
}

function isCurrentlyPublic(item, now) {


  const from = item.publishFrom ? new Date(item.publishFrom) : null;
  const until = item.publishedUntil ? new Date(item.publishedUntil) : null;

  if (!from || !until) return false;
  if (Number.isNaN(from.getTime()) || Number.isNaN(until.getTime())) return false;

  return from <= now && now <= until;
}

function renderCard(item, postsById) {
  const externalUrl = safeUrl(item.externalUrl);
  const post = item.sourcePostId
    ? postsById.get(item.sourcePostId)
    : null;

  const photoUrl = safeUrl(post?.photoUrl || item.sourcePhotoUrl);
  const postDate = post?.postedAt;

  return `
    <details class="rounded-lg border border-slate-600 p-4 space-y-3">
      <summary class="cursor-pointer font-bold">
        ${escapeHtml(item.title)}
      </summary>
      <div class="mt-3 space-y-3">
        <p class="whitespace-pre-wrap">${escapeHtml(item.body)}</p>
        <p class="text-sm text-slate-400">
          公開期間：${escapeHtml(formatDate(item.publishFrom))}
          ～ ${escapeHtml(formatDate(item.publishedUntil))}
        </p>
        ${
          item.announcementType === "ボランティア募集" && externalUrl
            ? `<p><a class="underline text-blue-400" href="${escapeHtml(externalUrl)}" target="_blank" rel="noopener noreferrer">募集ページを開く</a></p>`
            : ""
        }
        ${
          item.announcementType === "危険物情報"
            ? `
              ${photoUrl ? `<img src="${escapeHtml(photoUrl)}" alt="関連する危険物投稿の写真" loading="lazy" style="max-width:100%;height:auto;">` : ""}
              <p class="text-sm">元の投稿日時：${escapeHtml(formatDate(postDate))}</p>
              <p class="text-sm break-all">関連投稿ID：${escapeHtml(item.sourcePostId || "未設定")}</p>
            `
            : ""
        }
      </div>
    </details>
  `;
}

async function initializePublicAnnouncements() {
  const weather = $("#public-notice-weather");
  const volunteer = $("#public-notice-volunteer");
  const hazard = $("#public-notice-hazard");
  const other = $("#public-notice-other");

  if (!weather || !volunteer || !hazard || !other) return;

  weather.textContent = "読み込み中...";
  volunteer.textContent = "読み込み中...";
  hazard.textContent = "読み込み中...";
  other.textContent = "読み込み中...";

  try {
    const result = await publicListAnnouncements(dc);
    const allAnnouncements = result.data?.announcements ?? [];

    let postsById = new Map();

    try {
      const posts = await fetchGarbagePosts();
      postsById = new Map(
        posts.map((post) => [post.postId, post])
      );
    } catch (error) {
      console.warn("関連投稿の取得に失敗しました。", error);
    }

    const now = new Date();
    const visible = allAnnouncements.filter((item) =>
      isCurrentlyPublic(item, now)
    );

    const categories = [
      {
        name: "気象・海象情報",
        element: weather
      },
      {
        name: "ボランティア募集",
        element: volunteer
      },
      {
        name: "危険物情報",
        element: hazard
      },
      {
        name: "その他",
        element: other
      }
    ];

    for (const category of categories) {
      const items = visible.filter(
        (item) => item.announcementType === category.name
      );

      category.element.innerHTML = items.length
        ? items.map((item) => renderCard(item, postsById)).join("")
        : '<p class="text-sm text-slate-400">現在公開中のお知らせはありません。</p>';
    }
  } catch (error) {
    console.error("公開お知らせ読み込みエラー:", error);

    for (const element of [weather, volunteer, hazard, other]) {
      element.textContent = "お知らせを読み込めませんでした。";
    }
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializePublicAnnouncements, { once: true });
} else {
  initializePublicAnnouncements();
}
