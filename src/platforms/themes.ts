import { ThemeDefinition, ThemeId } from "../types";

/**
 * Theme definitions — available themes for each platform.
 */
export const WECHAT_THEMES: ThemeDefinition[] = [
  {
    id: "classic-green",
    name: "经典绿色",
    description: "微信官方风格，绿色主色调，简洁干净",
  },
  {
    id: "elegant-gray",
    name: "高级灰",
    description: "灰色调，沉稳大气，适合深度长文",
  },
  {
    id: "warm-rust",
    name: "暖阳红棕",
    description: "红棕色系，温暖质感，适合人文/故事类",
  },
  {
    id: "tech-blue",
    name: "科技蓝",
    description: "蓝色系，科技感，适合数码/效率/技术文章",
  },
  {
    id: "minimal-black",
    name: "极简黑",
    description: "黑白色调，极简排版，适合设计/随笔",
  },
  {
    id: "poetry-purple",
    name: "诗意紫",
    description: "紫色系，文艺优雅，适合文学/情感/诗歌",
  },
  {
    id: "passion-red",
    name: "热情红",
    description: "红色系，热烈醒目，适合活动/促销/重要通知",
  },
  {
    id: "claude",
    name: "Claude 风格",
    description: "暖白底色，柔和棕灰，圆润字体，温暖友好",
  },
];

export const ZHIHU_THEMES: ThemeDefinition[] = [
  { id: "default", name: "知乎默认", description: "知乎标准蓝色风格" },
];

export const XHS_THEMES: ThemeDefinition[] = [
  { id: "default", name: "小红书默认", description: "小红书标准红色风格" },
];

export function getThemesForPlatform(platform: "wechat-mp" | "zhihu" | "xiaohongshu"): ThemeDefinition[] {
  switch (platform) {
    case "wechat-mp": return WECHAT_THEMES;
    case "zhihu": return ZHIHU_THEMES;
    case "xiaohongshu": return XHS_THEMES;
  }
}

export interface WeChatThemeStyles {
  pageBg: string;
  cardBg: string;
  accent: string;
  accentLight: string;
  headingColor: string;
  bodyColor: string;
  mutedColor: string;
  borderColor: string;
  codeBg: string;
  codeColor: string;
  quoteBorder: string;
  quoteBg: string;
  quoteColor: string;
  /** Optional font family override */
  fontFamily?: string;
  /** Optional body font size override (e.g. "16px") */
  bodyFontSize?: string;
  /** Optional line height override */
  lineHeight?: string;
}

export const WECHAT_THEME_STYLES: Record<string, WeChatThemeStyles> = {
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
    quoteColor: "#666666",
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
    quoteColor: "#777777",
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
    quoteColor: "#7a5a4a",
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
    quoteColor: "#4a6a8a",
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
    quoteColor: "#666666",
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
    quoteColor: "#6b5b8a",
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
    quoteColor: "#8b3a3a",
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
    lineHeight: "1.75",
  },
};
