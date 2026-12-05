const base = {
  width: 24, height: 24, viewBox: "0 0 24 24", fill: "none",
  stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round",
  "aria-hidden": true,
};

export const Grid = () => (
  <svg {...base}><rect x="4" y="4" width="6.5" height="6.5" rx="1.5" /><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" /><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" /><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" /></svg>
);
export const Wallet = () => (
  <svg {...base}><rect x="3.5" y="7" width="17" height="12" rx="2.5" /><path d="M8 7V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1" /><path d="M3.5 12.5h17" /></svg>
);
export const Person = () => (
  <svg {...base}><circle cx="12" cy="8.5" r="3.5" /><path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6" /></svg>
);
export const ArrowLeft = () => (
  <svg {...base} width="22" height="22"><path d="M19 12H5" /><path d="m11 6-6 6 6 6" /></svg>
);
export const ArrowRight = () => (
  <svg {...base} width="18" height="18" strokeWidth="2"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
);
export const Check = ({ size = 14 }) => (
  <svg {...base} width={size} height={size} strokeWidth="2.2"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
);
export const Chevron = () => (
  <svg {...base} width="14" height="14" strokeWidth="2"><path d="m6 9 6 6 6-6" /></svg>
);
export const ArrowDown = () => (
  <svg {...base} width="18" height="18" strokeWidth="2"><path d="M12 5v14" /><path d="m6 13 6 6 6-6" /></svg>
);
export const ArrowUpRight = () => (
  <svg {...base} width="13" height="13" strokeWidth="2"><path d="M7 17 17 7" /><path d="M8 7h9v9" /></svg>
);
