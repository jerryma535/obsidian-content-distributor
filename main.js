var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/main.ts
var main_exports = {};
__export(main_exports, {
  default: () => ContentDistributorPlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian3 = require("obsidian");

// src/types.ts
var DEFAULT_SETTINGS = {
  platforms: {
    "wechat-mp": {
      username: "",
      avatarPath: "",
      accountId: "",
      authorName: "",
      accountName: "",
      tags: "",
      columnName: "",
      theme: "classic-green",
      qrCodeDataUrl: "",
      wechatName: "",
      wechatIntro: ""
    },
    "zhihu": {
      username: "",
      avatarPath: "",
      accountId: "",
      authorName: "",
      accountName: "",
      tags: "",
      columnName: "",
      theme: "default"
    },
    "xiaohongshu": {
      username: "",
      avatarPath: "",
      accountId: "",
      authorName: "",
      accountName: "",
      tags: "",
      columnName: "",
      theme: "default"
    }
  }
};

// src/settings.ts
var import_obsidian = require("obsidian");

// src/platforms/themes.ts
var WECHAT_THEMES = [
  {
    id: "classic-green",
    name: "\u7ECF\u5178\u7EFF\u8272",
    description: "\u5FAE\u4FE1\u5B98\u65B9\u98CE\u683C\uFF0C\u7EFF\u8272\u4E3B\u8272\u8C03\uFF0C\u7B80\u6D01\u5E72\u51C0"
  },
  {
    id: "elegant-gray",
    name: "\u9AD8\u7EA7\u7070",
    description: "\u7070\u8272\u8C03\uFF0C\u6C89\u7A33\u5927\u6C14\uFF0C\u9002\u5408\u6DF1\u5EA6\u957F\u6587"
  },
  {
    id: "warm-rust",
    name: "\u6696\u9633\u7EA2\u68D5",
    description: "\u7EA2\u68D5\u8272\u7CFB\uFF0C\u6E29\u6696\u8D28\u611F\uFF0C\u9002\u5408\u4EBA\u6587/\u6545\u4E8B\u7C7B"
  },
  {
    id: "tech-blue",
    name: "\u79D1\u6280\u84DD",
    description: "\u84DD\u8272\u7CFB\uFF0C\u79D1\u6280\u611F\uFF0C\u9002\u5408\u6570\u7801/\u6548\u7387/\u6280\u672F\u6587\u7AE0"
  },
  {
    id: "minimal-black",
    name: "\u6781\u7B80\u9ED1",
    description: "\u9ED1\u767D\u8272\u8C03\uFF0C\u6781\u7B80\u6392\u7248\uFF0C\u9002\u5408\u8BBE\u8BA1/\u968F\u7B14"
  },
  {
    id: "poetry-purple",
    name: "\u8BD7\u610F\u7D2B",
    description: "\u7D2B\u8272\u7CFB\uFF0C\u6587\u827A\u4F18\u96C5\uFF0C\u9002\u5408\u6587\u5B66/\u60C5\u611F/\u8BD7\u6B4C"
  },
  {
    id: "passion-red",
    name: "\u70ED\u60C5\u7EA2",
    description: "\u7EA2\u8272\u7CFB\uFF0C\u70ED\u70C8\u9192\u76EE\uFF0C\u9002\u5408\u6D3B\u52A8/\u4FC3\u9500/\u91CD\u8981\u901A\u77E5"
  },
  {
    id: "claude",
    name: "Claude \u98CE\u683C",
    description: "\u6696\u767D\u5E95\u8272\uFF0C\u67D4\u548C\u68D5\u7070\uFF0C\u5706\u6DA6\u5B57\u4F53\uFF0C\u6E29\u6696\u53CB\u597D"
  }
];
var ZHIHU_THEMES = [
  { id: "default", name: "\u77E5\u4E4E\u9ED8\u8BA4", description: "\u77E5\u4E4E\u6807\u51C6\u84DD\u8272\u98CE\u683C" }
];
var XHS_THEMES = [
  { id: "default", name: "\u5C0F\u7EA2\u4E66\u9ED8\u8BA4", description: "\u5C0F\u7EA2\u4E66\u6807\u51C6\u7EA2\u8272\u98CE\u683C" }
];
function getThemesForPlatform(platform) {
  switch (platform) {
    case "wechat-mp":
      return WECHAT_THEMES;
    case "zhihu":
      return ZHIHU_THEMES;
    case "xiaohongshu":
      return XHS_THEMES;
  }
}
var WECHAT_THEME_STYLES = {
  "classic-green": {
    pageBg: "#ffffff",
    cardBg: "#ffffff",
    accent: "#07c160",
    accentLight: "#e8f8ef",
    headingColor: "#1a1a1a",
    bodyColor: "#333333",
    mutedColor: "#999999",
    borderColor: "#e5e5e5",
    codeBg: "#f5f5f5",
    codeColor: "#c7254e",
    quoteBorder: "#07c160",
    quoteBg: "#f9f9f9",
    quoteColor: "#666666"
  },
  "elegant-gray": {
    pageBg: "#ffffff",
    cardBg: "#ffffff",
    accent: "#5a5a5a",
    accentLight: "#f0f0f0",
    headingColor: "#2c2c2c",
    bodyColor: "#444444",
    mutedColor: "#aaaaaa",
    borderColor: "#e8e8e8",
    codeBg: "#f0f0f0",
    codeColor: "#8a6d3b",
    quoteBorder: "#5a5a5a",
    quoteBg: "#f5f5f5",
    quoteColor: "#777777"
  },
  "warm-rust": {
    pageBg: "#ffffff",
    cardBg: "#fffcf9",
    accent: "#b85c38",
    accentLight: "#f8ede8",
    headingColor: "#3d2a22",
    bodyColor: "#4a372e",
    mutedColor: "#b08a7a",
    borderColor: "#e8d5c8",
    codeBg: "#f5ece8",
    codeColor: "#b85c38",
    quoteBorder: "#b85c38",
    quoteBg: "#f8ede8",
    quoteColor: "#7a5a4a"
  },
  "tech-blue": {
    pageBg: "#ffffff",
    cardBg: "#ffffff",
    accent: "#1a7fd1",
    accentLight: "#e5f0fb",
    headingColor: "#1a2a3a",
    bodyColor: "#2c3e50",
    mutedColor: "#8a9bb5",
    borderColor: "#dce6f0",
    codeBg: "#eef3f8",
    codeColor: "#1a7fd1",
    quoteBorder: "#1a7fd1",
    quoteBg: "#eef3f8",
    quoteColor: "#4a6a8a"
  },
  "minimal-black": {
    pageBg: "#ffffff",
    cardBg: "#ffffff",
    accent: "#222222",
    accentLight: "#f2f2f2",
    headingColor: "#111111",
    bodyColor: "#333333",
    mutedColor: "#bbbbbb",
    borderColor: "#eeeeee",
    codeBg: "#f5f5f5",
    codeColor: "#d63384",
    quoteBorder: "#222222",
    quoteBg: "#f8f8f8",
    quoteColor: "#666666"
  },
  "poetry-purple": {
    pageBg: "#ffffff",
    cardBg: "#fffaff",
    accent: "#8b5cf6",
    accentLight: "#f0ebff",
    headingColor: "#2d1b69",
    bodyColor: "#3d2e5c",
    mutedColor: "#a999cc",
    borderColor: "#e4d9f5",
    codeBg: "#f3eefb",
    codeColor: "#8b5cf6",
    quoteBorder: "#8b5cf6",
    quoteBg: "#f3eefb",
    quoteColor: "#6b5b8a"
  },
  "passion-red": {
    pageBg: "#ffffff",
    cardBg: "#fffafa",
    accent: "#e53935",
    accentLight: "#fce8e8",
    headingColor: "#8b1a1a",
    bodyColor: "#4a2020",
    mutedColor: "#c48888",
    borderColor: "#f5d0d0",
    codeBg: "#fce8e8",
    codeColor: "#e53935",
    quoteBorder: "#e53935",
    quoteBg: "#fce8e8",
    quoteColor: "#8b3a3a"
  },
  "claude": {
    pageBg: "#ffffff",
    cardBg: "#ffffff",
    accent: "#a67c52",
    accentLight: "#f0ebe4",
    headingColor: "#3a322a",
    bodyColor: "#4a4238",
    mutedColor: "#b0a898",
    borderColor: "#e8e0d5",
    codeBg: "#f0ebe4",
    codeColor: "#7a6248",
    quoteBorder: "#d4c9b8",
    quoteBg: "#f5f0e8",
    quoteColor: "#8a7a6a",
    fontFamily: "'-apple-system','Microsoft YaHei','PingFang SC','Helvetica Neue',sans-serif",
    bodyFontSize: "17px",
    lineHeight: "1.75"
  }
};

// src/settings.ts
var PLATFORM_LABELS = {
  "wechat-mp": "\u{1F4AC} \u5FAE\u4FE1\u516C\u4F17\u53F7",
  "zhihu": "\u{1F4DD} \u77E5\u4E4E",
  "xiaohongshu": "\u{1F4D5} \u5C0F\u7EA2\u4E66"
};
var DistributorSettingTab = class extends import_obsidian.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  display() {
    const { containerEl } = this;
    containerEl.empty();
    containerEl.createEl("h2", { text: "\u{1F4E4} \u5185\u5BB9\u5206\u53D1 - \u8BBE\u7F6E" });
    containerEl.createEl("p", {
      text: "\u914D\u7F6E\u5404\u5E73\u53F0\u7684\u4FE1\u606F\uFF0C\u7528\u4E8E\u751F\u6210\u5E26\u6709\u5934\u50CF\u548C\u6635\u79F0\u7684\u9884\u89C8\u6837\u5F0F\u3002",
      attr: { style: "color: var(--text-muted); margin-bottom: 24px;" }
    });
    for (const platform of Object.keys(this.plugin.settings.platforms)) {
      this.renderPlatformSection(containerEl, platform);
    }
  }
  renderPlatformSection(container, platform) {
    const config = this.plugin.settings.platforms[platform];
    const label = PLATFORM_LABELS[platform];
    container.createEl("h3", {
      text: label,
      attr: { style: "margin-top: 28px; margin-bottom: 12px;" }
    });
    const themes = getThemesForPlatform(platform);
    if (themes.length > 1) {
      new import_obsidian.Setting(container).setName("\u4E3B\u9898\u6A21\u677F").setDesc("\u9009\u62E9\u8BE5\u5E73\u53F0\u4F7F\u7528\u7684\u6392\u7248\u4E3B\u9898").addDropdown((dd) => {
        themes.forEach((t) => dd.addOption(t.id, t.name));
        dd.setValue(config.theme || themes[0].id);
        dd.onChange(async (value) => {
          config.theme = value;
          await this.plugin.saveSettings();
        });
      });
      const currentTheme = themes.find((t) => t.id === config.theme);
      if (currentTheme) {
        container.createEl("p", {
          text: currentTheme.description,
          attr: { style: "font-size: 13px; color: var(--text-muted); margin: -8px 0 12px 12px;" }
        });
      }
    }
    new import_obsidian.Setting(container).setName("\u5934\u50CF").setDesc("\u9009\u62E9\u4E00\u5F20\u56FE\u7247\u4F5C\u4E3A\u5E73\u53F0\u5934\u50CF\uFF08\u652F\u6301 PNG/JPG\uFF09").addButton(
      (btn) => btn.setButtonText(config.avatarPath ? "\u66F4\u6362\u5934\u50CF" : "\u9009\u62E9\u5934\u50CF").onClick(async () => {
        const input = document.createElement("input");
        input.type = "file";
        input.accept = "image/png,image/jpeg,image/jpg,image/gif,image/webp";
        input.onchange = async () => {
          var _a;
          const file = (_a = input.files) == null ? void 0 : _a[0];
          if (!file) return;
          const arrayBuffer = await file.arrayBuffer();
          const base64 = btoa(
            new Uint8Array(arrayBuffer).reduce((data, byte) => data + String.fromCharCode(byte), "")
          );
          const mime = file.type || "image/png";
          config.avatarPath = `data:${mime};base64,${base64}`;
          await this.plugin.saveSettings();
          this.display();
        };
        input.click();
      })
    );
    if (config.avatarPath) {
      const avatarPreview = container.createDiv({
        attr: { style: "margin: -4px 0 12px 12px;" }
      });
      avatarPreview.createEl("img", {
        attr: {
          src: config.avatarPath,
          style: "width: 48px; height: 48px; border-radius: 50%; object-fit: cover; border: 2px solid #ddd;"
        }
      });
      avatarPreview.createEl("button", {
        text: "\u79FB\u9664\u5934\u50CF",
        attr: { style: "margin-left: 8px; font-size: 12px; cursor: pointer;" }
      }).addEventListener("click", async () => {
        config.avatarPath = "";
        await this.plugin.saveSettings();
        this.display();
      });
    }
    new import_obsidian.Setting(container).setName("\u7528\u6237\u540D / \u6635\u79F0").setDesc("\u53D1\u5E03\u65F6\u663E\u793A\u7684\u4F5C\u8005\u540D\u79F0").addText(
      (text) => text.setPlaceholder("\u8F93\u5165\u6635\u79F0").setValue(config.username).onChange(async (value) => {
        config.username = value;
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian.Setting(container).setName("\u8D26\u53F7 ID").setDesc("\u5E73\u53F0\u8D26\u53F7\u7684\u552F\u4E00\u6807\u8BC6\uFF08\u5982\u516C\u4F17\u53F7ID\u3001\u77E5\u4E4EID\uFF09").addText(
      (text) => text.setPlaceholder("\u8F93\u5165\u8D26\u53F7 ID").setValue(config.accountId).onChange(async (value) => {
        config.accountId = value;
        await this.plugin.saveSettings();
      })
    );
    if (platform === "wechat-mp") {
      new import_obsidian.Setting(container).setName("\u516C\u4F17\u53F7\u4E8C\u7EF4\u7801").setDesc("\u4E0A\u4F20\u516C\u4F17\u53F7\u4E8C\u7EF4\u7801\u56FE\u7247\uFF0C\u663E\u793A\u5728\u6587\u7AE0\u5E95\u90E8").addButton(
        (btn) => btn.setButtonText(config.qrCodeDataUrl ? "\u66F4\u6362\u4E8C\u7EF4\u7801" : "\u4E0A\u4F20\u4E8C\u7EF4\u7801").onClick(async () => {
          const input = document.createElement("input");
          input.type = "file";
          input.accept = "image/png,image/jpeg,image/jpg,image/gif,image/webp";
          input.onchange = async () => {
            var _a;
            const file = (_a = input.files) == null ? void 0 : _a[0];
            if (!file) return;
            const arrayBuffer = await file.arrayBuffer();
            const base64 = btoa(
              new Uint8Array(arrayBuffer).reduce((data, byte) => data + String.fromCharCode(byte), "")
            );
            const mime = file.type || "image/png";
            config.qrCodeDataUrl = `data:${mime};base64,${base64}`;
            await this.plugin.saveSettings();
            this.display();
          };
          input.click();
        })
      );
      if (config.qrCodeDataUrl) {
        const qrPreview = container.createDiv({
          attr: { style: "margin: -4px 0 12px 12px;" }
        });
        qrPreview.createEl("img", {
          attr: {
            src: config.qrCodeDataUrl,
            style: "width: 64px; height: 64px; object-fit: contain; border: 1px solid #ddd; border-radius: 4px;"
          }
        });
        qrPreview.createEl("button", {
          text: "\u79FB\u9664\u4E8C\u7EF4\u7801",
          attr: { style: "margin-left: 8px; font-size: 12px; cursor: pointer;" }
        }).addEventListener("click", async () => {
          config.qrCodeDataUrl = "";
          await this.plugin.saveSettings();
          this.display();
        });
      }
      new import_obsidian.Setting(container).setName("\u516C\u4F17\u53F7\u540D\u79F0").setDesc("\u663E\u793A\u5728\u4E8C\u7EF4\u7801\u65C1\u8FB9\u7684\u516C\u4F17\u53F7\u540D\u79F0").addText(
        (text) => text.setPlaceholder("\u8F93\u5165\u516C\u4F17\u53F7\u540D\u79F0").setValue(config.wechatName).onChange(async (value) => {
          config.wechatName = value;
          await this.plugin.saveSettings();
        })
      );
      new import_obsidian.Setting(container).setName("\u516C\u4F17\u53F7\u7B80\u4ECB").setDesc("\u4E00\u53E5\u8BDD\u4ECB\u7ECD\u516C\u4F17\u53F7\uFF0C\u663E\u793A\u5728\u540D\u79F0\u4E0B\u65B9").addText(
        (text) => text.setPlaceholder("\u4F8B\u5982\uFF1A\u5206\u4EAB\u6295\u8D44\u5FC3\u5F97\u4E0E\u5E02\u573A\u89C2\u5BDF").setValue(config.wechatIntro).onChange(async (value) => {
          config.wechatIntro = value;
          await this.plugin.saveSettings();
        })
      );
    }
    if (platform === "zhihu") {
      new import_obsidian.Setting(container).setName("\u4E13\u680F\u540D\u79F0\uFF08\u53EF\u9009\uFF09").setDesc("\u53D1\u5E03\u7684\u77E5\u4E4E\u4E13\u680F\u540D").addText(
        (text) => text.setPlaceholder("\u8F93\u5165\u4E13\u680F\u540D\u79F0").setValue(config.columnName).onChange(async (value) => {
          config.columnName = value;
          await this.plugin.saveSettings();
        })
      );
    }
    if (platform === "xiaohongshu") {
      new import_obsidian.Setting(container).setName("\u6807\u7B7E\uFF08Tag\uFF09").setDesc("\u7528\u9017\u53F7\u5206\u9694\uFF0C\u53D1\u5E03\u65F6\u4F1A\u663E\u793A\u5728\u7B14\u8BB0\u5E95\u90E8").addText(
        (text) => text.setPlaceholder("\u4F8B\u5982\uFF1A Obsidian, \u6548\u7387\u5DE5\u5177, \u7B14\u8BB0").setValue(config.tags).onChange(async (value) => {
          config.tags = value;
          await this.plugin.saveSettings();
        })
      );
    }
  }
};

// src/preview-modal.ts
var import_obsidian2 = require("obsidian");

// src/utils/remark.ts
function markdownToHtml(md) {
  let html = md.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  html = html.replace(/^###### (.*$)/gm, "<h6>$1</h6>");
  html = html.replace(/^##### (.*$)/gm, "<h5>$1</h5>");
  html = html.replace(/^#### (.*$)/gm, "<h4>$1</h4>");
  html = html.replace(/^### (.*$)/gm, "<h3>$1</h3>");
  html = html.replace(/^## (.*$)/gm, "<h2>$1</h2>");
  html = html.replace(/^# (.*$)/gm, "<h1>$1</h1>");
  html = html.replace(/\*\*\*(.+?)\*\*\*/g, "<strong><em>$1</em></strong>");
  html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\*(.+?)\*/g, "<em>$1</em>");
  html = html.replace(/`(.+?)`/g, "<code>$1</code>");
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" />');
  html = html.replace(/^- (.*$)/gm, "%%UL_LI%%$1</li>");
  html = html.replace(/^\d+\. (.*$)/gm, "%%OL_LI%%$1</li>");
  const lines = html.split("\n");
  const blockResult = [];
  let inBq = false;
  let bqBuf = [];
  for (const line of lines) {
    const m = line.match(/^&gt;[\s]?(.*)$/);
    if (m) {
      if (!inBq) {
        inBq = true;
        bqBuf = [];
      }
      bqBuf.push(m[1] || "");
    } else {
      if (inBq) {
        const c = bqBuf.map((l) => l.trim()).filter((l) => l).join("<br />");
        if (c) blockResult.push(`<blockquote><p>${c}</p></blockquote>`);
        inBq = false;
        bqBuf = [];
      }
      blockResult.push(line);
    }
  }
  if (inBq) {
    const c = bqBuf.map((l) => l.trim()).filter((l) => l).join("<br />");
    if (c) blockResult.push(`<blockquote><p>${c}</p></blockquote>`);
  }
  html = blockResult.join("\n");
  html = html.replace(/(%%UL_LI%%.*?<\/li>\n?)+/g, (match) => {
    return `<ul>${match.replace(/%%UL_LI%%/g, "<li>")}</ul>`;
  });
  html = html.replace(/(%%OL_LI%%.*?<\/li>\s*)+/g, (match) => {
    const trimmed = match.replace(/\s+$/, "");
    let counter = 1;
    const items = trimmed.replace(/%%OL_LI%%(.*?)<\/li>/g, (_mm, content) => {
      const num = counter++;
      return `<p style="margin:0 0 8px;"><span style="margin-right:6px;">${num}.</span>${content}</p>`;
    });
    return `<div>${items}</div>`;
  });
  html = html.replace(/^---$/gm, "<hr />");
  const finalLines = html.split("\n");
  const finalResult = [];
  const blockTags = ["<h", "<ul", "<ol", "<li", "<blockquote", "<hr", "<img", "<div", "</ul", "</ol", "</blockquote", "</div"];
  for (const line of finalLines) {
    const t = line.trim();
    if (!t) {
      finalResult.push("");
      continue;
    }
    if (blockTags.some((tag) => t.startsWith(tag))) {
      finalResult.push(t);
    } else {
      finalResult.push(`<p>${t}</p>`);
    }
  }
  return finalResult.join("\n");
}

// src/platforms/renderer.ts
function renderForPlatform(opts) {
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
function getFontFamily(s) {
  return s.fontFamily || "-apple-system,'PingFang SC','Microsoft YaHei',sans-serif";
}
function getBodyFontSize(s) {
  return s.bodyFontSize || "17px";
}
function getLineHeight(s) {
  return s.lineHeight || "1.75";
}
function buildAccountHeader(config, accentColor, defaultLetter) {
  const displayName = config.username || config.authorName || "";
  const displayId = config.accountId || "";
  if (!displayName && !displayId) return "";
  let avatarHtml;
  if (config.avatarPath && config.avatarPath.startsWith("data:image")) {
    avatarHtml = `<img src="${escapeAttr(config.avatarPath)}" alt="avatar" style="width:40px;height:40px;border-radius:50%;object-fit:cover;flex-shrink:0;" />`;
  } else {
    const letter = (displayName || defaultLetter).charAt(0).toUpperCase();
    avatarHtml = `<div style="width:40px;height:40px;border-radius:50%;background:${accentColor};color:#fff;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:700;flex-shrink:0;overflow:hidden;">${escapeHtml(letter)}</div>`;
  }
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
function renderWeChatMP(opts, themeId) {
  const { title, config } = opts;
  const mdBodyHtml = markdownToHtml(opts.content);
  const s = WECHAT_THEME_STYLES[themeId] || WECHAT_THEME_STYLES["classic-green"];
  const body = styleWeChatBody(mdBodyHtml, s, themeId);
  const fontFamily = getFontFamily(s);
  const bodyFontSize = getBodyFontSize(s);
  const lineHeight = getLineHeight(s);
  const accountHeader = buildAccountHeader(config, s.accent, "\u516C");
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
      ${config.qrCodeDataUrl ? `<img src="${escapeAttr(config.qrCodeDataUrl)}" alt="\u516C\u4F17\u53F7\u4E8C\u7EF4\u7801" style="width:80px;height:80px;border-radius:4px;object-fit:contain;flex-shrink:0;" />` : `<div style="width:80px;height:80px;border-radius:4px;background:${s.accentLight};color:${s.mutedColor};display:flex;align-items:center;justify-content:center;font-size:12px;flex-shrink:0;">\u4E8C\u7EF4\u7801</div>`}
      <div style="display:flex;flex-direction:column;justify-content:center;min-height:80px;">
        <span style="font-size:15px;font-weight:600;color:#1a1a1a;line-height:1.4;">${escapeHtml(config.wechatName || "")}</span>
        <span style="font-size:13px;color:#333333;line-height:1.4;margin-top:4px;">${escapeHtml(config.wechatIntro || "")}</span>
      </div>
    </div>
    ` : ""}

  </div>
</body>
</html>`;
  const bodyHtml = `<h1>${escapeHtml(title)}</h1>
${body}`;
  const plainText = `${title}

${stripHtml(bodyHtml)}`;
  return { html, bodyHtml, plainText, platform: "wechat-mp", theme: themeId };
}
function styleWeChatBody(html, s, themeId) {
  let r = html;
  r = r.replace(/<h1>/g, `<h1 style="font-size:20px;font-weight:700;margin:28px 0 12px;color:${s.headingColor};font-family:${s.fontFamily || "inherit"};">`);
  let h2Counter = 0;
  r = r.replace(/<h2>(.+?)<\/h2>/g, (_m, c) => {
    h2Counter++;
    const h2Num = String(h2Counter).padStart(2, "0");
    return `<h2 style="font-size:18px;font-weight:700;margin:24px 0 10px;color:${s.accent};font-family:${s.fontFamily || "inherit"};"><span style="color:${s.accent};font-weight:700;">${h2Num} | </span>${c}</h2>`;
  });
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
function renderZhihu(opts) {
  const { title, config } = opts;
  const mdBodyHtml = markdownToHtml(opts.content);
  const styledBody = styleZhihuBody(mdBodyHtml);
  const accountHeader = buildAccountHeader(config, "#0066ff", "\u77E5");
  const html = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8" /></head>
<body style="margin:0;padding:0;background:#fff;font-family:-apple-system,'PingFang SC','Hiragino Sans GB',sans-serif;color:#1a1a1a;">
  <div style="max-width:690px;margin:0 auto;padding:24px 20px 40px;">

    ${accountHeader ? accountHeader + `<div style="margin-bottom:12px;"></div>` : ""}
    ${config.columnName ? `<div style="font-size:13px;color:#8590a6;margin-bottom:16px;">\u4E13\u680F\uFF1A${escapeHtml(config.columnName)}</div>` : ""}

    <h1 style="font-size:20px;font-weight:600;line-height:1.6;margin:0 0 24px;color:#121212;text-align:center;">${escapeHtml(title)}</h1>

    <div style="font-size:16px;line-height:1.8;letter-spacing:0.3px;">
      ${styledBody}
    </div>
  </div>
</body>
</html>`;
  const bodyHtml = `<h1>${escapeHtml(title)}</h1>
${styledBody}`;
  const plainText = `${title}

${stripHtml(bodyHtml)}`;
  return { html, bodyHtml, plainText, platform: "zhihu", theme: "default" };
}
function styleZhihuBody(html) {
  let r = html;
  r = r.replace(/<h1>/g, '<h1 style="font-size:19px;font-weight:600;margin:24px 0 10px;color:#121212;">');
  let h2Counter = 0;
  r = r.replace(/<h2>(.+?)<\/h2>/g, (_m, c) => {
    h2Counter++;
    const h2Num = String(h2Counter).padStart(2, "0");
    return `<h2 style="font-size:18px;font-weight:600;margin:22px 0 10px;color:#0066ff;"><span style="color:#0066ff;font-weight:700;">${h2Num} | </span>${c}</h2>`;
  });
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
function renderXiaohongshu(opts) {
  const { title, config } = opts;
  const mdBodyHtml = markdownToHtml(opts.content);
  const styledBody = styleXiaohongshuBody(mdBodyHtml);
  const accountHeader = buildAccountHeader(config, "#ff2442", "\u7EA2");
  const html = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8" /></head>
<body style="margin:0;padding:0;background:#f5f5f5;font-family:-apple-system,'PingFang SC','Microsoft YaHei',sans-serif;color:#333;">
  <div style="max-width:500px;margin:0 auto;padding:16px;">
    <div style="background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 1px 4px rgba(0,0,0,0.06);">

      ${accountHeader ? `<div style="display:flex;align-items:center;padding:16px 16px 0;">
        <div style="flex:1;">${accountHeader.replace("padding:16px 16px 0;", "padding:0;")}</div>
        <div style="font-size:12px;color:#999;flex-shrink:0;margin-left:auto;">\u7B14\u8BB0 \xB7 ${(/* @__PURE__ */ new Date()).toLocaleDateString("zh-CN")}</div>
      </div>` : ""}

      <div style="padding:12px 16px 0;">
        <h1 style="font-size:17px;font-weight:700;line-height:1.5;margin:0;color:#222;text-align:center;">${escapeHtml(title)}</h1>
      </div>

      <div style="padding:12px 16px 16px;font-size:15px;line-height:1.7;letter-spacing:0.3px;color:#333;">
        ${styledBody}
      </div>

      ${config.tags ? `
      <div style="padding:0 16px 12px;display:flex;flex-wrap:wrap;gap:6px;">
        ${config.tags.split(/[,，\s]+/).filter(Boolean).map(
    (tag) => `<span style="background:#f0f0f0;padding:4px 10px;border-radius:20px;font-size:12px;color:#666;">#${escapeHtml(tag)}</span>`
  ).join("")}
      </div>` : ""}

      <div style="padding:12px 16px;border-top:1px solid #f0f0f0;display:flex;gap:24px;font-size:13px;color:#999;">
        <span>\u2764\uFE0F 0</span>
        <span>\u{1F4AC} 0</span>
        <span>\u{1F4CC} 0</span>
      </div>

    </div>
  </div>
</body>
</html>`;
  const bodyHtml = `<h1>${escapeHtml(title)}</h1>
${styledBody}`;
  const plainText = `${title}

${stripHtml(bodyHtml)}`;
  return { html, bodyHtml, plainText, platform: "xiaohongshu", theme: "default" };
}
function styleXiaohongshuBody(html) {
  let r = html;
  r = r.replace(/<h1>/g, '<h1 style="font-size:17px;font-weight:700;margin:16px 0 8px;color:#222;">');
  let h2Counter = 0;
  r = r.replace(/<h2>(.+?)<\/h2>/g, (_m, c) => {
    h2Counter++;
    const h2Num = String(h2Counter).padStart(2, "0");
    return `<h2 style="font-size:16px;font-weight:600;margin:14px 0 6px;color:#ff2442;"><span style="color:#ff2442;font-weight:700;">${h2Num} | </span>${c}</h2>`;
  });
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
function escapeHtml(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}
function escapeAttr(text) {
  return text.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}
function stripHtml(html) {
  return html.replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#039;/g, "'");
}

// node_modules/html-to-image/es/util.js
function resolveUrl(url, baseUrl) {
  if (url.match(/^[a-z]+:\/\//i)) {
    return url;
  }
  if (url.match(/^\/\//)) {
    return window.location.protocol + url;
  }
  if (url.match(/^[a-z]+:/i)) {
    return url;
  }
  const doc = document.implementation.createHTMLDocument();
  const base = doc.createElement("base");
  const a = doc.createElement("a");
  doc.head.appendChild(base);
  doc.body.appendChild(a);
  if (baseUrl) {
    base.href = baseUrl;
  }
  a.href = url;
  return a.href;
}
var uuid = /* @__PURE__ */ (() => {
  let counter = 0;
  const random = () => (
    // eslint-disable-next-line no-bitwise
    `0000${(Math.random() * 36 ** 4 << 0).toString(36)}`.slice(-4)
  );
  return () => {
    counter += 1;
    return `u${random()}${counter}`;
  };
})();
function toArray(arrayLike) {
  const arr = [];
  for (let i = 0, l = arrayLike.length; i < l; i++) {
    arr.push(arrayLike[i]);
  }
  return arr;
}
var styleProps = null;
function getStyleProperties(options = {}) {
  if (styleProps) {
    return styleProps;
  }
  if (options.includeStyleProperties) {
    styleProps = options.includeStyleProperties;
    return styleProps;
  }
  styleProps = toArray(window.getComputedStyle(document.documentElement));
  return styleProps;
}
function px(node, styleProperty) {
  const win = node.ownerDocument.defaultView || window;
  const val = win.getComputedStyle(node).getPropertyValue(styleProperty);
  return val ? parseFloat(val.replace("px", "")) : 0;
}
function getNodeWidth(node) {
  const leftBorder = px(node, "border-left-width");
  const rightBorder = px(node, "border-right-width");
  return node.clientWidth + leftBorder + rightBorder;
}
function getNodeHeight(node) {
  const topBorder = px(node, "border-top-width");
  const bottomBorder = px(node, "border-bottom-width");
  return node.clientHeight + topBorder + bottomBorder;
}
function getImageSize(targetNode, options = {}) {
  const width = options.width || getNodeWidth(targetNode);
  const height = options.height || getNodeHeight(targetNode);
  return { width, height };
}
function getPixelRatio() {
  let ratio;
  let FINAL_PROCESS;
  try {
    FINAL_PROCESS = process;
  } catch (e) {
  }
  const val = FINAL_PROCESS && FINAL_PROCESS.env ? FINAL_PROCESS.env.devicePixelRatio : null;
  if (val) {
    ratio = parseInt(val, 10);
    if (Number.isNaN(ratio)) {
      ratio = 1;
    }
  }
  return ratio || window.devicePixelRatio || 1;
}
var canvasDimensionLimit = 16384;
function checkCanvasDimensions(canvas) {
  if (canvas.width > canvasDimensionLimit || canvas.height > canvasDimensionLimit) {
    if (canvas.width > canvasDimensionLimit && canvas.height > canvasDimensionLimit) {
      if (canvas.width > canvas.height) {
        canvas.height *= canvasDimensionLimit / canvas.width;
        canvas.width = canvasDimensionLimit;
      } else {
        canvas.width *= canvasDimensionLimit / canvas.height;
        canvas.height = canvasDimensionLimit;
      }
    } else if (canvas.width > canvasDimensionLimit) {
      canvas.height *= canvasDimensionLimit / canvas.width;
      canvas.width = canvasDimensionLimit;
    } else {
      canvas.width *= canvasDimensionLimit / canvas.height;
      canvas.height = canvasDimensionLimit;
    }
  }
}
function canvasToBlob(canvas, options = {}) {
  if (canvas.toBlob) {
    return new Promise((resolve) => {
      canvas.toBlob(resolve, options.type ? options.type : "image/png", options.quality ? options.quality : 1);
    });
  }
  return new Promise((resolve) => {
    const binaryString = window.atob(canvas.toDataURL(options.type ? options.type : void 0, options.quality ? options.quality : void 0).split(",")[1]);
    const len = binaryString.length;
    const binaryArray = new Uint8Array(len);
    for (let i = 0; i < len; i += 1) {
      binaryArray[i] = binaryString.charCodeAt(i);
    }
    resolve(new Blob([binaryArray], {
      type: options.type ? options.type : "image/png"
    }));
  });
}
function createImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      img.decode().then(() => {
        requestAnimationFrame(() => resolve(img));
      });
    };
    img.onerror = reject;
    img.crossOrigin = "anonymous";
    img.decoding = "async";
    img.src = url;
  });
}
async function svgToDataURL(svg) {
  return Promise.resolve().then(() => new XMLSerializer().serializeToString(svg)).then(encodeURIComponent).then((html) => `data:image/svg+xml;charset=utf-8,${html}`);
}
async function nodeToDataURL(node, width, height) {
  const xmlns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(xmlns, "svg");
  const foreignObject = document.createElementNS(xmlns, "foreignObject");
  svg.setAttribute("width", `${width}`);
  svg.setAttribute("height", `${height}`);
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  foreignObject.setAttribute("width", "100%");
  foreignObject.setAttribute("height", "100%");
  foreignObject.setAttribute("x", "0");
  foreignObject.setAttribute("y", "0");
  foreignObject.setAttribute("externalResourcesRequired", "true");
  svg.appendChild(foreignObject);
  foreignObject.appendChild(node);
  return svgToDataURL(svg);
}
var isInstanceOfElement = (node, instance) => {
  if (node instanceof instance)
    return true;
  const nodePrototype = Object.getPrototypeOf(node);
  if (nodePrototype === null)
    return false;
  return nodePrototype.constructor.name === instance.name || isInstanceOfElement(nodePrototype, instance);
};

// node_modules/html-to-image/es/clone-pseudos.js
function formatCSSText(style) {
  const content = style.getPropertyValue("content");
  return `${style.cssText} content: '${content.replace(/'|"/g, "")}';`;
}
function formatCSSProperties(style, options) {
  return getStyleProperties(options).map((name) => {
    const value = style.getPropertyValue(name);
    const priority = style.getPropertyPriority(name);
    return `${name}: ${value}${priority ? " !important" : ""};`;
  }).join(" ");
}
function getPseudoElementStyle(className, pseudo, style, options) {
  const selector = `.${className}:${pseudo}`;
  const cssText = style.cssText ? formatCSSText(style) : formatCSSProperties(style, options);
  return document.createTextNode(`${selector}{${cssText}}`);
}
function clonePseudoElement(nativeNode, clonedNode, pseudo, options) {
  const style = window.getComputedStyle(nativeNode, pseudo);
  const content = style.getPropertyValue("content");
  if (content === "" || content === "none") {
    return;
  }
  const className = uuid();
  try {
    clonedNode.className = `${clonedNode.className} ${className}`;
  } catch (err) {
    return;
  }
  const styleElement = document.createElement("style");
  styleElement.appendChild(getPseudoElementStyle(className, pseudo, style, options));
  clonedNode.appendChild(styleElement);
}
function clonePseudoElements(nativeNode, clonedNode, options) {
  clonePseudoElement(nativeNode, clonedNode, ":before", options);
  clonePseudoElement(nativeNode, clonedNode, ":after", options);
}

// node_modules/html-to-image/es/mimes.js
var WOFF = "application/font-woff";
var JPEG = "image/jpeg";
var mimes = {
  woff: WOFF,
  woff2: WOFF,
  ttf: "application/font-truetype",
  eot: "application/vnd.ms-fontobject",
  png: "image/png",
  jpg: JPEG,
  jpeg: JPEG,
  gif: "image/gif",
  tiff: "image/tiff",
  svg: "image/svg+xml",
  webp: "image/webp"
};
function getExtension(url) {
  const match = /\.([^./]*?)$/g.exec(url);
  return match ? match[1] : "";
}
function getMimeType(url) {
  const extension = getExtension(url).toLowerCase();
  return mimes[extension] || "";
}

// node_modules/html-to-image/es/dataurl.js
function getContentFromDataUrl(dataURL) {
  return dataURL.split(/,/)[1];
}
function isDataUrl(url) {
  return url.search(/^(data:)/) !== -1;
}
function makeDataUrl(content, mimeType) {
  return `data:${mimeType};base64,${content}`;
}
async function fetchAsDataURL(url, init, process2) {
  const res = await fetch(url, init);
  if (res.status === 404) {
    throw new Error(`Resource "${res.url}" not found`);
  }
  const blob = await res.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onloadend = () => {
      try {
        resolve(process2({ res, result: reader.result }));
      } catch (error) {
        reject(error);
      }
    };
    reader.readAsDataURL(blob);
  });
}
var cache = {};
function getCacheKey(url, contentType, includeQueryParams) {
  let key = url.replace(/\?.*/, "");
  if (includeQueryParams) {
    key = url;
  }
  if (/ttf|otf|eot|woff2?/i.test(key)) {
    key = key.replace(/.*\//, "");
  }
  return contentType ? `[${contentType}]${key}` : key;
}
async function resourceToDataURL(resourceUrl, contentType, options) {
  const cacheKey = getCacheKey(resourceUrl, contentType, options.includeQueryParams);
  if (cache[cacheKey] != null) {
    return cache[cacheKey];
  }
  if (options.cacheBust) {
    resourceUrl += (/\?/.test(resourceUrl) ? "&" : "?") + (/* @__PURE__ */ new Date()).getTime();
  }
  let dataURL;
  try {
    const content = await fetchAsDataURL(resourceUrl, options.fetchRequestInit, ({ res, result }) => {
      if (!contentType) {
        contentType = res.headers.get("Content-Type") || "";
      }
      return getContentFromDataUrl(result);
    });
    dataURL = makeDataUrl(content, contentType);
  } catch (error) {
    dataURL = options.imagePlaceholder || "";
    let msg = `Failed to fetch resource: ${resourceUrl}`;
    if (error) {
      msg = typeof error === "string" ? error : error.message;
    }
    if (msg) {
      console.warn(msg);
    }
  }
  cache[cacheKey] = dataURL;
  return dataURL;
}

// node_modules/html-to-image/es/clone-node.js
async function cloneCanvasElement(canvas) {
  const dataURL = canvas.toDataURL();
  if (dataURL === "data:,") {
    return canvas.cloneNode(false);
  }
  return createImage(dataURL);
}
async function cloneVideoElement(video, options) {
  if (video.currentSrc) {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = video.clientWidth;
    canvas.height = video.clientHeight;
    ctx === null || ctx === void 0 ? void 0 : ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataURL2 = canvas.toDataURL();
    return createImage(dataURL2);
  }
  const poster = video.poster;
  const contentType = getMimeType(poster);
  const dataURL = await resourceToDataURL(poster, contentType, options);
  return createImage(dataURL);
}
async function cloneIFrameElement(iframe, options) {
  var _a;
  try {
    if ((_a = iframe === null || iframe === void 0 ? void 0 : iframe.contentDocument) === null || _a === void 0 ? void 0 : _a.body) {
      return await cloneNode(iframe.contentDocument.body, options, true);
    }
  } catch (_b) {
  }
  return iframe.cloneNode(false);
}
async function cloneSingleNode(node, options) {
  if (isInstanceOfElement(node, HTMLCanvasElement)) {
    return cloneCanvasElement(node);
  }
  if (isInstanceOfElement(node, HTMLVideoElement)) {
    return cloneVideoElement(node, options);
  }
  if (isInstanceOfElement(node, HTMLIFrameElement)) {
    return cloneIFrameElement(node, options);
  }
  return node.cloneNode(isSVGElement(node));
}
var isSlotElement = (node) => node.tagName != null && node.tagName.toUpperCase() === "SLOT";
var isSVGElement = (node) => node.tagName != null && node.tagName.toUpperCase() === "SVG";
async function cloneChildren(nativeNode, clonedNode, options) {
  var _a, _b;
  if (isSVGElement(clonedNode)) {
    return clonedNode;
  }
  let children = [];
  if (isSlotElement(nativeNode) && nativeNode.assignedNodes) {
    children = toArray(nativeNode.assignedNodes());
  } else if (isInstanceOfElement(nativeNode, HTMLIFrameElement) && ((_a = nativeNode.contentDocument) === null || _a === void 0 ? void 0 : _a.body)) {
    children = toArray(nativeNode.contentDocument.body.childNodes);
  } else {
    children = toArray(((_b = nativeNode.shadowRoot) !== null && _b !== void 0 ? _b : nativeNode).childNodes);
  }
  if (children.length === 0 || isInstanceOfElement(nativeNode, HTMLVideoElement)) {
    return clonedNode;
  }
  await children.reduce((deferred, child) => deferred.then(() => cloneNode(child, options)).then((clonedChild) => {
    if (clonedChild) {
      clonedNode.appendChild(clonedChild);
    }
  }), Promise.resolve());
  return clonedNode;
}
function cloneCSSStyle(nativeNode, clonedNode, options) {
  const targetStyle = clonedNode.style;
  if (!targetStyle) {
    return;
  }
  const sourceStyle = window.getComputedStyle(nativeNode);
  if (sourceStyle.cssText) {
    targetStyle.cssText = sourceStyle.cssText;
    targetStyle.transformOrigin = sourceStyle.transformOrigin;
  } else {
    getStyleProperties(options).forEach((name) => {
      let value = sourceStyle.getPropertyValue(name);
      if (name === "font-size" && value.endsWith("px")) {
        const reducedFont = Math.floor(parseFloat(value.substring(0, value.length - 2))) - 0.1;
        value = `${reducedFont}px`;
      }
      if (isInstanceOfElement(nativeNode, HTMLIFrameElement) && name === "display" && value === "inline") {
        value = "block";
      }
      if (name === "d" && clonedNode.getAttribute("d")) {
        value = `path(${clonedNode.getAttribute("d")})`;
      }
      targetStyle.setProperty(name, value, sourceStyle.getPropertyPriority(name));
    });
  }
}
function cloneInputValue(nativeNode, clonedNode) {
  if (isInstanceOfElement(nativeNode, HTMLTextAreaElement)) {
    clonedNode.innerHTML = nativeNode.value;
  }
  if (isInstanceOfElement(nativeNode, HTMLInputElement)) {
    clonedNode.setAttribute("value", nativeNode.value);
  }
}
function cloneSelectValue(nativeNode, clonedNode) {
  if (isInstanceOfElement(nativeNode, HTMLSelectElement)) {
    const clonedSelect = clonedNode;
    const selectedOption = Array.from(clonedSelect.children).find((child) => nativeNode.value === child.getAttribute("value"));
    if (selectedOption) {
      selectedOption.setAttribute("selected", "");
    }
  }
}
function decorate(nativeNode, clonedNode, options) {
  if (isInstanceOfElement(clonedNode, Element)) {
    cloneCSSStyle(nativeNode, clonedNode, options);
    clonePseudoElements(nativeNode, clonedNode, options);
    cloneInputValue(nativeNode, clonedNode);
    cloneSelectValue(nativeNode, clonedNode);
  }
  return clonedNode;
}
async function ensureSVGSymbols(clone, options) {
  const uses = clone.querySelectorAll ? clone.querySelectorAll("use") : [];
  if (uses.length === 0) {
    return clone;
  }
  const processedDefs = {};
  for (let i = 0; i < uses.length; i++) {
    const use = uses[i];
    const id = use.getAttribute("xlink:href");
    if (id) {
      const exist = clone.querySelector(id);
      const definition = document.querySelector(id);
      if (!exist && definition && !processedDefs[id]) {
        processedDefs[id] = await cloneNode(definition, options, true);
      }
    }
  }
  const nodes = Object.values(processedDefs);
  if (nodes.length) {
    const ns = "http://www.w3.org/1999/xhtml";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("xmlns", ns);
    svg.style.position = "absolute";
    svg.style.width = "0";
    svg.style.height = "0";
    svg.style.overflow = "hidden";
    svg.style.display = "none";
    const defs = document.createElementNS(ns, "defs");
    svg.appendChild(defs);
    for (let i = 0; i < nodes.length; i++) {
      defs.appendChild(nodes[i]);
    }
    clone.appendChild(svg);
  }
  return clone;
}
async function cloneNode(node, options, isRoot) {
  if (!isRoot && options.filter && !options.filter(node)) {
    return null;
  }
  return Promise.resolve(node).then((clonedNode) => cloneSingleNode(clonedNode, options)).then((clonedNode) => cloneChildren(node, clonedNode, options)).then((clonedNode) => decorate(node, clonedNode, options)).then((clonedNode) => ensureSVGSymbols(clonedNode, options));
}

// node_modules/html-to-image/es/embed-resources.js
var URL_REGEX = /url\((['"]?)([^'"]+?)\1\)/g;
var URL_WITH_FORMAT_REGEX = /url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g;
var FONT_SRC_REGEX = /src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;
function toRegex(url) {
  const escaped = url.replace(/([.*+?^${}()|\[\]\/\\])/g, "\\$1");
  return new RegExp(`(url\\(['"]?)(${escaped})(['"]?\\))`, "g");
}
function parseURLs(cssText) {
  const urls = [];
  cssText.replace(URL_REGEX, (raw, quotation, url) => {
    urls.push(url);
    return raw;
  });
  return urls.filter((url) => !isDataUrl(url));
}
async function embed(cssText, resourceURL, baseURL, options, getContentFromUrl) {
  try {
    const resolvedURL = baseURL ? resolveUrl(resourceURL, baseURL) : resourceURL;
    const contentType = getMimeType(resourceURL);
    let dataURL;
    if (getContentFromUrl) {
      const content = await getContentFromUrl(resolvedURL);
      dataURL = makeDataUrl(content, contentType);
    } else {
      dataURL = await resourceToDataURL(resolvedURL, contentType, options);
    }
    return cssText.replace(toRegex(resourceURL), `$1${dataURL}$3`);
  } catch (error) {
  }
  return cssText;
}
function filterPreferredFontFormat(str, { preferredFontFormat }) {
  return !preferredFontFormat ? str : str.replace(FONT_SRC_REGEX, (match) => {
    while (true) {
      const [src, , format] = URL_WITH_FORMAT_REGEX.exec(match) || [];
      if (!format) {
        return "";
      }
      if (format === preferredFontFormat) {
        return `src: ${src};`;
      }
    }
  });
}
function shouldEmbed(url) {
  return url.search(URL_REGEX) !== -1;
}
async function embedResources(cssText, baseUrl, options) {
  if (!shouldEmbed(cssText)) {
    return cssText;
  }
  const filteredCSSText = filterPreferredFontFormat(cssText, options);
  const urls = parseURLs(filteredCSSText);
  return urls.reduce((deferred, url) => deferred.then((css) => embed(css, url, baseUrl, options)), Promise.resolve(filteredCSSText));
}

// node_modules/html-to-image/es/embed-images.js
async function embedProp(propName, node, options) {
  var _a;
  const propValue = (_a = node.style) === null || _a === void 0 ? void 0 : _a.getPropertyValue(propName);
  if (propValue) {
    const cssString = await embedResources(propValue, null, options);
    node.style.setProperty(propName, cssString, node.style.getPropertyPriority(propName));
    return true;
  }
  return false;
}
async function embedBackground(clonedNode, options) {
  ;
  await embedProp("background", clonedNode, options) || await embedProp("background-image", clonedNode, options);
  await embedProp("mask", clonedNode, options) || await embedProp("-webkit-mask", clonedNode, options) || await embedProp("mask-image", clonedNode, options) || await embedProp("-webkit-mask-image", clonedNode, options);
}
async function embedImageNode(clonedNode, options) {
  const isImageElement = isInstanceOfElement(clonedNode, HTMLImageElement);
  if (!(isImageElement && !isDataUrl(clonedNode.src)) && !(isInstanceOfElement(clonedNode, SVGImageElement) && !isDataUrl(clonedNode.href.baseVal))) {
    return;
  }
  const url = isImageElement ? clonedNode.src : clonedNode.href.baseVal;
  const dataURL = await resourceToDataURL(url, getMimeType(url), options);
  await new Promise((resolve, reject) => {
    clonedNode.onload = resolve;
    clonedNode.onerror = options.onImageErrorHandler ? (...attributes) => {
      try {
        resolve(options.onImageErrorHandler(...attributes));
      } catch (error) {
        reject(error);
      }
    } : reject;
    const image = clonedNode;
    if (image.decode) {
      image.decode = resolve;
    }
    if (image.loading === "lazy") {
      image.loading = "eager";
    }
    if (isImageElement) {
      clonedNode.srcset = "";
      clonedNode.src = dataURL;
    } else {
      clonedNode.href.baseVal = dataURL;
    }
  });
}
async function embedChildren(clonedNode, options) {
  const children = toArray(clonedNode.childNodes);
  const deferreds = children.map((child) => embedImages(child, options));
  await Promise.all(deferreds).then(() => clonedNode);
}
async function embedImages(clonedNode, options) {
  if (isInstanceOfElement(clonedNode, Element)) {
    await embedBackground(clonedNode, options);
    await embedImageNode(clonedNode, options);
    await embedChildren(clonedNode, options);
  }
}

// node_modules/html-to-image/es/apply-style.js
function applyStyle(node, options) {
  const { style } = node;
  if (options.backgroundColor) {
    style.backgroundColor = options.backgroundColor;
  }
  if (options.width) {
    style.width = `${options.width}px`;
  }
  if (options.height) {
    style.height = `${options.height}px`;
  }
  const manual = options.style;
  if (manual != null) {
    Object.keys(manual).forEach((key) => {
      style[key] = manual[key];
    });
  }
  return node;
}

// node_modules/html-to-image/es/embed-webfonts.js
var cssFetchCache = {};
async function fetchCSS(url) {
  let cache2 = cssFetchCache[url];
  if (cache2 != null) {
    return cache2;
  }
  const res = await fetch(url);
  const cssText = await res.text();
  cache2 = { url, cssText };
  cssFetchCache[url] = cache2;
  return cache2;
}
async function embedFonts(data, options) {
  let cssText = data.cssText;
  const regexUrl = /url\(["']?([^"')]+)["']?\)/g;
  const fontLocs = cssText.match(/url\([^)]+\)/g) || [];
  const loadFonts = fontLocs.map(async (loc) => {
    let url = loc.replace(regexUrl, "$1");
    if (!url.startsWith("https://")) {
      url = new URL(url, data.url).href;
    }
    return fetchAsDataURL(url, options.fetchRequestInit, ({ result }) => {
      cssText = cssText.replace(loc, `url(${result})`);
      return [loc, result];
    });
  });
  return Promise.all(loadFonts).then(() => cssText);
}
function parseCSS(source) {
  if (source == null) {
    return [];
  }
  const result = [];
  const commentsRegex = /(\/\*[\s\S]*?\*\/)/gi;
  let cssText = source.replace(commentsRegex, "");
  const keyframesRegex = new RegExp("((@.*?keyframes [\\s\\S]*?){([\\s\\S]*?}\\s*?)})", "gi");
  while (true) {
    const matches = keyframesRegex.exec(cssText);
    if (matches === null) {
      break;
    }
    result.push(matches[0]);
  }
  cssText = cssText.replace(keyframesRegex, "");
  const importRegex = /@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi;
  const combinedCSSRegex = "((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})";
  const unifiedRegex = new RegExp(combinedCSSRegex, "gi");
  while (true) {
    let matches = importRegex.exec(cssText);
    if (matches === null) {
      matches = unifiedRegex.exec(cssText);
      if (matches === null) {
        break;
      } else {
        importRegex.lastIndex = unifiedRegex.lastIndex;
      }
    } else {
      unifiedRegex.lastIndex = importRegex.lastIndex;
    }
    result.push(matches[0]);
  }
  return result;
}
async function getCSSRules(styleSheets, options) {
  const ret = [];
  const deferreds = [];
  styleSheets.forEach((sheet) => {
    if ("cssRules" in sheet) {
      try {
        toArray(sheet.cssRules || []).forEach((item, index) => {
          if (item.type === CSSRule.IMPORT_RULE) {
            let importIndex = index + 1;
            const url = item.href;
            const deferred = fetchCSS(url).then((metadata) => embedFonts(metadata, options)).then((cssText) => parseCSS(cssText).forEach((rule) => {
              try {
                sheet.insertRule(rule, rule.startsWith("@import") ? importIndex += 1 : sheet.cssRules.length);
              } catch (error) {
                console.error("Error inserting rule from remote css", {
                  rule,
                  error
                });
              }
            })).catch((e) => {
              console.error("Error loading remote css", e.toString());
            });
            deferreds.push(deferred);
          }
        });
      } catch (e) {
        const inline = styleSheets.find((a) => a.href == null) || document.styleSheets[0];
        if (sheet.href != null) {
          deferreds.push(fetchCSS(sheet.href).then((metadata) => embedFonts(metadata, options)).then((cssText) => parseCSS(cssText).forEach((rule) => {
            inline.insertRule(rule, inline.cssRules.length);
          })).catch((err) => {
            console.error("Error loading remote stylesheet", err);
          }));
        }
        console.error("Error inlining remote css file", e);
      }
    }
  });
  return Promise.all(deferreds).then(() => {
    styleSheets.forEach((sheet) => {
      if ("cssRules" in sheet) {
        try {
          toArray(sheet.cssRules || []).forEach((item) => {
            ret.push(item);
          });
        } catch (e) {
          console.error(`Error while reading CSS rules from ${sheet.href}`, e);
        }
      }
    });
    return ret;
  });
}
function getWebFontRules(cssRules) {
  return cssRules.filter((rule) => rule.type === CSSRule.FONT_FACE_RULE).filter((rule) => shouldEmbed(rule.style.getPropertyValue("src")));
}
async function parseWebFontRules(node, options) {
  if (node.ownerDocument == null) {
    throw new Error("Provided element is not within a Document");
  }
  const styleSheets = toArray(node.ownerDocument.styleSheets);
  const cssRules = await getCSSRules(styleSheets, options);
  return getWebFontRules(cssRules);
}
function normalizeFontFamily(font) {
  return font.trim().replace(/["']/g, "");
}
function getUsedFonts(node) {
  const fonts = /* @__PURE__ */ new Set();
  function traverse(node2) {
    const fontFamily = node2.style.fontFamily || getComputedStyle(node2).fontFamily;
    fontFamily.split(",").forEach((font) => {
      fonts.add(normalizeFontFamily(font));
    });
    Array.from(node2.children).forEach((child) => {
      if (child instanceof HTMLElement) {
        traverse(child);
      }
    });
  }
  traverse(node);
  return fonts;
}
async function getWebFontCSS(node, options) {
  const rules = await parseWebFontRules(node, options);
  const usedFonts = getUsedFonts(node);
  const cssTexts = await Promise.all(rules.filter((rule) => usedFonts.has(normalizeFontFamily(rule.style.fontFamily))).map((rule) => {
    const baseUrl = rule.parentStyleSheet ? rule.parentStyleSheet.href : null;
    return embedResources(rule.cssText, baseUrl, options);
  }));
  return cssTexts.join("\n");
}
async function embedWebFonts(clonedNode, options) {
  const cssText = options.fontEmbedCSS != null ? options.fontEmbedCSS : options.skipFonts ? null : await getWebFontCSS(clonedNode, options);
  if (cssText) {
    const styleNode = document.createElement("style");
    const sytleContent = document.createTextNode(cssText);
    styleNode.appendChild(sytleContent);
    if (clonedNode.firstChild) {
      clonedNode.insertBefore(styleNode, clonedNode.firstChild);
    } else {
      clonedNode.appendChild(styleNode);
    }
  }
}

// node_modules/html-to-image/es/index.js
async function toSvg(node, options = {}) {
  const { width, height } = getImageSize(node, options);
  const clonedNode = await cloneNode(node, options, true);
  await embedWebFonts(clonedNode, options);
  await embedImages(clonedNode, options);
  applyStyle(clonedNode, options);
  const datauri = await nodeToDataURL(clonedNode, width, height);
  return datauri;
}
async function toCanvas(node, options = {}) {
  const { width, height } = getImageSize(node, options);
  const svg = await toSvg(node, options);
  const img = await createImage(svg);
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  const ratio = options.pixelRatio || getPixelRatio();
  const canvasWidth = options.canvasWidth || width;
  const canvasHeight = options.canvasHeight || height;
  canvas.width = canvasWidth * ratio;
  canvas.height = canvasHeight * ratio;
  if (!options.skipAutoScale) {
    checkCanvasDimensions(canvas);
  }
  canvas.style.width = `${canvasWidth}`;
  canvas.style.height = `${canvasHeight}`;
  if (options.backgroundColor) {
    context.fillStyle = options.backgroundColor;
    context.fillRect(0, 0, canvas.width, canvas.height);
  }
  context.drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas;
}
async function toBlob(node, options = {}) {
  const canvas = await toCanvas(node, options);
  const blob = await canvasToBlob(canvas);
  return blob;
}

// src/utils/export-image.ts
var DEFAULT_WIDTH = 420;
var DEFAULT_SCALE = 2;
async function exportHtmlToImageBlob(options) {
  const width = options.width || DEFAULT_WIDTH;
  const scale = options.scale || DEFAULT_SCALE;
  const format = options.format || "png";
  const quality = options.quality || 0.95;
  const iframe = document.createElement("iframe");
  iframe.style.position = "fixed";
  iframe.style.left = "-9999px";
  iframe.style.top = "0";
  iframe.style.width = `${width}px`;
  iframe.style.height = "0";
  iframe.style.border = "none";
  document.body.appendChild(iframe);
  try {
    const doc = iframe.contentDocument;
    doc.open();
    doc.write(options.html);
    doc.close();
    await sleep(500);
    const body = doc.body;
    const blob = await toBlob(body, {
      pixelRatio: scale,
      backgroundColor: "#ffffff",
      quality
    });
    if (!blob) {
      throw new Error("toBlob returned null");
    }
    if (format === "jpeg") {
      const img = await createImageFromBlob(blob);
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);
      return await new Promise((resolve, reject) => {
        canvas.toBlob(
          (b) => b ? resolve(b) : reject(new Error("JPEG encoding failed")),
          "image/jpeg",
          quality
        );
      });
    }
    return blob;
  } finally {
    document.body.removeChild(iframe);
  }
}
async function copyImageToClipboard(blob) {
  try {
    const item = new ClipboardItem({ "image/png": blob });
    await navigator.clipboard.write([item]);
    return true;
  } catch (err) {
    console.error("Copy image to clipboard failed:", err);
    return false;
  }
}
function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 2e3);
}
function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}
function createImageFromBlob(blob) {
  const url = URL.createObjectURL(blob);
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Failed to load image from blob"));
    };
    img.src = url;
  });
}

// src/preview-modal.ts
var PLATFORM_NAMES = {
  "wechat-mp": "\u{1F4AC} \u5FAE\u4FE1\u516C\u4F17\u53F7",
  "zhihu": "\u{1F4DD} \u77E5\u4E4E",
  "xiaohongshu": "\u{1F4D5} \u5C0F\u7EA2\u4E66"
};
var PreviewModal = class extends import_obsidian2.Modal {
  constructor(app, plugin, content, title) {
    super(app);
    this.plugin = plugin;
    this.content = content;
    this.title = title;
    this.currentPlatform = "wechat-mp";
    this.currentTheme = plugin.settings.platforms["wechat-mp"].theme || "classic-green";
  }
  onOpen() {
    this.render();
  }
  render() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.addClass("content-distributor-modal");
    contentEl.style.width = "90%";
    contentEl.style.maxWidth = "720px";
    contentEl.createEl("h2", {
      text: "\u{1F4E4} \u5206\u53D1\u5230\uFF1A",
      attr: { style: "margin: 0 0 12px;" }
    });
    const platformKeys = ["wechat-mp", "zhihu", "xiaohongshu"];
    const tabContainer = contentEl.createDiv({
      attr: { style: "display: flex; gap: 8px; margin-bottom: 16px; flex-wrap: wrap;" }
    });
    for (const p of platformKeys) {
      const isActive = p === this.currentPlatform;
      const btn = tabContainer.createEl("button", {
        text: PLATFORM_NAMES[p],
        attr: {
          style: `padding: 8px 20px; border: 2px solid ${isActive ? "#07c160" : "#ddd"}; border-radius: 20px; background: ${isActive ? "#07c160" : "transparent"}; color: ${isActive ? "#fff" : "#333"}; cursor: pointer; font-size: 14px; font-weight: ${isActive ? "600" : "400"};`
        }
      });
      btn.addEventListener("click", () => {
        this.currentPlatform = p;
        this.currentTheme = this.plugin.settings.platforms[p].theme || "classic-green";
        this.render();
      });
    }
    const themes = getThemesForPlatform(this.currentPlatform);
    if (themes.length > 1) {
      const themeBar = contentEl.createDiv({
        attr: { style: "display: flex; gap: 6px; margin-bottom: 16px; flex-wrap: wrap; align-items: center;" }
      });
      themeBar.createSpan({
        text: "\u{1F3A8} \u4E3B\u9898\uFF1A",
        attr: { style: "font-size: 13px; color: var(--text-muted); margin-right: 4px;" }
      });
      for (const t of themes) {
        const isActive = t.id === this.currentTheme;
        const btn = themeBar.createEl("button", {
          text: t.name,
          attr: {
            style: `padding: 4px 14px; border: 1px solid ${isActive ? "#07c160" : "#e0e0e0"}; border-radius: 14px; background: ${isActive ? "#e8f8ef" : "transparent"}; color: ${isActive ? "#07c160" : "#666"}; cursor: pointer; font-size: 12px; font-weight: ${isActive ? "600" : "400"};`,
            title: t.description
          }
        });
        btn.addEventListener("click", () => {
          this.currentTheme = t.id;
          this.render();
        });
      }
    }
    const config = this.plugin.settings.platforms[this.currentPlatform];
    if (!config.username) {
      contentEl.createEl("p", {
        text: "\u26A0\uFE0F \u63D0\u793A\uFF1A\u8BE5\u5E73\u53F0\u5C1A\u672A\u8BBE\u7F6E\u7528\u6237\u540D\uFF0C\u8BF7\u5728\u8BBE\u7F6E\u4E2D\u586B\u5199",
        attr: { style: "font-size: 13px; color: #e67e22; margin-bottom: 8px;" }
      });
    }
    const overriddenConfig = { ...config, theme: this.currentTheme };
    const result = renderForPlatform({
      content: this.content,
      title: this.title,
      platform: this.currentPlatform,
      config: overriddenConfig
    });
    const previewContainer = contentEl.createDiv({
      attr: { style: "border: 1px solid #e0e0e0; border-radius: 8px; overflow: hidden; margin-bottom: 16px; background: #fff;" }
    });
    const iframe = previewContainer.createEl("iframe", {
      attr: { style: "width: 100%; border: none; min-height: 200px; max-height: 600px; overflow-y: auto;" }
    });
    iframe.srcdoc = result.html;
    const fitHeight = () => {
      var _a;
      try {
        const body = (_a = iframe.contentDocument) == null ? void 0 : _a.body;
        if (body) {
          const h = body.scrollHeight;
          iframe.style.height = h > 600 ? "600px" : `${h}px`;
        }
      } catch (e) {
        iframe.style.height = "400px";
      }
    };
    iframe.addEventListener("load", fitHeight);
    setTimeout(fitHeight, 150);
    const actionContainer = contentEl.createDiv({
      attr: { style: "display: flex; gap: 10px; justify-content: flex-end; flex-wrap: wrap;" }
    });
    const copyHtmlBtn = actionContainer.createEl("button", {
      text: "\u{1F4CB} \u590D\u5236\u5BCC\u6587\u672C",
      attr: { style: "padding: 10px 20px; background: #07c160; color: #fff; border: none; border-radius: 6px; cursor: pointer; font-size: 14px; font-weight: 600;" }
    });
    copyHtmlBtn.addEventListener("click", async () => {
      const bodyPlainText = result.plainText;
      const success = await copyRichText(result.bodyHtml, bodyPlainText);
      if (success) {
        new import_obsidian2.Notice("\u2705 \u5BCC\u6587\u672C\u5DF2\u590D\u5236\uFF0C\u53EF\u76F4\u63A5\u7C98\u8D34\u5230\u7F16\u8F91\u5668");
      } else {
        new import_obsidian2.Notice("\u26A0\uFE0F \u590D\u5236\u5931\u8D25\uFF0C\u5DF2\u964D\u7EA7\u590D\u5236\u7EAF\u6587\u672C");
      }
    });
    const exportPngBtn = actionContainer.createEl("button", {
      text: "\u{1F5BC}\uFE0F \u5BFC\u51FA PNG",
      attr: { style: "padding: 10px 20px; background: #8b5cf6; color: #fff; border: none; border-radius: 6px; cursor: pointer; font-size: 14px; font-weight: 600;" }
    });
    exportPngBtn.addEventListener("click", async () => {
      exportPngBtn.textContent = "\u23F3 \u751F\u6210\u4E2D...";
      exportPngBtn.disabled = true;
      try {
        const blob = await exportHtmlToImageBlob({
          html: result.html,
          format: "png",
          scale: 2
        });
        const filename = (this.title || "export").replace(/[\\/:*?\"<>|]/g, "_") + ".png";
        downloadBlob(blob, filename);
        new import_obsidian2.Notice("\u2705 PNG \u5DF2\u5BFC\u51FA");
      } catch (err) {
        new import_obsidian2.Notice("\u274C \u5BFC\u51FA\u5931\u8D25\uFF0C\u8BF7\u67E5\u770B\u63A7\u5236\u53F0");
        console.error("Export PNG error:", err);
      } finally {
        exportPngBtn.textContent = "\u{1F5BC}\uFE0F \u5BFC\u51FA PNG";
        exportPngBtn.disabled = false;
      }
    });
    const copyPngBtn = actionContainer.createEl("button", {
      text: "\u{1F5BC}\uFE0F \u590D\u5236 PNG",
      attr: { style: "padding: 10px 20px; background: #8b5cf6; color: #fff; border: none; border-radius: 6px; cursor: pointer; font-size: 14px; font-weight: 600;" }
    });
    copyPngBtn.addEventListener("click", async () => {
      copyPngBtn.textContent = "\u23F3 \u751F\u6210\u4E2D...";
      copyPngBtn.disabled = true;
      try {
        const blob = await exportHtmlToImageBlob({
          html: result.html,
          format: "png",
          scale: 2
        });
        const ok = await copyImageToClipboard(blob);
        if (ok) {
          new import_obsidian2.Notice("\u2705 PNG \u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F\uFF0C\u53EF\u76F4\u63A5\u7C98\u8D34");
        } else {
          new import_obsidian2.Notice("\u26A0\uFE0F \u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u6743\u9650");
        }
      } catch (err) {
        new import_obsidian2.Notice("\u274C \u751F\u6210\u5931\u8D25\uFF0C\u8BF7\u67E5\u770B\u63A7\u5236\u53F0");
        console.error("Copy PNG error:", err);
      } finally {
        copyPngBtn.textContent = "\u{1F5BC}\uFE0F \u590D\u5236 PNG";
        copyPngBtn.disabled = false;
      }
    });
    const closeBtn = actionContainer.createEl("button", {
      text: "\u5173\u95ED",
      attr: { style: "padding: 10px 20px; background: transparent; color: #666; border: 1px solid #ddd; border-radius: 6px; cursor: pointer; font-size: 14px;" }
    });
    closeBtn.addEventListener("click", () => this.close());
  }
  onClose() {
    const { contentEl } = this;
    contentEl.empty();
  }
};
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch (e) {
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
async function copyRichText(html, plainText) {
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
    sel == null ? void 0 : sel.removeAllRanges();
    sel == null ? void 0 : sel.addRange(range);
    const listener = (e) => {
      var _a, _b;
      (_a = e.clipboardData) == null ? void 0 : _a.setData("text/html", html);
      (_b = e.clipboardData) == null ? void 0 : _b.setData("text/plain", plainText);
      e.preventDefault();
    };
    document.addEventListener("copy", listener);
    const success = document.execCommand("copy");
    document.removeEventListener("copy", listener);
    sel == null ? void 0 : sel.removeAllRanges();
    document.body.removeChild(hidden);
    return success;
  } catch (e) {
    await copyToClipboard(html);
    return false;
  }
}

// src/main.ts
var ContentDistributorPlugin = class extends import_obsidian3.Plugin {
  constructor(app, manifest) {
    super(app, manifest);
    this.settings = DEFAULT_SETTINGS;
  }
  async onload() {
    await this.loadSettings();
    this.addRibbonIcon("share-2", "\u{1F4E4} \u5185\u5BB9\u5206\u53D1", () => {
      this.openDistributor();
    });
    this.addCommand({
      id: "distribute-content",
      name: "\u5206\u53D1\u5F53\u524D\u7B14\u8BB0",
      editorCallback: (editor) => {
        this.openDistributorWithEditor(editor);
      }
    });
    this.addCommand({
      id: "distribute-to-wechat-mp",
      name: "\u5206\u53D1\u5230\u5FAE\u4FE1\u516C\u4F17\u53F7",
      editorCallback: (editor) => {
        this.openDistributorWithEditor(editor, "wechat-mp");
      }
    });
    this.addCommand({
      id: "distribute-to-zhihu",
      name: "\u5206\u53D1\u5230\u77E5\u4E4E",
      editorCallback: (editor) => {
        this.openDistributorWithEditor(editor, "zhihu");
      }
    });
    this.addCommand({
      id: "distribute-to-xiaohongshu",
      name: "\u5206\u53D1\u5230\u5C0F\u7EA2\u4E66",
      editorCallback: (editor) => {
        this.openDistributorWithEditor(editor, "xiaohongshu");
      }
    });
    this.addSettingTab(new DistributorSettingTab(this.app, this));
  }
  onunload() {
  }
  async loadSettings() {
    const saved = await this.loadData();
    const merged = JSON.parse(JSON.stringify(DEFAULT_SETTINGS));
    if (saved && saved.platforms) {
      for (const key of Object.keys(merged.platforms)) {
        if (saved.platforms[key]) {
          Object.assign(merged.platforms[key], saved.platforms[key]);
        }
      }
    }
    this.settings = merged;
  }
  async saveSettings() {
    await this.saveData(this.settings);
  }
  openDistributor() {
    const view = this.app.workspace.getActiveViewOfType(import_obsidian3.MarkdownView);
    if (!view) {
      new import_obsidian3.Notice("\u26A0\uFE0F \u8BF7\u5148\u6253\u5F00\u4E00\u7BC7\u7B14\u8BB0");
      return;
    }
    this.openDistributorWithEditor(view.editor);
  }
  openDistributorWithEditor(editor, presetPlatform) {
    var _a;
    const content = editor.getValue();
    if (!content.trim()) {
      new import_obsidian3.Notice("\u26A0\uFE0F \u5F53\u524D\u7B14\u8BB0\u5185\u5BB9\u4E3A\u7A7A");
      return;
    }
    const titleMatch = content.match(/^# (.+)/m);
    const title = titleMatch ? titleMatch[1].trim() : ((_a = this.app.workspace.getActiveFile()) == null ? void 0 : _a.basename) || "\u672A\u547D\u540D\u7B14\u8BB0";
    const modal = new PreviewModal(this.app, this, content, title);
    if (presetPlatform) {
      modal.currentPlatform = presetPlatform;
      modal.currentTheme = this.settings.platforms[presetPlatform].theme || "classic-green";
    }
    modal.open();
  }
};
