"use client";
import { SignInMessage } from "../../components/SignInMessage";
import { useAppSelector } from "@/state/hooks";
import PageContainer from "../../components/PageContainer";
import { signOut } from "../../utils/utils";
import { Separator } from "@/ui/components/separator/Separator";
import { useRouter } from "next/navigation";
import paths from "@/lib/paths";
import { Button } from "@/ui/components/button/Button";

const AccountPageItem = ({
  navLink,
  children,
}: {
  navLink: string;
  children: React.ReactNode;
}) => {
  const router = useRouter();
  return (
    <>
      <div className="flex justify-between items-center">
        <div>
          <Button
            variant="link"
            onClick={() => {
              router.push(navLink);
            }}
          >
            <span className="text-base cursor-pointer">{children}</span>
          </Button>
        </div>
      </div>
      <Separator className="mx-2" />
    </>
  );
};

export default function AccountPage() {
  // const { theme, changeTheme } = useTheme();
  interface UserState {
    signedIn: boolean;
    // Add other user properties as needed
  }

  const user: UserState = useAppSelector(
    (state: { user: UserState }) => state.user
  );
  const router = useRouter();

  const handleSignOut = () => {
    signOut();
    router.replace("/" + paths.home);
  };

  return (
    <div>
      <PageContainer>
        <div className="flex flex-col justify-center items-center text-lg">
          {/* Signed In Only Items */}
          {user && user.signedIn ? (
            // Signed In Only Items
            <div className="flex flex-col items-center gap-4">
              <AccountPageItem navLink={"/" + paths.userProfile}>
                Profile
              </AccountPageItem>
              <AccountPageItem navLink={"/" + paths.settings}>
                Settings
              </AccountPageItem>
              <AccountPageItem navLink={"/" + paths.transactions}>
                My Purchases
              </AccountPageItem>
              <span className="w-full text-center">
                <Button onClick={handleSignOut} className="cursor-pointer">
                  Sign Out
                </Button>
              </span>
            </div>
          ) : (
            <SignInMessage />
          )}
        </div>
      </PageContainer>
    </div>
  );
}
