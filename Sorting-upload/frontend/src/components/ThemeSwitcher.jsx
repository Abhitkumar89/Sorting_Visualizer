import { useEffect, useRef, useState } from "react";
import { THEMES, applyTheme, getStoredTheme, } from "../lib/theme";
function PaletteIcon() {
    return (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="13.5" cy="6.5" r=".6" fill="currentColor"/>
      <circle cx="17.5" cy="10.5" r=".6" fill="currentColor"/>
      <circle cx="8.5" cy="7.5" r=".6" fill="currentColor"/>
      <circle cx="6.5" cy="12.5" r=".6" fill="currentColor"/>
      <path d="M12 2a10 10 0 1 0 0 20c.93 0 1.5-.7 1.5-1.5 0-.4-.16-.76-.4-1.04-.23-.27-.36-.6-.36-.96 0-.83.67-1.5 1.5-1.5H16a6 6 0 0 0 6-6c0-5-4.5-9-10-9z"/>
    </svg>);
}
export default function ThemeSwitcher() {
    const [theme, setTheme] = useState(getStoredTheme);
    const [open, setOpen] = useState(false);
    const ref = useRef(null);
    useEffect(() => {
        if (!open)
            return;
        const onClick = (e) => {
            if (ref.current && !ref.current.contains(e.target))
                setOpen(false);
        };
        const onKey = (e) => {
            if (e.key === "Escape")
                setOpen(false);
        };
        document.addEventListener("mousedown", onClick);
        document.addEventListener("keydown", onKey);
        return () => {
            document.removeEventListener("mousedown", onClick);
            document.removeEventListener("keydown", onKey);
        };
    }, [open]);
    const select = (id) => {
        applyTheme(id);
        setTheme(id);
        setOpen(false);
    };
    return (<div className="relative" ref={ref}>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-haspopup="menu" aria-expanded={open} title="Change theme" className="flex items-center gap-2 rounded-lg border border-line bg-ink-2 px-3 py-2 text-sm font-medium text-fg transition-colors hover:bg-ink-3">
        <PaletteIcon />
        <span className="hidden sm:inline">Theme</span>
      </button>

      {open && (<div role="menu" className="absolute right-0 z-50 mt-2 w-44 overflow-hidden rounded-xl border border-line bg-ink-2 p-1 shadow-xl">
          {THEMES.map((t) => (<button key={t.id} type="button" role="menuitemradio" aria-checked={theme === t.id} onClick={() => select(t.id)} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors ${theme === t.id
                    ? "bg-accent/10 text-accent"
                    : "text-fg hover:bg-ink-3"}`}>
              <span className="flex h-5 w-5 shrink-0 overflow-hidden rounded-full border border-line" aria-hidden>
                <span className="h-full w-1/3" style={{ background: t.swatch[2] }}/>
                <span className="h-full w-1/3" style={{ background: t.swatch[0] }}/>
                <span className="h-full w-1/3" style={{ background: t.swatch[1] }}/>
              </span>
              <span className="flex-1 font-medium">{t.label}</span>
              {theme === t.id && (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5"/>
                </svg>)}
            </button>))}
        </div>)}
    </div>);
}
