import { SignInMessage } from "../components/SignInMessage";
// import useAppToast from "@/app/utils/hooks/useAppToast";
import { useAppSelector } from "@/state/hooks";
import PageContainer from "../components/PageContainer";
import { Button } from "@/ui/components/button/Button";
import { useNavigate } from "react-router-dom";
import paths from "../router/paths";

export default function FarmAccountPage() {
  const user = useAppSelector((state) => state.user);
  const farm = useAppSelector((state) => state.farm);
  const navigate = useNavigate();

  return (
    <PageContainer>
      <h1 className="text-2xl">{farm.name}'s Account</h1>
      {user.signedIn || farm.id === -1 ? (
        <div className="w-full py-4 px-8 flex flex-col gap-4">
          <Button
            variant={"link"}
            onClick={() => navigate(paths.farmer.farmProfile)}
          >
            Farm Profile
          </Button>
          <Button
            variant={"link"}
            onClick={() => navigate(paths.farmer.editFarm)}
          >
            Farm Settings
          </Button>
          <Button
            variant={"link"}
            onClick={() => navigate(paths.farmer.farmTransactions)}
          >
            View Transactions
          </Button>
          <Button
            variant={"link"}
            onClick={() => navigate(`/${paths.farm}/${farm.id}`)}
          >
            View My Farm's Pubic Profile
          </Button>
          <Button
            variant={"link"}
            onClick={() => navigate(paths.farmer.farmProducts)}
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
