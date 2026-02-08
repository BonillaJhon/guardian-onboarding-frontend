import Card from "@/components/ui/Card";
import PageHeader from "@/components/ui/PageHeader";
import LoginForm from "@/components/forms/LoginForm";

export default function LoginPage() {
  return (
    <section className="space-y-4">
      <PageHeader title="Login" backHref="/" />
      <Card>
        <LoginForm />
      </Card>
    </section>
  );
}
