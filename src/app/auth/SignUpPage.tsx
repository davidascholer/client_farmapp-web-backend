import { useActionState, useState } from "react";
import { useAppSelector } from "@/state/hooks";
import { useRouter } from "next/navigation";
import paths from "@/lib/paths";
import { createUserAccount } from "@/api/util/util";
import useAppToast from "@/utils/hooks/useAppToast";
import PageContainer from "@/components/PageContainer";
import { SignupForm } from "@/components/auth/signup-form/SignupForm";

export default function SignUpPage() {
  interface UserState {
    signedIn: boolean;
    // Add other user properties as needed
    [key: string]: unknown;
  }

  const user: UserState = useAppSelector(
    (state: { user: UserState }) => state.user
  );

  const router = useRouter();
  const [formValues, setFormValues] = useState({
    email: "",
    password: "",
    passwordConfirm: "",
  });

  if (user && user.signedIn) {
    router.push("/" + paths.account);
  }

  const signUp = async (_prevState: string, formData: FormData) => {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const passwordConfirm = formData.get("passwordConfirm") as string;

    setFormValues({ email, password, passwordConfirm });

    if (password !== passwordConfirm) {
      appToast("error passwords do not match");
      return "state not updated";
    }

    try {
      const response = await createUserAccount({
        email: email,
        password: password,
        passwordConfirm: passwordConfirm,
      });
      if (!response.ok) {
        appToast("error " + JSON.stringify(response.error));
        return "state not updated";
      }
      router.push(`/${paths.auth.root}/${paths.auth.tokenSent}`);

      return "state updated";
    } catch (error) {
      // Handle unexpected errors
      console.error("Error during user creation:", error);
      appToast("error A user with this email already exists.");
      // Optionally return a state to indicate failure
      return "state not updated";
    }
  };

  const appToast = useAppToast();
  const [, formAction, isPending] = useActionState(signUp, "initialState");

  return (
    <PageContainer>
      <SignupForm
        formAction={formAction}
        loading={isPending}
        // icon={<Carrot />}
        formValues={formValues}
        headerMsg={"Sign Up"}
        termsOfServiceUrl={`/${paths.termsOfService}`}
        privacyPolicyUrl={`/${paths.privacyPolicy}`}
        loginUrl={`/${paths.auth.root}`}
      />
    </PageContainer>
  );
}
