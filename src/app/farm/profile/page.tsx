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
import PageContainer from "@/components/PageContainer";
import { SignInMessage } from "@/components/SignInMessage";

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

export default function FarmProfilePage() {
  const user = useAppSelector((state) => state.user);

  return (
    <PageContainer>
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
        </div>
      ) : (
        <SignInMessage />
      )}
    </PageContainer>
  );
}
