import { App, PluginSettingTab, Setting } from "obsidian";
import ContentDistributorPlugin from "./main";
import { Platform } from "./types";
import { getThemesForPlatform } from "./platforms/themes";

const PLATFORM_LABELS: Record<Platform, string> = {
  "wechat-mp": "💬 微信公众号",
  "zhihu": "📝 知乎",
  "xiaohongshu": "📕 小红书",
};

export class DistributorSettingTab extends PluginSettingTab {
  plugin: ContentDistributorPlugin;

  constructor(app: App, plugin: ContentDistributorPlugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display(): void {
    const { containerEl } = this;
    containerEl.empty();

    containerEl.createEl("h2", { text: "📤 内容分发 - 设置" });
    containerEl.createEl("p", {
      text: "配置各平台的信息，用于生成带有头像和昵称的预览样式。",
      attr: { style: "color: var(--text-muted); margin-bottom: 24px;" },
    });

    for (const platform of Object.keys(this.plugin.settings.platforms) as Platform[]) {
      this.renderPlatformSection(containerEl, platform);
    }
  }

  private renderPlatformSection(container: HTMLElement, platform: Platform): void {
    const config = this.plugin.settings.platforms[platform];
    const label = PLATFORM_LABELS[platform];

    container.createEl("h3", {
      text: label,
      attr: { style: "margin-top: 28px; margin-bottom: 12px;" },
    });

    // Theme selector
    const themes = getThemesForPlatform(platform);
    if (themes.length > 1) {
      new Setting(container)
        .setName("主题模板")
        .setDesc("选择该平台使用的排版主题")
        .addDropdown((dd) => {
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
          attr: { style: "font-size: 13px; color: var(--text-muted); margin: -8px 0 12px 12px;" },
        });
      }
    }

    // Avatar upload
    new Setting(container)
      .setName("头像")
      .setDesc("选择一张图片作为平台头像（支持 PNG/JPG）")
      .addButton((btn) =>
        btn.setButtonText(config.avatarPath ? "更换头像" : "选择头像")
          .onClick(async () => {
            // Open file picker for images
            const input = document.createElement("input");
            input.type = "file";
            input.accept = "image/png,image/jpeg,image/jpg,image/gif,image/webp";
            input.onchange = async () => {
              const file = input.files?.[0];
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

    // Show current avatar preview
    if (config.avatarPath) {
      const avatarPreview = container.createDiv({
        attr: { style: "margin: -4px 0 12px 12px;" },
      });
      avatarPreview.createEl("img", {
        attr: {
          src: config.avatarPath,
          style: "width: 48px; height: 48px; border-radius: 50%; object-fit: cover; border: 2px solid #ddd;",
        },
      });
      avatarPreview.createEl("button", {
        text: "移除头像",
        attr: { style: "margin-left: 8px; font-size: 12px; cursor: pointer;" },
      }).addEventListener("click", async () => {
        config.avatarPath = "";
        await this.plugin.saveSettings();
        this.display();
      });
    }

    // Username / Nickname
    new Setting(container)
      .setName("用户名 / 昵称")
      .setDesc("发布时显示的作者名称")
      .addText((text) =>
        text
          .setPlaceholder("输入昵称")
          .setValue(config.username)
          .onChange(async (value) => {
            config.username = value;
            await this.plugin.saveSettings();
          })
      );

    // Account ID
    new Setting(container)
      .setName("账号 ID")
      .setDesc("平台账号的唯一标识（如公众号ID、知乎ID）")
      .addText((text) =>
        text
          .setPlaceholder("输入账号 ID")
          .setValue(config.accountId)
          .onChange(async (value) => {
            config.accountId = value;
            await this.plugin.saveSettings();
          })
      );

    // Platform-specific fields
    if (platform === "wechat-mp") {
      // QR code upload
      new Setting(container)
        .setName("公众号二维码")
        .setDesc("上传公众号二维码图片，显示在文章底部")
        .addButton((btn) =>
          btn.setButtonText(config.qrCodeDataUrl ? "更换二维码" : "上传二维码")
            .onClick(async () => {
              const input = document.createElement("input");
              input.type = "file";
              input.accept = "image/png,image/jpeg,image/jpg,image/gif,image/webp";
              input.onchange = async () => {
                const file = input.files?.[0];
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
          attr: { style: "margin: -4px 0 12px 12px;" },
        });
        qrPreview.createEl("img", {
          attr: {
            src: config.qrCodeDataUrl,
            style: "width: 64px; height: 64px; object-fit: contain; border: 1px solid #ddd; border-radius: 4px;",
          },
        });
        qrPreview.createEl("button", {
          text: "移除二维码",
          attr: { style: "margin-left: 8px; font-size: 12px; cursor: pointer;" },
        }).addEventListener("click", async () => {
          config.qrCodeDataUrl = "";
          await this.plugin.saveSettings();
          this.display();
        });
      }

      // 公众号名称
      new Setting(container)
        .setName("公众号名称")
        .setDesc("显示在二维码旁边的公众号名称")
        .addText((text) =>
          text
            .setPlaceholder("输入公众号名称")
            .setValue(config.wechatName)
            .onChange(async (value) => {
              config.wechatName = value;
              await this.plugin.saveSettings();
            })
        );

      // 公众号简介
      new Setting(container)
        .setName("公众号简介")
        .setDesc("一句话介绍公众号，显示在名称下方")
        .addText((text) =>
          text
            .setPlaceholder("例如：分享投资心得与市场观察")
            .setValue(config.wechatIntro)
            .onChange(async (value) => {
              config.wechatIntro = value;
              await this.plugin.saveSettings();
            })
        );
    }

    if (platform === "zhihu") {
      new Setting(container)
        .setName("专栏名称（可选）")
        .setDesc("发布的知乎专栏名")
        .addText((text) =>
          text
            .setPlaceholder("输入专栏名称")
            .setValue(config.columnName)
            .onChange(async (value) => {
              config.columnName = value;
              await this.plugin.saveSettings();
            })
        );
    }

    if (platform === "xiaohongshu") {
      new Setting(container)
        .setName("标签（Tag）")
        .setDesc("用逗号分隔，发布时会显示在笔记底部")
        .addText((text) =>
          text
            .setPlaceholder("例如： Obsidian, 效率工具, 笔记")
            .setValue(config.tags)
            .onChange(async (value) => {
              config.tags = value;
              await this.plugin.saveSettings();
            })
        );
    }
  }
}
