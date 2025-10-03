import { sendMFACodeEmail } from "@/api/controller/userApi";
import ForgotPasswordForm from "@/components/auth/reset-password-form/ForgotPasswordForm";
import PageContainer from "@/components/PageContainer";
import paths from "@/lib/paths";
import useAppToast from "@/utils/hooks/useAppToast";
import { useRouter } from "next/navigation";

export default function ForgotPasswordPage() {
  const appToast = useAppToast();
  const router = useRouter();

  const handleEmailCode = (formData: FormData) => {
    // Handle sending the MFA code to the email provided
    const userEmail = formData.get("email") as string;
    if (!userEmail) {
      appToast("error Email is required.");
      return;
    }

    // Call the API to send the MFA code to the email
    sendMFACodeEmail({
      email: userEmail,
    });

    appToast(
      "none " +
        `Reset password email sent to ${userEmail}! Please check your inbox.`
    );

    router.push(`/${paths.auth.root}/${paths.auth.resetPassword}`);
    return;
  };

  return (
    <PageContainer>
      <ForgotPasswordForm
        formAction={handleEmailCode}
        headerMsg={"Forgot Password"}
        className=" h-[80vh] items-center justify-center"
      />
    </PageContainer>
  );
}
