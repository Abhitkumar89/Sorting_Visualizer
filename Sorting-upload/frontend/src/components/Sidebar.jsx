import { NavLink } from "react-router-dom";
import { algorithmsByCategory, CATEGORY_LABELS } from "../lib/algorithms";
import { GRAPH_ALGORITHMS } from "../lib/graph/algorithms";
import { SEARCH_ALGORITHMS } from "../lib/search/algorithms";
const ORDER = ["logarithmic", "quadratic", "weird"];
function HomeIcon() {
    return (<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 3 2 12h3v8h6v-5h2v5h6v-8h3L12 3z"/>
    </svg>);
}
function ListIcon() {
    return (<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <rect x="3" y="6" width="14" height="2" rx="1"/>
      <rect x="3" y="11" width="18" height="2" rx="1"/>
      <rect x="3" y="16" width="11" height="2" rx="1"/>
    </svg>);
}
function SearchIcon() {
    return (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="2"/>
      <path d="M20 20l-3.2-3.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>);
}
function GraphIcon() {
    return (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="5" cy="6" r="2.2" fill="currentColor"/>
      <circle cx="19" cy="9" r="2.2" fill="currentColor"/>
      <circle cx="9" cy="18" r="2.2" fill="currentColor"/>
      <path d="M6.8 7 17 8.6M7.2 16.4 17.4 10.4M7 8 8.5 16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>);
}
export default function Sidebar({ onNavigate }) {
    const linkBase = "block rounded-md px-3 py-2 text-[15px] transition-colors duration-150";
    return (<nav className="flex h-full flex-col gap-1 overflow-y-auto px-3 py-5 text-muted">
      <NavLink to="/" end onClick={onNavigate} className={({ isActive }) => `${linkBase} flex items-center gap-3 font-medium ${isActive
            ? "bg-accent/10 text-accent"
            : "text-fg hover:bg-ink-3"}`}>
        <span className="text-accent">
          <HomeIcon />
        </span>
        Home
      </NavLink>

      <div className="my-2 border-t border-line"/>

      <div className="flex items-center gap-3 px-3 py-1 font-medium text-fg">
        <span className="text-accent">
          <ListIcon />
        </span>
        Sorts
      </div>

      {ORDER.map((cat) => (<div key={cat} className="mt-3">
          <div className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-widest text-muted/60">
            {CATEGORY_LABELS[cat]}
          </div>
          {algorithmsByCategory(cat).map((algo) => (<NavLink key={algo.id} to={`/sort/${algo.id}`} onClick={onNavigate} className={({ isActive }) => `${linkBase} ml-2 ${isActive
                    ? "bg-accent/10 font-semibold text-accent"
                    : "text-muted hover:bg-ink-3 hover:text-fg"}`}>
              {algo.name}
            </NavLink>))}
        </div>))}

      <div className="my-2 border-t border-line"/>

      <div className="flex items-center gap-3 px-3 py-1 font-medium text-fg">
        <span className="text-accent">
          <SearchIcon />
        </span>
        Searching
      </div>
      <div className="mt-1">
        {SEARCH_ALGORITHMS.map((algo) => (<NavLink key={algo.id} to={`/search/${algo.id}`} onClick={onNavigate} className={({ isActive }) => `${linkBase} ml-2 ${isActive
                ? "bg-accent/10 font-semibold text-accent"
                : "text-muted hover:bg-ink-3 hover:text-fg"}`}>
            {algo.name}
          </NavLink>))}
      </div>

      <div className="my-2 border-t border-line"/>

      <div className="flex items-center gap-3 px-3 py-1 font-medium text-fg">
        <span className="text-accent">
          <GraphIcon />
        </span>
        Graphs
      </div>
      <div className="mt-1">
        {GRAPH_ALGORITHMS.map((algo) => (<NavLink key={algo.id} to={`/graph/${algo.id}`} onClick={onNavigate} className={({ isActive }) => `${linkBase} ml-2 ${isActive
                ? "bg-accent/10 font-semibold text-accent"
                : "text-muted hover:bg-ink-3 hover:text-fg"}`}>
            {algo.name}
          </NavLink>))}
      </div>

      <div className="mt-3">
        <div className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-widest text-muted/60">
          {CATEGORY_LABELS.custom}
        </div>
        <NavLink to="/your-sort" onClick={onNavigate} className={({ isActive }) => `${linkBase} ml-2 ${isActive
            ? "bg-accent/10 font-semibold text-accent"
            : "text-muted hover:bg-ink-3 hover:text-fg"}`}>
          Your Sort
        </NavLink>
      </div>
    </nav>);
}
