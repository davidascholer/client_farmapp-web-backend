"use client";
// import useAppToast from "@/app/utils/hooks/useAppToast";
import PageContainer from "@/components/PageContainer";
import { SignInMessage } from "@/components/SignInMessage";
import paths from "@/lib/paths";
import { useAppSelector } from "@/state/hooks";
import { Button } from "@/ui/components/button/Button";
import { useRouter } from "next/navigation";

export default function FarmAccountPage() {
  const user = useAppSelector((state) => state.user);
  const farm = useAppSelector((state) => state.farm);
  const router = useRouter();

  return (
    <PageContainer>
      <h1 className="text-2xl">{farm.name}&apos;s Account</h1>
      {user.signedIn || farm.id === -1 ? (
        <div className="w-full py-4 px-8 flex flex-col gap-4">
          <Button
            variant={"link"}
            onClick={() => router.push(paths.farmer.farmProfile)}
          >
            Farm Profile
          </Button>
          <Button
            variant={"link"}
            onClick={() => router.push(paths.farmer.editFarm)}
          >
            Farm Settings
          </Button>
          <Button
            variant={"link"}
            onClick={() => router.push(paths.farmer.farmTransactions)}
          >
            View Transactions
          </Button>
          <Button
            variant={"link"}
            onClick={() => router.push(`/${paths.farm}/${farm.id}`)}
          >
            View My Farm&apos;s Pubic Profile
          </Button>
          <Button
            variant={"link"}
            onClick={() => router.push(paths.farmer.farmProducts)}
          >
            My Products
          </Button>
        </div>
      ) : (
        <SignInMessage />
      )}
    </PageContainer>
  );
}
