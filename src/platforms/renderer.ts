import { Platform, PlatformConfig, ThemeId } from "../types";
import { markdownToHtml } from "../utils/remark";
import { WECHAT_THEME_STYLES, WeChatThemeStyles } from "./themes";

export interface RenderOptions {
  content: string;
  title: string;
  platform: Platform;
  config: PlatformConfig;
}

export interface RenderResult {
  html: string;
  bodyHtml: string;
  plainText: string;
  platform: Platform;
  theme: ThemeId;
}

export function renderForPlatform(opts: RenderOptions): RenderResult {
  const { platform, config } = opts;
  switch (platform) {
    case "wechat-mp":
      return renderWeChatMP(opts, config.theme || "classic-green");
    case "zhihu":
      return renderZhihu(opts);
    case "xiaohongshu":
      return renderXiaohongshu(opts);
  }
}

// ─── Shared helpers ─────────────────────────────────────────────────

function getFontFamily(s: WeChatThemeStyles): string {
  return s.fontFamily || "-apple-system,'PingFang SC','Microsoft YaHei',sans-serif";
}

function getBodyFontSize(s: WeChatThemeStyles): string {
  return s.bodyFontSize || "17px";
}

function getLineHeight(s: WeChatThemeStyles): string {
  return s.lineHeight || "1.75";
}

function buildAccountHeader(config: PlatformConfig, accentColor: string, defaultLetter: string): string {
  const displayName = config.username || config.authorName || "";
  const displayId = config.accountId || "";
  if (!displayName && !displayId) return "";

  // Avatar
  let avatarHtml: string;
  if (config.avatarPath && config.avatarPath.startsWith("data:image")) {
    avatarHtml = `<img src="${escapeAttr(config.avatarPath)}" alt="avatar" style="width:40px;height:40px;border-radius:50%;object-fit:cover;flex-shrink:0;" />`;
  } else {
    const letter = (displayName || defaultLetter).charAt(0).toUpperCase();
    avatarHtml = `<div style="width:40px;height:40px;border-radius:50%;background:${accentColor};color:#fff;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:700;flex-shrink:0;overflow:hidden;">${escapeHtml(letter)}</div>`;
  }

  // Name + ID stacked vertically, aligned with avatar
  const nameHtml = displayName ? `<span style="font-size:15px;font-weight:700;color:#1a1a1a;line-height:1.3;">${escapeHtml(displayName)}</span>` : "";
  const idHtml = displayId ? `<span style="font-size:12px;color:#999;line-height:1.3;">${escapeHtml(displayId)}</span>` : "";

  return `<div style="display:flex;align-items:center;gap:10px;padding:16px 16px 0;">
    ${avatarHtml}
    <div style="display:flex;flex-direction:column;justify-content:center;min-height:40px;">
      ${nameHtml}
      ${idHtml}
    </div>
  </div>`;
}

// ─── WeChat Official Account ────────────────────────────────────────

