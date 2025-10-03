import { Button } from "@/ui/components/button/Button";
import { useNavigate } from "react-router-dom";
import paths from "../router/paths";

export const SignInMessage = ({ message }: { message?: string }) => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center gap-4 w-full p-8">
      <p>
        {message ? message : "Sign in to view the whole DillFresh experience."}
      </p>
      <Button
        onClick={() => {
          navigate("/" + paths.auth.root);
        }}
      >
        Sign In
      </Button>
    </div>
  );
};
