import ButtonLink from "@/components/ui/ButtonLink";
import Card from "@/components/ui/Card";

export default function Home() {
  return (
    <section className="space-y-6">
      <Card>
        <h1 className="text-2xl font-semibold tracking-tight">
          Guardian Onboarding Frontend
        </h1>

        <div className="mt-5 flex flex-wrap gap-3">
          <ButtonLink href="/login" variant="primary">
            Ir a Login
          </ButtonLink>
          <ButtonLink href="/products">Ver Products</ButtonLink>
          <ButtonLink href="/onboarding">Crear Onboarding</ButtonLink>
        </div>
      </Card>
    </section>
  );
}