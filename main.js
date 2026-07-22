// Minimal line-icon set (Lucide-inspired), returned as raw SVG strings.
// Usage: Icons.zap('w-5 h-5')
const Icons = {
  zap: (cls = "w-5 h-5") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="${cls}"><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z"/></svg>`,

  arrowRight: (cls = "w-4 h-4") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" class="${cls}"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>`,

  check: (cls = "w-4 h-4") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="${cls}"><path d="M20 6 9 17l-5-5"/></svg>`,

  star: (cls = "w-4 h-4") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="${cls}"><path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`,

  download: (cls = "w-5 h-5") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>`,

  target: (cls = "w-5 h-5") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg>`,

  heart: (cls = "w-5 h-5") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}"><path d="M19 14c1.5-1.5 3-3.4 3-5.5A5.5 5.5 0 0 0 12 5a5.5 5.5 0 0 0-10 3.5C2 10.6 3.5 12.5 5 14l7 7Z"/></svg>`,

  shield: (cls = "w-5 h-5") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}"><path d="M12 2 4 5v6c0 5 3.5 8.5 8 11 4.5-2.5 8-6 8-11V5l-8-3Z"/></svg>`,

  lightbulb: (cls = "w-5 h-5") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V17h6v-.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2Z"/></svg>`,

  trendingUp: (cls = "w-5 h-5") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}"><path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/></svg>`,

  mail: (cls = "w-5 h-5") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-10 6L2 7"/></svg>`,

  menu: (cls = "w-6 h-6") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}"><path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/></svg>`,

  x: (cls = "w-6 h-6") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,

  instagram: (cls = "w-4.5 h-4.5") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}"><rect width="18" height="18" x="3" y="3" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg>`,

  youtube: (cls = "w-4.5 h-4.5") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}"><path d="M2.5 8.5s.2-1.6 1-2.4c.9-1 1.9-1 2.4-1.1C9.4 4.7 12 4.7 12 4.7s5.7 0 7.1.3c.5.1 1.5.1 2.4 1.1.8.8 1 2.4 1 2.4s.2 1.9.2 3.8v1.8c0 1.9-.2 3.8-.2 3.8s-.2 1.6-1 2.4c-.9 1-2 1-2.6 1.1C17.3 21.5 12 21.5 12 21.5s-5.7 0-7.1-.3c-.5-.1-1.5-.1-2.4-1.1-.8-.8-1-2.4-1-2.4S1.3 15.8 1.3 13.9v-1.8c0-1.9.2-3.6.2-3.6Z"/><path d="m9.8 15 5-3-5-3Z"/></svg>`,

  linkedin: (cls = "w-4.5 h-4.5") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4V8h4v1.5A5 5 0 0 1 16 8Z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`,

  twitter: (cls = "w-4.5 h-4.5") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="${cls}"><path d="M22 5.9c-.7.3-1.5.6-2.3.7.8-.5 1.5-1.3 1.8-2.3-.8.5-1.7.8-2.6 1a4.1 4.1 0 0 0-7 3.7A11.6 11.6 0 0 1 3.4 4.6a4.1 4.1 0 0 0 1.3 5.4c-.7 0-1.3-.2-1.9-.5v.1c0 2 1.4 3.6 3.3 4a4.1 4.1 0 0 1-1.8.1 4.1 4.1 0 0 0 3.8 2.8A8.2 8.2 0 0 1 2 18.4a11.6 11.6 0 0 0 6.3 1.8c7.5 0 11.7-6.3 11.7-11.7v-.5c.8-.6 1.5-1.3 2-2.1Z"/></svg>`,

  cpu: (cls = "w-10 h-10") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="${cls}"><rect width="10" height="10" x="7" y="7" rx="1.5"/><path d="M7 2v3M12 2v3M17 2v3M7 19v3M12 19v3M17 19v3M2 7h3M2 12h3M2 17h3M19 7h3M19 12h3M19 17h3"/></svg>`,

  clapperboard: (cls = "w-10 h-10") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="${cls}"><path d="M20.2 6 3 11l-.9-2.4c-.3-.9.2-1.9 1.1-2.2l13.7-5c.9-.3 1.9.2 2.2 1.1L20.2 6Z"/><path d="M2.1 9.5 21 6l1 5-18.9 3.6-1-5.1Z"/><path d="M4 13.5V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7"/></svg>`,

  barChart: (cls = "w-10 h-10") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="${cls}"><path d="M3 3v18h18"/><rect width="4" height="8" x="7" y="10" rx="1"/><rect width="4" height="12" x="14" y="6" rx="1"/></svg>`,

  penTool: (cls = "w-10 h-10") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="${cls}"><path d="m12 19 7-7 3 3-7 7-3-3Z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5Z"/><path d="m2 2 7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>`,

  search: (cls = "w-10 h-10") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="${cls}"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,

  clock: (cls = "w-5 h-5") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>`,

  sparkles: (cls = "w-5 h-5") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="${cls}"><path d="M12 2c.4 3.2 1 4.9 2.3 6.2C15.6 9.5 17.3 10.1 20.5 10.5c-3.2.4-4.9 1-6.2 2.3-1.3 1.3-1.9 3-2.3 6.2-.4-3.2-1-4.9-2.3-6.2C8.4 11.5 6.7 10.9 3.5 10.5c3.2-.4 4.9-1 6.2-2.3C11 6.9 11.6 5.2 12 2Z"/><path d="M19 3c.2 1.3.5 2 1.2 2.7.7.7 1.4 1 2.7 1.2-1.3.2-2 .5-2.7 1.2-.7.7-1 1.4-1.2 2.7-.2-1.3-.5-2-1.2-2.7C17.1 7.4 16.4 7.1 15.1 6.9c1.3-.2 2-.5 2.7-1.2.7-.7 1-1.4 1.2-2.7Z"/></svg>`,

  externalLink: (cls = "w-4 h-4") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>`,

  flame: (cls = "w-4 h-4") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="${cls}"><path d="M12 2c1 3-2 4.5-2 7.5A4 4 0 0 0 14 14c0-1-.5-1.5-.5-1.5 1.5 1 3 2.8 3 5A6.5 6.5 0 0 1 4 17.5C4 12 8 10 8 6c1 1 1.5 2 1.5 3.5C10.5 6 11 4 12 2Z"/></svg>`,

  arrowLeft: (cls = "w-4 h-4") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" class="${cls}"><path d="M19 12H5"/><path d="m11 18-6-6 6-6"/></svg>`,

  refreshCw: (cls = "w-5 h-5") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}"><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M8 21H3v-5"/></svg>`,

  download2: (cls = "w-3.5 h-3.5") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="${cls}"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>`,
};