function renderWeChatMP(opts: RenderOptions, themeId: ThemeId): RenderResult {
  const { title, config } = opts;
  const mdBodyHtml = markdownToHtml(opts.content);
  const s = WECHAT_THEME_STYLES[themeId] || WECHAT_THEME_STYLES["classic-green"];

  const body = styleWeChatBody(mdBodyHtml, s, themeId);
  const fontFamily = getFontFamily(s);
  const bodyFontSize = getBodyFontSize(s);
  const lineHeight = getLineHeight(s);
  const accountHeader = buildAccountHeader(config, s.accent, "公");

  const html = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8" /></head>
<body style="margin:0;padding:0;background:${s.pageBg};font-family:${fontFamily};color:#333333;">
  <div style="max-width:677px;margin:0 auto;padding:20px 16px 40px;">

    ${accountHeader ? accountHeader + `<div style="height:1px;background:${s.borderColor};margin:16px 0 20px;"></div>` : ""}

    <h1 style="font-size:22px;font-weight:700;line-height:1.5;margin:0 0 24px;text-align:center;color:${s.headingColor};font-family:${fontFamily};">
      ${escapeHtml(title)}
    </h1>

    <div style="font-size:${bodyFontSize};line-height:${lineHeight};letter-spacing:0.5px;font-family:${fontFamily};">
      ${body}
    </div>

    ${config.qrCodeDataUrl || config.wechatName || config.wechatIntro ? `
    <!-- QR Code Footer -->
    <div style="margin-top:40px;padding-top:20px;border-top:1px solid ${s.borderColor};display:flex;align-items:center;gap:16px;font-family:${fontFamily};">
      ${config.qrCodeDataUrl ? `<img src="${escapeAttr(config.qrCodeDataUrl)}" alt="公众号二维码" style="width:80px;height:80px;border-radius:4px;object-fit:contain;flex-shrink:0;" />` : `<div style="width:80px;height:80px;border-radius:4px;background:${s.accentLight};color:${s.mutedColor};display:flex;align-items:center;justify-content:center;font-size:12px;flex-shrink:0;">二维码</div>`}
      <div style="display:flex;flex-direction:column;justify-content:center;min-height:80px;">
        <span style="font-size:15px;font-weight:600;color:#1a1a1a;line-height:1.4;">${escapeHtml(config.wechatName || "")}</span>
        <span style="font-size:13px;color:#333333;line-height:1.4;margin-top:4px;">${escapeHtml(config.wechatIntro || "")}</span>
      </div>
    </div>
    ` : ""}

  </div>
</body>
</html>`;

  // bodyHtml: pure HTML fragment for copy/paste (no html/head/body tags — wechat editor requires bare HTML)
  const bodyHtml = `<h1>${escapeHtml(title)}</h1>
${body}`;

  const plainText = `${title}\n\n${stripHtml(bodyHtml)}`;
  return { html, bodyHtml, plainText, platform: "wechat-mp", theme: themeId };
}

function styleWeChatBody(html: string, s: WeChatThemeStyles, themeId: string): string {
  let r = html;
  r = r.replace(/<h1>/g, `<h1 style="font-size:20px;font-weight:700;margin:28px 0 12px;color:${s.headingColor};font-family:${s.fontFamily || "inherit"};">`);
  let h2Counter = 0;
  r = r.replace(/<h2>(.+?)<\/h2>/g, (_m, c) => { h2Counter++; const h2Num = String(h2Counter).padStart(2, "0"); return `<h2 style="font-size:18px;font-weight:700;margin:24px 0 10px;color:${s.accent};font-family:${s.fontFamily || "inherit"};"><span style="color:${s.accent};font-weight:700;">${h2Num} | </span>${c}</h2>`; });
  r = r.replace(/<h3>/g, `<h3 style="font-size:17px;font-weight:600;margin:20px 0 8px;color:${s.headingColor};font-family:${s.fontFamily || "inherit"};">`);
  r = r.replace(/<p>/g, `<p style="margin:0 0 12px;color:#333333;">`);
  r = r.replace(/<strong>/g, `<strong style="font-weight:600;color:${s.accent};">`);
  r = r.replace(/<code>/g, `<code style="background:${s.codeBg};padding:2px 6px;border-radius:3px;font-size:15px;color:${s.codeColor};">`);
  r = r.replace(/<blockquote>/g, `<blockquote style="margin:16px 0;padding:12px 16px;background:${s.quoteBg};border-left:4px solid ${s.quoteBorder};color:${s.quoteColor};font-style:normal;">`);
  r = r.replace(/<a /g, `<a style="color:${s.accent};text-decoration:none;" `);
  r = r.replace(/<ul>/g, '<ul style="padding-left:2em;margin:8px 0;">');
  r = r.replace(/<ol>/g, '<ol style="padding-left:2em;margin:8px 0;">');
  r = r.replace(/<li>/g, '<li style="margin:4px 0;">');
  r = r.replace(/<img /g, '<img style="max-width:100%;border-radius:4px;margin:12px 0;" ');
  if (themeId === "claude") r = r.replace(/<hr \/>/g, `<hr style="border:none;height:1px;background:linear-gradient(to right,transparent,${s.borderColor},transparent);margin:32px 0;width:60%;margin-left:auto;margin-right:auto;" />`);
  else r = r.replace(/<hr \/>/g, `<hr style="border:none;height:1px;background:${s.borderColor};margin:20px 0;" />`);
  return r;
}

// ─── Zhihu ──────────────────────────────────────────────────────────

function renderZhihu(opts: RenderOptions): RenderResult {
  const { title, config } = opts;
  const mdBodyHtml = markdownToHtml(opts.content);
  const styledBody = styleZhihuBody(mdBodyHtml);
  const accountHeader = buildAccountHeader(config, "#0066ff", "知");

  const html = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8" /></head>
<body style="margin:0;padding:0;background:#fff;font-family:-apple-system,'PingFang SC','Hiragino Sans GB',sans-serif;color:#1a1a1a;">
  <div style="max-width:690px;margin:0 auto;padding:24px 20px 40px;">

    ${accountHeader ? accountHeader + `<div style="margin-bottom:12px;"></div>` : ""}
    ${config.columnName ? `<div style="font-size:13px;color:#8590a6;margin-bottom:16px;">专栏：${escapeHtml(config.columnName)}</div>` : ""}

    <h1 style="font-size:20px;font-weight:600;line-height:1.6;margin:0 0 24px;color:#121212;text-align:center;">${escapeHtml(title)}</h1>

    <div style="font-size:16px;line-height:1.8;letter-spacing:0.3px;">
      ${styledBody}
    </div>
  </div>
</body>
</html>`;

  // bodyHtml: pure HTML fragment for copy/paste (no html/head/body tags)
  const bodyHtml = `<h1>${escapeHtml(title)}</h1>
${styledBody}`;

  const plainText = `${title}\n\n${stripHtml(bodyHtml)}`;
  return { html, bodyHtml, plainText, platform: "zhihu", theme: "default" };
}

