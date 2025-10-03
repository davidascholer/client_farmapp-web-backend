import PageContainer from "@/components/PageContainer";
import paths from "@/lib/paths";
import { Button } from "@/ui/components/button/Button";
import { useRouter } from "next/navigation";

export default function TokenSentPage() {
  const router = useRouter();

  return (
    <PageContainer>
      <p className="text-center mt-8">
        An authentication link has been sent to your email address.
      </p>
      <div className="text-center mt-8">
        <p className="text-sm">Need a new link?</p>
        <Button
          onClick={() => router.push(`/${paths.auth.root}/${paths.auth.signIn}`)}
          variant="ghost"
          className="cursor-pointer"
        >
          Login To Send A New Activation Link
        </Button>
      </div>
    </PageContainer>
  );
}
