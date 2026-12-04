/* Static SVG icons of the live agent chats (verbatim from the original PAI / PAU registries). */

/** Chat icons (PAI). */
export const PAI = {
  warn: "<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10.3 3.9 2.4 17.6A2 2 0 0 0 4.1 20.6h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z\"/><path d=\"M12 9.5v4M12 17h.01\"/></svg>",
  search: "<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\"><circle cx=\"11\" cy=\"11\" r=\"6.5\"/><path d=\"m20 20-4.2-4.2\"/></svg>",
  flag: "<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"currentColor\"><path d=\"M5 21V4.5c0-.4.3-.7.6-.8C9 2.6 11 5.8 14.6 5c1.5-.3 2.8-.9 3.6-1.3.4-.2.8.1.8.5v9.4c0 .3-.2.6-.5.7-1 .5-2.4 1.1-3.9 1.4C11 16.4 9 13.3 6.6 14.1V21H5Z\"/></svg>",
  star: "<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"currentColor\"><path d=\"M12 2.6l2.4 6.6 6.6 2.4-6.6 2.4L12 20.6l-2.4-6.6L3 11.6l6.6-2.4z\"/></svg>",
  rec: "<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"currentColor\"><path d=\"M6 2.5h12c.6 0 1 .4 1 1v17.2c0 .4-.5.7-.8.4l-1.7-1.3-1.7 1.3c-.2.2-.5.2-.7 0L12 19.8l-2.1 1.3c-.2.2-.5.2-.7 0l-1.7-1.3-1.7 1.3c-.3.3-.8 0-.8-.4V3.5c0-.6.4-1 1-1Zm2.5 5.5h7v-1.6h-7V8Zm0 4h7v-1.6h-7V12Zm0 4h4.5v-1.6H8.5V16Z\"/></svg>",
  doc: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" fill=\"currentColor\"><path d=\"M7 2.5h6.6c.5 0 1 .2 1.4.6l4 4c.4.4.6.9.6 1.4V19.5a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2Zm1.8 10.2v1.6h6.4v-1.6H8.8Zm0 3.4v1.6h4.4v-1.6H8.8Z\"/></svg>",
  chart: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" fill=\"currentColor\"><path d=\"M4 20.5V10.8c0-.5.4-.8.8-.8h2.4c.4 0 .8.3.8.8v9.7H4Zm6 0V4.3c0-.4.4-.8.8-.8h2.4c.4 0 .8.4.8.8v16.2h-4Zm6 0v-6.7c0-.4.4-.8.8-.8h2.4c.4 0 .8.4.8.8v6.7h-4Z\"/></svg>",
  cal: "<svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><rect x=\"3.5\" y=\"5\" width=\"17\" height=\"15.5\" rx=\"3.5\"/><path d=\"M8 3v4M16 3v4M3.5 10h17\"/></svg>",
  send: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" fill=\"currentColor\"><path d=\"M3.4 11.1 19.6 3.6c.8-.4 1.6.4 1.2 1.2l-7.5 16.2c-.4.8-1.5.7-1.8-.1L9.9 14l-6.9-1.6c-.8-.3-.9-1.4-.1-1.8Z\"/></svg>",
  check: "<svg viewBox=\"0 0 24 24\" width=\"15\" height=\"15\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m5 12.5 4.5 4.5L19 7.5\"/></svg>",
  pin: "<svg viewBox=\"0 0 24 24\" width=\"14\" height=\"14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z\"/><circle cx=\"12\" cy=\"10\" r=\"2.3\"/></svg>",
  clock: "<svg viewBox=\"0 0 24 24\" width=\"14\" height=\"14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\"><circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 7.5V12l3 2\"/></svg>",
  bell: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" fill=\"currentColor\"><path d=\"M12 2.8c-3.6 0-6.2 2.8-6.2 6.3v3.6L4.3 15.6c-.4.7.1 1.6.9 1.6h13.6c.8 0 1.3-.9.9-1.6l-1.5-2.9V9.1c0-3.5-2.6-6.3-6.2-6.3Zm-2.6 15.9a2.7 2.7 0 0 0 5.2 0H9.4Z\"/></svg>",
  late: "<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"currentColor\"><path fill-rule=\"evenodd\" d=\"M12 2.5a9.5 9.5 0 1 1 0 19 9.5 9.5 0 0 1 0-19Zm.9 4.6a.9.9 0 0 0-1.8 0V12c0 .24.1.47.26.64l3 3a.9.9 0 0 0 1.28-1.28L12.9 11.6V7.1Z\"/></svg>",
  car: "<svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"currentColor\"><path d=\"M6.6 5.3c.3-.8 1-1.3 1.9-1.3h7c.9 0 1.6.5 1.9 1.3L19 9.6l1.3.6c.4.2.7.6.7 1.1V17c0 .6-.4 1-1 1h-1.2a2.3 2.3 0 0 1-4.4 0H9.6a2.3 2.3 0 0 1-4.4 0H4c-.6 0-1-.4-1-1v-5.7c0-.5.3-.9.7-1.1L5 9.6l1.6-4.3ZM7 9.5h10l-1.2-3.3c0-.1-.2-.2-.3-.2h-7c-.1 0-.3.1-.3.2L7 9.5Zm-.2 5.3a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4Zm10.4 0a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4Z\"/></svg>",
} as const;

