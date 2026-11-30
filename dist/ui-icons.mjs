// Small original stroke icons. Labels belong to the containing controls.
const paths={
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/>',
 notebook:'<rect x="5" y="3" width="15" height="18" rx="2"/><path d="M8 3v18M3 7h4M3 12h4M3 17h4M11 8h6M11 12h6"/>',
 share:'<path d="M12 16V3m-4 4 4-4 4 4M6 10H4v11h16V10h-2"/>',
 arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
 external:'<path d="M13 4h7v7m0-7-11 11M9 4H4v16h16v-5"/>',
 locate:'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4"/>',
 source:'<path d="M4 4h6a3 3 0 0 1 3 3v14a3 3 0 0 0-3-3H4zm9 3a3 3 0 0 1 3-3h4v14h-4a3 3 0 0 0-3 3"/>',
 back:'<path d="m10 5-7 7 7 7M3 12h18"/>'
};
export function uiIcon(name){return `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths[name]||paths.arrow}</svg>`;}
