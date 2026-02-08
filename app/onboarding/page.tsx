import Card from "@/components/ui/Card";
import PageHeader from "@/components/ui/PageHeader";
import OnboardingForm from "@/components/forms/OnboardingForm";

export default function OnboardingPage() {
  return (
    <section className="space-y-4">
      <PageHeader title="Onboarding" backHref="/" />
      <Card>
        <OnboardingForm />
      </Card>
    </section>
  );
}
