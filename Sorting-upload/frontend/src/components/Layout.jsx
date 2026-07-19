import { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import ThemeSwitcher from "./ThemeSwitcher";
export default function Layout() {
    // Open by default on desktop, closed on small screens.
    const [open, setOpen] = useState(() => typeof window !== "undefined" && window.innerWidth >= 1024);
    return (<div className="min-h-screen bg-ink text-fg">
      {/* Top bar */}
      <header className="sticky top-0 z-30 flex h-12 items-center gap-3 border-b border-line bg-ink-2/90 px-4 backdrop-blur">
        <button onClick={() => setOpen((v) => !v)} className="flex h-8 w-8 items-center justify-center rounded text-accent transition hover:bg-ink-3" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <rect x="3" y="6" width="18" height="2" rx="1"/>
            <rect x="3" y="11" width="18" height="2" rx="1"/>
            <rect x="3" y="16" width="18" height="2" rx="1"/>
          </svg>
        </button>
        <Link to="/" className="text-sm font-semibold uppercase tracking-[0.2em] text-fg transition hover:text-accent">
          Sort Visualizer
        </Link>
        <div className="ml-auto">
          <ThemeSwitcher />
        </div>
      </header>

      <div className="flex">
        {/* Sidebar (desktop) - collapsible */}
        {open && (<aside className="sticky top-12 hidden h-[calc(100vh-3rem)] w-64 shrink-0 border-r border-line bg-ink-2 lg:block">
            <Sidebar />
          </aside>)}

        {/* Sidebar (mobile drawer) */}
        {open && (<div className="fixed inset-0 z-40 lg:hidden">
            <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)}/>
            <aside className="absolute left-0 top-0 h-full w-64 border-r border-line bg-ink-2 shadow-xl">
              <Sidebar onNavigate={() => setOpen(false)}/>
            </aside>
          </div>)}

        {/* Main content */}
        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>
    </div>);
}
