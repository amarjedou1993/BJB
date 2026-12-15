export function Legal({ title, updated, body }: { title: string; updated: string; body: [string, string][] }) {
  return (
    <article className="mx-2 mt-2 rounded-[1.75rem] bg-white">
      <div className="mx-auto flex max-w-3xl flex-col gap-8 px-5 py-16 md:py-24">
        <header className="flex flex-col gap-3">
          <h1 className="font-display text-4xl md:text-5xl">{title}</h1>
          <p className="text-sm font-semibold text-red">{updated}</p>
        </header>
        {body.map(([h, p]) => (
          <section key={h} className="flex flex-col gap-2">
            <h2 className="text-xl font-bold">{h}</h2>
            <p className="text-[17px] leading-relaxed text-muted">{p}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
