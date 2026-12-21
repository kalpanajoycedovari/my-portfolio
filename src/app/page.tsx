import { cv } from "../content/cv";

const swatches = [
  { name: "--bg", color: "bg-bg" },
  { name: "--surface", color: "bg-surface" },
  { name: "--ink", color: "bg-ink" },
  { name: "--muted", color: "bg-muted" },
  { name: "--accent", color: "bg-accent" },
  { name: "--accent-soft", color: "bg-accent-soft" },
  { name: "--navy", color: "bg-navy" },
  { name: "--navy-2", color: "bg-navy-2" },
  { name: "--border", color: "bg-border" },
  { name: "--accent-text", color: "bg-accent-text" },
  { name: "--on-navy", color: "bg-on-navy" },
] as const;

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-12">
      <h1 className="font-display text-5xl">{cv.name}</h1>
      <p className="mt-2 text-muted">{cv.title}</p>

      <div className="mt-8 space-y-4">
        {(["light", "dark"] as const).map((theme) => (
          <section key={theme} data-theme={theme} className="rounded border border-border bg-surface p-4 text-ink">
            <h2 className="mb-3 text-sm font-medium capitalize">{theme}</h2>
            <ul role="list" className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
              {swatches.map(({ name, color }) => (
                <li key={name}>
                  <div aria-hidden="true" className={`h-10 rounded border border-border ${color}`} />
                  <span className="mt-1 block font-mono text-xs text-muted">{name}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
