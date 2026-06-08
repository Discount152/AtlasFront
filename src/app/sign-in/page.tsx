import { auth, signIn, signOut } from "@/auth";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Sign in to Atlas",
  description: "Use Google to continue to Atlas.",
  pathname: "/sign-in",
});

export default async function SignInPage() {
  const session = await auth();

  async function signInWithGoogle() {
    "use server";
    await signIn("google");
  }

  async function signOutAndReturn() {
    "use server";
    await signOut({ redirectTo: "/sign-in" });
  }

  const signedInLabel =
    session?.user?.email ?? session?.user?.name ?? "your account";

  return (
    <Container size="narrow" className="py-16 sm:py-24">
      <div className="mx-auto max-w-md space-y-8 text-center">
        <div className="space-y-3">
          <h1 className="text-2xl font-semibold tracking-tight">
            Sign in to Atlas
          </h1>
          <p className="text-muted-foreground">Use Google to continue.</p>
        </div>

        {session?.user ? (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              You are signed in as {signedInLabel}.
            </p>
            <form action={signOutAndReturn} className="flex justify-center">
              <Button type="submit" variant="outline">
                Sign out
              </Button>
            </form>
          </div>
        ) : (
          <form action={signInWithGoogle} className="flex justify-center">
            <Button type="submit">Sign in with Google</Button>
          </form>
        )}

        <p className="text-xs text-muted-foreground">
          Atlas is building the account foundation for future site editing and
          saved drafts.
        </p>
      </div>
    </Container>
  );
}
