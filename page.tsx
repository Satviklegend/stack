import { redirect } from "next/navigation";
import { getAuthUser } from "@/lib/auth";
import { AuthForm } from "@/components/auth-form";

export default async function SignupPage() {
  const user = await getAuthUser();
  if (user) redirect("/dashboard");

  return <AuthForm mode="signup" />;
}
