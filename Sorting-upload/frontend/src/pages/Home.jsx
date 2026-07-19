import { Link } from "react-router-dom";
import SortingTitle from "../components/SortingTitle";
import ComplexityValue from "../components/ComplexityValue";
import { ALGORITHMS } from "../lib/algorithms";
export default function Home() {
    return (<div>
      {/* ===================== HERO ===================== */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0" style={{
            background: "radial-gradient(80% 120% at 50% -10%, var(--hero-glow), transparent 60%)",
        }}/>
        <div className="relative mx-auto flex max-w-5xl flex-col items-center px-6 py-20 text-center sm:py-24">
          <span className="mb-8 inline-block rounded-full border border-line bg-ink-2 px-4 py-1 text-xs font-medium uppercase tracking-[0.25em] text-muted shadow-sm">
            Sorting Algorithm Visualizer
          </span>

          <SortingTitle />

          <p className="mt-10 max-w-2xl text-lg leading-relaxed text-muted">
            Watch classic sorting algorithms come to life. Visualize each
            comparison and swap, explore the code in five languages, and
            understand the time complexity behind every approach.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to="/sort/quick" className="rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-accent-soft">
              Start Visualizing
            </Link>
            <Link to="/sort/bubble" className="rounded-lg border border-line bg-ink-2 px-6 py-3 text-sm font-semibold text-fg shadow-sm transition hover:border-accent/50 hover:text-accent">
              Try Bubble Sort
            </Link>
          </div>
        </div>
      </section>

      {/* ===================== EXPLAINER ===================== */}
      <section className="mx-auto max-w-5xl px-6 py-14">
        <h2 className="text-2xl font-bold tracking-tight text-fg">
          What is Sorting?
        </h2>
        <div className="mt-2 h-1 w-16 rounded-full bg-accent"/>
        <p className="mt-5 leading-relaxed text-muted">
          <span className="font-semibold text-fg">Sorting</span> is the process
          of arranging the elements of a collection into a particular order, most
          commonly ascending or descending. It is one of the most fundamental
          operations in computer science because ordered data makes searching,
          merging, and analysis dramatically more efficient. Different sorting
          algorithms reach the same result in very different ways, trading off
          speed, memory usage, and stability.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight text-fg">
          What is Time Complexity?
        </h2>
        <div className="mt-2 h-1 w-16 rounded-full bg-accent"/>
        <p className="mt-5 leading-relaxed text-muted">
          <span className="font-semibold text-fg">Time complexity</span>{" "}
          describes how the running time of an algorithm grows as the size of its
          input <span className="font-mono text-fg">n</span> grows. Instead of
          measuring wall-clock time (which depends on the machine), we count the
          number of fundamental operations - such as comparisons and swaps - and
          express the growth rate using asymptotic notation. This lets us compare
          algorithms independently of hardware.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-line bg-ink-2 p-5 shadow-sm">
            <div className="font-mono text-lg font-semibold text-accent">
              <ComplexityValue value="O(n)"/> · Big O
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              The <span className="font-medium text-fg">upper bound</span> - the
              worst-case growth rate. The algorithm is never slower than this.
            </p>
          </div>
          <div className="rounded-xl border border-line bg-ink-2 p-5 shadow-sm">
            <div className="font-mono text-lg font-semibold text-accent">
              Θ(n) · Big Theta
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              A <span className="font-medium text-fg">tight bound</span> - the
              growth rate when best and worst cases match: typical behaviour.
            </p>
          </div>
          <div className="rounded-xl border border-line bg-ink-2 p-5 shadow-sm">
            <div className="font-mono text-lg font-semibold text-accent">
              Ω(n) · Big Omega
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              The <span className="font-medium text-fg">lower bound</span> - the
              best-case growth rate. The algorithm is no faster than this.
            </p>
          </div>
        </div>

        <h2 className="mt-12 text-2xl font-bold tracking-tight text-fg">
          Types of Cases
        </h2>
        <div className="mt-2 h-1 w-16 rounded-full bg-accent"/>
        <ul className="mt-5 space-y-3 text-muted">
          <li className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"/>
            <span>
              <span className="font-medium text-fg">Best case</span> - the input
              is already favourable (e.g. nearly sorted): often the fastest path.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"/>
            <span>
              <span className="font-medium text-fg">Average case</span> - the
              expected performance over random inputs.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"/>
            <span>
              <span className="font-medium text-fg">Worst case</span> - the most
              adversarial input: the guarantee that matters most for critical
              systems.
            </span>
          </li>
        </ul>

        <h2 className="mt-12 text-2xl font-bold tracking-tight text-fg">
          Explore the Algorithms
        </h2>
        <div className="mt-2 h-1 w-16 rounded-full bg-accent"/>
        <p className="mt-5 text-muted">
          Pick any algorithm to visualize it, read its description, and view
          reference code in C, C++, Java, JavaScript, and Python.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ALGORITHMS.map((a) => (<Link key={a.id} to={`/sort/${a.id}`} className="group rounded-xl border border-line bg-ink-2 p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-md">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-fg group-hover:text-accent">
                  {a.name}
                </span>
                <span className="font-mono text-sm text-accent">
                  <ComplexityValue value={a.complexity.average}/>
                </span>
              </div>
              <div className="mt-2 flex gap-4 text-xs text-muted-2">
                <span>
                  best <ComplexityValue value={a.complexity.best}/>
                </span>
                <span>
                  worst <ComplexityValue value={a.complexity.worst}/>
                </span>
                <span>
                  space <ComplexityValue value={a.complexity.space}/>
                </span>
              </div>
            </Link>))}
        </div>
      </section>
    </div>);
}
