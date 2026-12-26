const LB = 2204.62;
export const mlb = (n) => (n / 1e6).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
export const kt = (n) => (n / LB / 1e3).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
export const tonnes = (n) => (Math.round(n / LB / 100) * 100).toLocaleString('en-US');
export const pct = (now, before) => { const v = (now / before - 1) * 100; return `${v < 0 ? '−' : '+'}${Math.abs(v).toFixed(1)}%`; };
export const updown = (now, before) => { const v = (now / before - 1) * 100; return `${v < 0 ? 'down' : 'up'} ${Math.abs(v).toFixed(1)}%`; };
