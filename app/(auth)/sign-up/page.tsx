import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-dossier-black">
      <div className="cinematic-gradient absolute inset-0" />
      <div className="relative z-10 flex flex-col items-center gap-8">
        <div className="text-center">
          <h1 className="font-serif text-6xl text-dossier-cream">Dossier</h1>
          <p className="mt-3 text-lg text-dossier-silver">
            Investor intelligence, dramatized.
          </p>
        </div>
        <SignUp
          routing="path"
          path="/sign-up"
          signInUrl="/sign-in"
          fallbackRedirectUrl="/search"
        />
      </div>
    </div>
  );
}