function styleZhihuBody(html: string): string {
  let r = html;
  r = r.replace(/<h1>/g, '<h1 style="font-size:19px;font-weight:600;margin:24px 0 10px;color:#121212;">');
  let h2Counter = 0;
  r = r.replace(/<h2>(.+?)<\/h2>/g, (_m, c) => { h2Counter++; const h2Num = String(h2Counter).padStart(2, "0"); return `<h2 style="font-size:18px;font-weight:600;margin:22px 0 10px;color:#0066ff;"><span style="color:#0066ff;font-weight:700;">${h2Num} | </span>${c}</h2>`; });
  r = r.replace(/<h3>/g, '<h3 style="font-size:17px;font-weight:600;margin:18px 0 8px;color:#333;">');
  r = r.replace(/<p>/g, '<p style="margin:0 0 14px;">');
  r = r.replace(/<strong>/g, '<strong style="font-weight:700;">');
  r = r.replace(/<code>/g, '<code style="background:#f6f6f6;padding:2px 6px;border-radius:3px;font-size:15px;color:#d63384;">');
  r = r.replace(/<blockquote>/g, '<blockquote style="margin:16px 0;padding:12px 20px;background:#f7f8fa;border-left:4px solid #0066ff;color:#444;">');
  r = r.replace(/<a /g, '<a style="color:#1765ad;text-decoration:none;" ');
  r = r.replace(/<ul>/g, '<ul style="padding-left:2em;margin:8px 0;">');
  r = r.replace(/<ol>/g, '<ol style="padding-left:2em;margin:8px 0;">');
  r = r.replace(/<li>/g, '<li style="margin:4px 0;">');
  r = r.replace(/<img /g, '<img style="max-width:100%;border-radius:4px;margin:12px 0;" ');
  return r;
}

// ─── Xiaohongshu ────────────────────────────────────────────────────

