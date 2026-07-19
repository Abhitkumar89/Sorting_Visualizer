/** Renders complexity strings, turning `^2` into a superscript (e.g. O(n^2)). */
export default function ComplexityValue({ value, className }) {
    const parts = value.split(/(\^[0-9.]+)/g);
    return (<span className={className}>
      {parts.map((p, i) => p.startsWith("^") ? (<sup key={i} className="text-[0.7em]">
            {p.slice(1)}
          </sup>) : (<span key={i}>{p}</span>))}
    </span>);
}
