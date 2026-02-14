export default function SignupPage({ searchParams }: { searchParams: { plan?: string } }) {
  return <div className="p-6">Signup flow placeholder for plan: {searchParams.plan ?? "free"}</div>;
}
