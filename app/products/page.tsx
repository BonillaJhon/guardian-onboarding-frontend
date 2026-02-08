import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";
import Link from "next/link";
import { getProducts } from "@/lib/api";
import type { Product } from "@/types";

export default async function ProductsPage() {
  const products: Product[] = await getProducts(60);

  return (
    <section className="space-y-4">
      <PageHeader title="Products" subtitle="Cached (revalidate: 60s)" backHref="/" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <Link key={p.id} href={`/products/${p.id}`} className="block">
            <Card className="hover:border-slate-300 hover:shadow transition">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold">{p.name}</h3>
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

              <p className="mt-2 text-sm text-slate-600">
                ID: <span className="font-mono">{p.id}</span>
              </p>

              <p className="mt-3 text-lg font-semibold">
                ${p.price.toLocaleString("es-CO")}
              </p>

              <div className="mt-4 inline-flex items-center text-sm font-medium">
                Ver detalle <span className="ml-1">→</span>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