/** Phone UI icons (PAU). */
export const PAU = {
  menu: "<svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"#0E1420\" stroke-width=\"2.2\" stroke-linecap=\"round\"><path d=\"M5 8h14M5 15.5h9\"/></svg>",
  edit: "<svg viewBox=\"0 0 24 24\" width=\"21\" height=\"21\" fill=\"none\" stroke=\"#0E1420\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 4.5H7a2.5 2.5 0 0 0-2.5 2.5v10A2.5 2.5 0 0 0 7 19.5h10a2.5 2.5 0 0 0 2.5-2.5v-5\"/><path d=\"M17.6 3.9a1.9 1.9 0 0 1 2.7 2.7L12.5 14.4l-3.4.7.7-3.4 7.8-7.8Z\"/></svg>",
  plus: "<svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"#0E1420\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M12 5v14M5 12h14\"/></svg>",
  mic: "<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"#0E1420\" stroke-width=\"2\" stroke-linecap=\"round\"><rect x=\"9\" y=\"3.5\" width=\"6\" height=\"11\" rx=\"3\"/><path d=\"M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v2.5\"/></svg>",
  up: "<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 19V5M6 11l6-6 6 6\"/></svg>",
  bars: "<svg width=\"18\" height=\"12\" viewBox=\"0 0 18 12\" fill=\"#0E1420\"><rect x=\"0\" y=\"8\" width=\"3\" height=\"4\" rx=\"1\"/><rect x=\"5\" y=\"5.5\" width=\"3\" height=\"6.5\" rx=\"1\"/><rect x=\"10\" y=\"3\" width=\"3\" height=\"9\" rx=\"1\"/><rect x=\"15\" y=\"0\" width=\"3\" height=\"12\" rx=\"1\"/></svg>",
  wifi: "<svg width=\"16\" height=\"12\" viewBox=\"0 0 16 12\" fill=\"#0E1420\"><path d=\"M8 2.4c2.3 0 4.4.9 6 2.4l1.2-1.3A10.4 10.4 0 0 0 8 .6C5.2.6 2.6 1.7.8 3.5L2 4.8a8.6 8.6 0 0 1 6-2.4Zm0 3.5c1.3 0 2.5.5 3.5 1.4l1.2-1.3A6.9 6.9 0 0 0 8 4.1C6.2 4.1 4.6 4.8 3.3 6l1.2 1.3c1-.9 2.2-1.4 3.5-1.4ZM8 9.4c-.6 0-1.1.2-1.5.6L8 11.6l1.5-1.6c-.4-.4-.9-.6-1.5-.6Z\"/></svg>",
  bat: "<svg width=\"27\" height=\"13\" viewBox=\"0 0 27 13\" fill=\"none\"><rect x=\".5\" y=\".5\" width=\"23\" height=\"12\" rx=\"3.8\" stroke=\"#0E1420\" opacity=\".35\"/><rect x=\"2\" y=\"2\" width=\"20\" height=\"9\" rx=\"2.5\" fill=\"#0E1420\"/><path d=\"M25 4.5v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2Z\" fill=\"#0E1420\" opacity=\".4\"/></svg>",
} as const;

export type PaIconName = keyof typeof PAI;
