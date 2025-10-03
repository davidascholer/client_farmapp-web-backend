import paths from "@/lib/paths";
import { Button } from "@/ui/components/button/Button";
import { useRouter } from "next/navigation";

export const SignInMessage = ({ message }: { message?: string }) => {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center gap-4 w-full p-8">
      <p>
        {message ? message : "Sign in to view the whole DillFresh experience."}
      </p>
      <Button
        onClick={() => {
          router.push("/" + paths.auth.root);
        }}
      >
        Sign In
      </Button>
    </div>
  );
};
