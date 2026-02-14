const plans = [
  { key: "free", title: "Free", description: "Limited browsing, basic filters", cta: "Start free" },
  { key: "pro", title: "Pro", description: "Advanced filters, save lists, export", cta: "Upgrade to Pro" },
  { key: "business", title: "Business", description: "Team seats, API access, priority support", cta: "Contact sales" },
];

export const metadata = {
  title: "Pricing | 100xfounder",
  description: "Choose a plan for founder and company discovery.",
};

export default function PricingPage() {
  return (
    <main className="mx-auto max-w-6xl p-6">
      <h1 className="text-3xl font-bold">Simple pricing</h1>
      <p className="mt-2 text-muted-foreground">Get instant access to founder and company intelligence.</p>
      <section className="mt-8 grid gap-4 md:grid-cols-3">
        {plans.map((plan) => (
          <article key={plan.key} className="rounded-2xl border p-6">
            <h2 className="text-xl font-semibold">{plan.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{plan.description}</p>
            <a href={`/signup?plan=${plan.key}`} className="mt-6 inline-flex rounded bg-black px-4 py-2 text-white">
              {plan.cta}
            </a>
          </article>
        ))}
      </section>
    </main>
  );
}
