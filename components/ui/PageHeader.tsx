import Link from "next/link";

type Props = {
  title: string;
  subtitle?: string;
  backHref?: string; // a dónde volver
};

export default function PageHeader({ title, subtitle, backHref = "/" }: Props) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div>
        <h2 className="text-xl font-semibold">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-slate-600">{subtitle}</p>}
      </div>

      <Link
        href={backHref}
        className="rounded-xl border bg-white px-3 py-2 text-sm hover:bg-slate-50"
      >
        ← Volver
      </Link>
    </div>
  );
}
