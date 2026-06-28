import { Modal, App, Notice } from "obsidian";
import { Platform as PlatformType, ThemeId } from "./types";
import { renderForPlatform } from "./platforms/renderer";
import { getThemesForPlatform } from "./platforms/themes";
import { exportHtmlToImageBlob, copyImageToClipboard, downloadBlob } from "./utils/export-image";
import ContentDistributorPlugin from "./main";

const PLATFORM_NAMES: Record<PlatformType, string> = {
  "wechat-mp": "💬 微信公众号",
  "zhihu": "📝 知乎",
  "xiaohongshu": "📕 小红书",
};

export class PreviewModal extends Modal {
  plugin: ContentDistributorPlugin;
  content: string;
  title: string;
  currentPlatform: PlatformType;
  currentTheme: ThemeId;

  constructor(
    app: App,
    plugin: ContentDistributorPlugin,
    content: string,
    title: string
  ) {
    super(app);
    this.plugin = plugin;
    this.content = content;
    this.title = title;
    this.currentPlatform = "wechat-mp";
    this.currentTheme = plugin.settings.platforms["wechat-mp"].theme || "classic-green";
  }

  onOpen(): void {
    this.render();
  }

  render(): void {
    const { contentEl } = this;
    contentEl.empty();

    contentEl.addClass("content-distributor-modal");
    contentEl.style.width = "90%";
    contentEl.style.maxWidth = "720px";

    // ── Platform tabs ─────────────────────────────────────────
    contentEl.createEl("h2", {
      text: "📤 分发到：",
      attr: { style: "margin: 0 0 12px;" },
    });

    const platformKeys: PlatformType[] = ["wechat-mp", "zhihu", "xiaohongshu"];

    const tabContainer = contentEl.createDiv({
      attr: { style: "display: flex; gap: 8px; margin-bottom: 16px; flex-wrap: wrap;" },
    });

    for (const p of platformKeys) {
      const isActive = p === this.currentPlatform;
      const btn = tabContainer.createEl("button", {
        text: PLATFORM_NAMES[p],
        attr: {
          style: `padding: 8px 20px; border: 2px solid ${isActive ? "#07c160" : "#ddd"}; border-radius: 20px; background: ${isActive ? "#07c160" : "transparent"}; color: ${isActive ? "#fff" : "#333"}; cursor: pointer; font-size: 14px; font-weight: ${isActive ? "600" : "400"};`,
        },
      });
      btn.addEventListener("click", () => {
        this.currentPlatform = p;
        this.currentTheme = this.plugin.settings.platforms[p].theme || "classic-green";
        this.render();
      });
    }

    // ── Theme selector ────────────────────────────────────────
    const themes = getThemesForPlatform(this.currentPlatform);
    if (themes.length > 1) {
      const themeBar = contentEl.createDiv({
        attr: { style: "display: flex; gap: 6px; margin-bottom: 16px; flex-wrap: wrap; align-items: center;" },
      });

      themeBar.createSpan({
        text: "🎨 主题：",
        attr: { style: "font-size: 13px; color: var(--text-muted); margin-right: 4px;" },
      });

      for (const t of themes) {
        const isActive = t.id === this.currentTheme;
        const btn = themeBar.createEl("button", {
          text: t.name,
          attr: {
            style: `padding: 4px 14px; border: 1px solid ${isActive ? "#07c160" : "#e0e0e0"}; border-radius: 14px; background: ${isActive ? "#e8f8ef" : "transparent"}; color: ${isActive ? "#07c160" : "#666"}; cursor: pointer; font-size: 12px; font-weight: ${isActive ? "600" : "400"};`,
            title: t.description,
          },
        });
        btn.addEventListener("click", () => {
          this.currentTheme = t.id;
          this.render();
        });
      }
    }

    // ── Config check ──────────────────────────────────────────
    const config = this.plugin.settings.platforms[this.currentPlatform];
    if (!config.username) {
      contentEl.createEl("p", {
        text: "⚠️ 提示：该平台尚未设置用户名，请在设置中填写",
        attr: { style: "font-size: 13px; color: #e67e22; margin-bottom: 8px;" },
      });
    }

    // ── Render preview ────────────────────────────────────────
    const overriddenConfig = { ...config, theme: this.currentTheme };
    const result = renderForPlatform({
      content: this.content,
      title: this.title,
      platform: this.currentPlatform,
      config: overriddenConfig,
    });

    // Preview iframe
    const previewContainer = contentEl.createDiv({
      attr: { style: "border: 1px solid #e0e0e0; border-radius: 8px; overflow: hidden; margin-bottom: 16px; background: #fff;" },
    });

    const iframe = previewContainer.createEl("iframe", {
      attr: { style: "width: 100%; border: none; min-height: 200px; max-height: 600px; overflow-y: auto;" },
    });
    iframe.srcdoc = result.html;

    const fitHeight = () => {
      try {
        const body = iframe.contentDocument?.body;
        if (body) {
          const h = body.scrollHeight;
          iframe.style.height = h > 600 ? "600px" : `${h}px`;
        }
      } catch {
        iframe.style.height = "400px";
      }
    };
    iframe.addEventListener("load", fitHeight);
    setTimeout(fitHeight, 150);

    // ── Action buttons ────────────────────────────────────────
    const actionContainer = contentEl.createDiv({
      attr: { style: "display: flex; gap: 10px; justify-content: flex-end; flex-wrap: wrap;" },
    });

    // Rich text copy
    const copyHtmlBtn = actionContainer.createEl("button", {
      text: "📋 复制富文本",
      attr: { style: "padding: 10px 20px; background: #07c160; color: #fff; border: none; border-radius: 6px; cursor: pointer; font-size: 14px; font-weight: 600;" },
    });
    copyHtmlBtn.addEventListener("click", async () => {
      const bodyPlainText = result.plainText;
      const success = await copyRichText(result.bodyHtml, bodyPlainText);
      if (success) {
        new Notice("✅ 富文本已复制，可直接粘贴到编辑器");
      } else {
        new Notice("⚠️ 复制失败，已降级复制纯文本");
      }
    });

    // Export PNG
    const exportPngBtn = actionContainer.createEl("button", {
      text: "🖼️ 导出 PNG",
      attr: { style: "padding: 10px 20px; background: #8b5cf6; color: #fff; border: none; border-radius: 6px; cursor: pointer; font-size: 14px; font-weight: 600;" },
    });
    exportPngBtn.addEventListener("click", async () => {
      exportPngBtn.textContent = "⏳ 生成中...";
      exportPngBtn.disabled = true;
      try {
        const blob = await exportHtmlToImageBlob({
          html: result.html,
          format: "png",
          scale: 2,
        });
        const filename = (this.title || "export").replace(/[\\/:*?\"<>|]/g, "_") + ".png";
        downloadBlob(blob, filename);
        new Notice("✅ PNG 已导出");
      } catch (err) {
        new Notice("❌ 导出失败，请查看控制台");
        console.error("Export PNG error:", err);
      } finally {
        exportPngBtn.textContent = "🖼️ 导出 PNG";
        exportPngBtn.disabled = false;
      }
    });

    // Copy PNG
    const copyPngBtn = actionContainer.createEl("button", {
      text: "🖼️ 复制 PNG",
      attr: { style: "padding: 10px 20px; background: #8b5cf6; color: #fff; border: none; border-radius: 6px; cursor: pointer; font-size: 14px; font-weight: 600;" },
    });
    copyPngBtn.addEventListener("click", async () => {
      copyPngBtn.textContent = "⏳ 生成中...";
      copyPngBtn.disabled = true;
      try {
        const blob = await exportHtmlToImageBlob({
          html: result.html,
          format: "png",
          scale: 2,
        });
        const ok = await copyImageToClipboard(blob);
        if (ok) {
          new Notice("✅ PNG 已复制到剪贴板，可直接粘贴");
        } else {
          new Notice("⚠️ 复制失败，请检查浏览器权限");
        }
      } catch (err) {
        new Notice("❌ 生成失败，请查看控制台");
        console.error("Copy PNG error:", err);
      } finally {
        copyPngBtn.textContent = "🖼️ 复制 PNG";
        copyPngBtn.disabled = false;
      }
    });

    // Close
    const closeBtn = actionContainer.createEl("button", {
      text: "关闭",
      attr: { style: "padding: 10px 20px; background: transparent; color: #666; border: 1px solid #ddd; border-radius: 6px; cursor: pointer; font-size: 14px;" },
    });
    closeBtn.addEventListener("click", () => this.close());
  }

  onClose(): void {
    const { contentEl } = this;
    contentEl.empty();
  }
}

async function copyToClipboard(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
  }
}

/**
 * Copy HTML to clipboard as rich text (text/html MIME type).
 * This allows pasting formatted content directly into editors like Zhihu.
 * Falls back to plain text copy on failure.
 */
async function copyRichText(html: string, plainText: string): Promise<boolean> {
  try {
    const hidden = document.createElement("div");
    hidden.style.position = "fixed";
    hidden.style.left = "-9999px";
    hidden.style.top = "0";
    hidden.textContent = plainText;
    document.body.appendChild(hidden);

    const range = document.createRange();
    range.selectNodeContents(hidden);
    const sel = window.getSelection();
    sel?.removeAllRanges();
    sel?.addRange(range);

    const listener = (e: ClipboardEvent) => {
      e.clipboardData?.setData("text/html", html);
      e.clipboardData?.setData("text/plain", plainText);
      e.preventDefault();
    };
    document.addEventListener("copy", listener);
    const success = document.execCommand("copy");
    document.removeEventListener("copy", listener);

    sel?.removeAllRanges();
    document.body.removeChild(hidden);
    return success;
  } catch {
    await copyToClipboard(html);
    return false;
  }
}
