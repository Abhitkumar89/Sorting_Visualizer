export default function YourSort() {
    return (<div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold tracking-wide text-fg">Your Sort</h1>
      <div className="mt-2 h-px w-24 bg-accent"/>
      <p className="mt-6 leading-relaxed text-muted">
        This is a placeholder for the custom sorting playground. The idea: write
        or paste your own sorting routine and watch it animate using the same
        step model (compare / swap / overwrite) that powers the built-in
        algorithms.
      </p>
      <div className="mt-8 rounded-xl border border-dashed border-line bg-ink-2 p-8 text-center text-muted-2 shadow-sm">
        Coming soon - bring your own algorithm.
      </div>
    </div>);
}
