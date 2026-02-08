import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";
import { getProductById } from "@/lib/api";

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    const p = await getProductById(id);

    return (
      <section className="space-y-4">
        <PageHeader title={p.name} subtitle={`ID: ${p.id}`} backHref="/products" />

        <Card className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-600">Estado:</span>
            <span
              className={
                "rounded-full px-2 py-1 text-xs " +
                (p.active
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                  : "bg-slate-50 text-slate-600 border border-slate-100")
              }
            >
              {p.active ? "Active" : "Inactive"}
            </span>
          </div>

          <p className="text-2xl font-semibold">
            ${p.price.toLocaleString("es-CO")}
          </p>

          <details className="rounded-xl border bg-slate-50 p-3">
            <summary className="cursor-pointer text-sm font-medium">Ver JSON</summary>
            <pre className="mt-2 overflow-auto text-xs">{JSON.stringify(p, null, 2)}</pre>
          </details>
        </Card>
      </section>
    );
  } catch {
    return (
      <section className="space-y-4">
        <PageHeader title="Product" subtitle="No encontrado" backHref="/products" />
        <Card>
          <p className="text-sm text-slate-700">Producto no encontrado.</p>
        </Card>
      </section>
    );
  }
}
