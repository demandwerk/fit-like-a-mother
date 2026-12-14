export default function PageHeader({ title, kicker, children }: { title: string; kicker?: string; children?: React.ReactNode }) {
  return (
    <header className="mb-5">
      {kicker && <p className="font-cond text-lg font-bold uppercase tracking-[0.12em] text-on-bg-muted">{kicker}</p>}
      <h1 className="font-display text-[2.4rem] leading-[1.05] text-on-bg">{title}</h1>
      {children}
    </header>
  );
}