function renderXiaohongshu(opts: RenderOptions): RenderResult {
  const { title, config } = opts;
  const mdBodyHtml = markdownToHtml(opts.content);
  const styledBody = styleXiaohongshuBody(mdBodyHtml);
  const accountHeader = buildAccountHeader(config, "#ff2442", "红");

  const html = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8" /></head>
<body style="margin:0;padding:0;background:#f5f5f5;font-family:-apple-system,'PingFang SC','Microsoft YaHei',sans-serif;color:#333;">
  <div style="max-width:500px;margin:0 auto;padding:16px;">
    <div style="background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 1px 4px rgba(0,0,0,0.06);">

      ${accountHeader ? `<div style="display:flex;align-items:center;padding:16px 16px 0;">
        <div style="flex:1;">${accountHeader.replace('padding:16px 16px 0;', 'padding:0;')}</div>
        <div style="font-size:12px;color:#999;flex-shrink:0;margin-left:auto;">笔记 · ${new Date().toLocaleDateString("zh-CN")}</div>
      </div>` : ""}

      <div style="padding:12px 16px 0;">
        <h1 style="font-size:17px;font-weight:700;line-height:1.5;margin:0;color:#222;text-align:center;">${escapeHtml(title)}</h1>
      </div>

      <div style="padding:12px 16px 16px;font-size:15px;line-height:1.7;letter-spacing:0.3px;color:#333;">
        ${styledBody}
      </div>

      ${config.tags ? `
      <div style="padding:0 16px 12px;display:flex;flex-wrap:wrap;gap:6px;">
        ${config.tags.split(/[,，\s]+/).filter(Boolean).map(tag =>
          `<span style="background:#f0f0f0;padding:4px 10px;border-radius:20px;font-size:12px;color:#666;">#${escapeHtml(tag)}</span>`
        ).join("")}
      </div>` : ""}

      <div style="padding:12px 16px;border-top:1px solid #f0f0f0;display:flex;gap:24px;font-size:13px;color:#999;">
        <span>❤️ 0</span>
        <span>💬 0</span>
        <span>📌 0</span>
      </div>

    </div>
  </div>
</body>
</html>`;

  // bodyHtml: pure HTML fragment for copy/paste (no html/head/body tags)
  const bodyHtml = `<h1>${escapeHtml(title)}</h1>
${styledBody}`;

  const plainText = `${title}\n\n${stripHtml(bodyHtml)}`;
  return { html, bodyHtml, plainText, platform: "xiaohongshu", theme: "default" };
}

function styleXiaohongshuBody(html: string): string {
  let r = html;
  r = r.replace(/<h1>/g, '<h1 style="font-size:17px;font-weight:700;margin:16px 0 8px;color:#222;">');
  let h2Counter = 0;
  r = r.replace(/<h2>(.+?)<\/h2>/g, (_m, c) => { h2Counter++; const h2Num = String(h2Counter).padStart(2, "0"); return `<h2 style="font-size:16px;font-weight:600;margin:14px 0 6px;color:#ff2442;"><span style="color:#ff2442;font-weight:700;">${h2Num} | </span>${c}</h2>`; });
  r = r.replace(/<h3>/g, '<h3 style="font-size:15px;font-weight:600;margin:12px 0 6px;color:#333;">');
  r = r.replace(/<p>/g, '<p style="margin:0 0 10px;">');
  r = r.replace(/<strong>/g, '<strong style="font-weight:700;">');
  r = r.replace(/<code>/g, '<code style="background:#f5f5f5;padding:2px 6px;border-radius:4px;font-size:14px;color:#e03e2d;">');
  r = r.replace(/<blockquote>/g, '<blockquote style="margin:12px 0;padding:10px 14px;background:#f9f9f9;border-left:3px solid #ff2442;color:#666;font-size:14px;">');
  r = r.replace(/<a /g, '<a style="color:#ff2442;text-decoration:none;" ');
  r = r.replace(/<ul>/g, '<ul style="padding-left:1.5em;margin:6px 0;">');
  r = r.replace(/<ol>/g, '<ol style="padding-left:1.5em;margin:6px 0;">');
  r = r.replace(/<li>/g, '<li style="margin:3px 0;">');
  r = r.replace(/<img /g, '<img style="max-width:100%;border-radius:8px;margin:10px 0;" ');
  return r;
}

// ─── Utilities ──────────────────────────────────────────────────────

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function escapeAttr(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#039;/g, "'");
}
