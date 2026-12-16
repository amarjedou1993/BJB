/**
 * How a client story looks: the poster colours and the icons for its headline figure.
 * Shared by the home page (site-patch.ts) and the studio, which gets them with its data so the
 * board's colour mapping does not touch them.
 */

/** [name, poster background, accent] */
export const STORY_SWATCHES: Array<[string, string, string]> = [
  ["Navy", "linear-gradient(160deg,#5B58B0 0%,#29275F 58%,#13122D 100%)", "#29275F"],
  ["Sky", "linear-gradient(160deg,#5AA6D6 0%,#0E5A8A 60%,#08304A 100%)", "#0E5A8A"],
  ["Violet", "linear-gradient(160deg,#B48BE3 0%,#6B3FA0 60%,#3A1F5C 100%)", "#6B3FA0"],
  ["Red", "linear-gradient(160deg,#F47A7F 0%,#B01D22 60%,#600B0F 100%)", "#B01D22"],
  ["Saffron", "linear-gradient(160deg,#F2C45A 0%,#C27A00 60%,#6B4200 100%)", "#C27A00"],
  ["Teal", "linear-gradient(160deg,#3FC99A 0%,#11795A 60%,#073823 100%)", "#11795A"],
];

/** [key, name, icon path in a 24px box] */
export const STORY_ICONS: Array<[string, string, string]> = [
  ["target", "Target", "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"],
  ["cal", "Calendar", "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"],
  ["users", "People", "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"],
  ["zap", "Speed", "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"],
  ["chart", "Chart", "M3 3v16a2 2 0 0 0 2 2h16M18 17V9M13 17V5M8 17v-3"],
  ["trend", "Growth", "M22 7l-8.5 8.5-5-5L2 17M16 7h6v6"],
  ["clock", "Time", "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2"],
  ["star", "Rating", "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"],
];
export const STORY_ICON_KEYS = STORY_ICONS.map((i) => i[0]) as [string, ...string[]];

/** Most stories the home page shows at once (one row of tabs, or two rows of three). */
export const MAX_STORIES = 6;

/** Video files a story can have, up to this size. */
export const STORY_VIDEO_TYPES = ["video/mp4", "video/webm"];
export const STORY_VIDEO_MAX = 50 * 1024 * 1024;
