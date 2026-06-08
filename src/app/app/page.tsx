import { auth, signOut } from "@/auth";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { buildPageMetadata } from "@/lib/metadata";
import { redirect } from "next/navigation";

export const metadata = buildPageMetadata({
  title: "Atlas app",
  description: "Signed-in app landing for Atlas.",
  pathname: "/app",
});

export default async function AppLandingPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/sign-in?callbackUrl=/app");
  }

  async function signOutAction() {
    "use server";
    await signOut({ redirectTo: "/sign-in" });
  }

  const signedInLabel =
    session.user.email ?? session.user.name ?? "your account";

  return (
    <Container size="narrow" className="py-16 sm:py-24">
      <div className="mx-auto max-w-md space-y-8 text-center">
        <div className="space-y-3">
          <h1 className="text-2xl font-semibold tracking-tight">Atlas app</h1>
          <p className="text-muted-foreground">
            You are signed in as {signedInLabel}.
          </p>
        </div>

        <p className="text-sm text-muted-foreground">
          Site list is not connected here yet.
        </p>

        <p className="text-xs text-muted-foreground">
          Start a first site to create real saved drafts. The persisted editor
          loads them read-only — edits are not saved to the database yet.
        </p>

        <div className="flex flex-col items-center gap-3">
          <Button href="/app/sites/new">Start a first site</Button>
        </div>

        <form action={signOutAction} className="flex justify-center">
          <Button type="submit" variant="outline">
            Sign out
          </Button>
        </form>
      </div>
    </Container>
  );
}
