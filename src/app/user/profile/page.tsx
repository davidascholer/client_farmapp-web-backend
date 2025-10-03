"use client";
import { Label } from "@/ui/components/label/Label";
import { useAppSelector } from "@/state/hooks";
import { Separator } from "@/ui/components/separator/Separator";
import { User } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/ui/components/avatar/Avatar";
import { cn } from "@/ui/lib/utils";
import { Button } from "@/ui/components/button/Button";
import PageContainer from "@/components/PageContainer";
import paths from "@/lib/paths";
import { SignInMessage } from "@/components/SignInMessage";
import { useRouter } from "next/navigation";

const ProfilePageRow = ({
  children,
  label,
  className,
}: {
  label: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) => {
  return (
    <>
      <div
        className={cn("flex justify-between items-center px-4 my-6", className)}
      >
        <Label className="text-lg">{label}</Label>
        {children}
      </div>
      <Separator className="m-2" />
    </>
  );
};

export default function UserProfilePage() {
  const user = useAppSelector((state) => state.user);
  const userFarm = useAppSelector((state) => state.farm);
  const router = useRouter();

  return (
    <PageContainer className="max-w-2xl mx-auto margin-auto">
      {user.signedIn ? (
        <div className="w-full py-4 px-8 flex flex-col">
          <ProfilePageRow label="Email">
            <Label className="text-lg">{user.email}</Label>
          </ProfilePageRow>
          <ProfilePageRow label={"Profile Picture"}>
            <Avatar>
              <AvatarImage src={user.profile_picture_url} />
              <AvatarFallback>
                <User />
              </AvatarFallback>
            </Avatar>
          </ProfilePageRow>
          <ProfilePageRow label="My Farm">
            <Label className="text-lg">
              {userFarm.id === -1 ? (
                <Button
                  variant="link"
                  onClick={() => {
                    router.push(
                      `/${paths.farmer.root}/${paths.farmer.createFarm}`
                    );
                  }}
                >
                  Create A Farm
                </Button>
              ) : (
                <Button
                  variant="link"
                  onClick={() => {
                    router.push(`/${paths.farmer.root}`);
                  }}
                >
                  My Farm Account
                </Button>
              )}
            </Label>
          </ProfilePageRow>
        </div>
      ) : (
        <SignInMessage />
      )}
    </PageContainer>
  );
}
