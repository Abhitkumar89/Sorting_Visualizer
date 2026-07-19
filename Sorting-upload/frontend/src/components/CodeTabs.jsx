import { useMemo, useState } from "react";
import Prism from "prismjs";
import "prismjs/components/prism-c";
import "prismjs/components/prism-cpp";
import "prismjs/components/prism-java";
import "prismjs/components/prism-python";
import { LANGUAGES, PRISM_LANG, getImplementations, } from "../lib/implementations";
export default function CodeTabs({ algorithmId, code: codeProp }) {
    const code = codeProp ?? getImplementations(algorithmId ?? "");
    const available = useMemo(() => LANGUAGES.filter((l) => code[l.id] !== undefined), [code]);
    const [active, setActive] = useState(available[0]?.id ?? "cpp");
    const current = code[active];
    const highlighted = useMemo(() => {
        if (!current)
            return "";
        const grammar = Prism.languages[PRISM_LANG[active]];
        return grammar
            ? Prism.highlight(current, grammar, PRISM_LANG[active])
            : current;
    }, [current, active]);
    if (available.length === 0) {
        return (<div className="rounded-lg border border-line bg-panel p-6 text-sm text-muted-2">
        Reference code for this algorithm is coming soon.
      </div>);
    }
    return (<div className="overflow-hidden rounded-xl border border-line bg-panel shadow-sm">
      <div className="flex flex-wrap gap-px border-b border-line bg-ink-3">
        {available.map((l) => (<button key={l.id} onClick={() => setActive(l.id)} className={`min-w-[64px] border-r border-line px-4 py-3 text-sm font-semibold transition ${active === l.id
                ? "bg-panel text-accent"
                : "text-muted hover:bg-ink-2 hover:text-fg"}`}>
            {l.label}
          </button>))}
      </div>
      <pre className={`language-${PRISM_LANG[active]} overflow-x-auto p-5`}>
        <code className={`language-${PRISM_LANG[active]}`} dangerouslySetInnerHTML={{ __html: highlighted }}/>
      </pre>
    </div>);
}
