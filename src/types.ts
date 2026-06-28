export type Platform = "wechat-mp" | "zhihu" | "xiaohongshu";
export type ThemeId = string;

export interface ThemeDefinition {
  id: ThemeId;
  name: string;
  description: string;
}

export interface PlatformConfig {
  username: string;
  avatarPath: string;
  accountId: string;
  authorName: string;
  accountName: string;
  tags: string;
  columnName: string;
  theme: ThemeId;
  /** 公众号二维码 base64 */
  qrCodeDataUrl: string;
  /** 公众号名称 */
  wechatName: string;
  /** 公众号简介 */
  wechatIntro: string;
}

export interface DistributorSettings {
  platforms: Record<Platform, PlatformConfig>;
}

export const DEFAULT_SETTINGS: DistributorSettings = {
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
      wechatIntro: "",
    },
    "zhihu": {
      username: "",
      avatarPath: "",
      accountId: "",
      authorName: "",
      accountName: "",
      tags: "",
      columnName: "",
      theme: "default",
    },
    "xiaohongshu": {
      username: "",
      avatarPath: "",
      accountId: "",
      authorName: "",
      accountName: "",
      tags: "",
      columnName: "",
      theme: "default",
    },
  },
};
