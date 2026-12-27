import { Pending } from "./ui";
export function LegalPage({ title, note, sections }: { title: string; note: string; sections: [string, string][] }) {
  return (
    <div className="wrap max-w-[52rem]! pb-28 pt-36 lg:pt-48">
      <h1 className="type-display">{title}</h1>
      <p className="mt-5"><Pending>{note}</Pending></p>
      {sections.map(([h, p]) => <section key={h} className="mt-12 border-t border-bark/20 pt-6"><h2 className="type-3">{h}</h2><p className="mt-2 max-w-[68ch]">{p}</p></section>)}
    </div>
  );
}
