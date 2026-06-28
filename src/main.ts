import {
  App,
  Plugin,
  PluginManifest,
  MarkdownView,
  Editor,
  Notice,
} from "obsidian";
import { DistributorSettings, DEFAULT_SETTINGS, Platform } from "./types";
import { DistributorSettingTab } from "./settings";
import { PreviewModal } from "./preview-modal";

export default class ContentDistributorPlugin extends Plugin {
  settings: DistributorSettings;

  constructor(app: App, manifest: PluginManifest) {
    super(app, manifest);
    this.settings = DEFAULT_SETTINGS;
  }

  async onload(): Promise<void> {
    await this.loadSettings();

    this.addRibbonIcon("share-2", "📤 内容分发", () => {
      this.openDistributor();
    });

    this.addCommand({
      id: "distribute-content",
      name: "分发当前笔记",
      editorCallback: (editor: Editor) => {
        this.openDistributorWithEditor(editor);
      },
    });

    this.addCommand({
      id: "distribute-to-wechat-mp",
      name: "分发到微信公众号",
      editorCallback: (editor: Editor) => {
        this.openDistributorWithEditor(editor, "wechat-mp");
      },
    });

    this.addCommand({
      id: "distribute-to-zhihu",
      name: "分发到知乎",
      editorCallback: (editor: Editor) => {
        this.openDistributorWithEditor(editor, "zhihu");
      },
    });

    this.addCommand({
      id: "distribute-to-xiaohongshu",
      name: "分发到小红书",
      editorCallback: (editor: Editor) => {
        this.openDistributorWithEditor(editor, "xiaohongshu");
      },
    });

    this.addSettingTab(new DistributorSettingTab(this.app, this));
  }

  onunload(): void {
    // Cleanup
  }

  async loadSettings(): Promise<void> {
    const saved = await this.loadData();
    // Deep merge each platform to pick up new fields (e.g. "theme")
    // while preserving user's existing values for old fields
    const merged: DistributorSettings = JSON.parse(JSON.stringify(DEFAULT_SETTINGS));
    if (saved && saved.platforms) {
      for (const key of Object.keys(merged.platforms) as Platform[]) {
        if (saved.platforms[key]) {
          Object.assign(merged.platforms[key], saved.platforms[key]);
        }
      }
    }
    this.settings = merged;
  }

  async saveSettings(): Promise<void> {
    await this.saveData(this.settings);
  }

  private openDistributor(): void {
    const view = this.app.workspace.getActiveViewOfType(MarkdownView);
    if (!view) {
      new Notice("⚠️ 请先打开一篇笔记");
      return;
    }
    this.openDistributorWithEditor(view.editor);
  }

  private openDistributorWithEditor(
    editor: Editor,
    presetPlatform?: "wechat-mp" | "zhihu" | "xiaohongshu"
  ): void {
    const content = editor.getValue();
    if (!content.trim()) {
      new Notice("⚠️ 当前笔记内容为空");
      return;
    }

    const titleMatch = content.match(/^# (.+)/m);
    const title = titleMatch
      ? titleMatch[1].trim()
      : this.app.workspace.getActiveFile()?.basename || "未命名笔记";

    const modal = new PreviewModal(this.app, this, content, title);
    if (presetPlatform) {
      modal.currentPlatform = presetPlatform;
      modal.currentTheme =
        this.settings.platforms[presetPlatform].theme || "classic-green";
    }
    modal.open();
  }
}
