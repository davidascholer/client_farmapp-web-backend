import { cn } from "@/ui/lib/utils";
import {
  Toolbar,
  ToolbarAvatarDropdown,
  ToolbarAvatarLink,
  ToolbarBadge,
  ToolbarGroup,
} from "@/ui/components/toolbar/Toolbar";
import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { clientAccountPaths, farmerAccountPaths } from "@/lib/routerPahts";
import { useAppSelector } from "@/state/hooks";
import { RootState } from "@/state/store";
import { FarmNotificationType } from "@/lib/types";

type AppToolbarProps = {
  sidebarTrigger?: React.ReactNode;
  className?: string;
  searchbar?: React.ReactNode;
  back?: boolean;
  logo?: boolean;
  customItem?: React.ReactNode;
  children?: React.ReactNode;
};
interface User {
  profile_picture_url?: string;
  notifications: FarmNotificationType[];
  [key: string]: unknown;
}

interface Farm {
  id: number;
  [key: string]: unknown;
}

// Remove RootState interface, as it conflicts with the actual Redux state shape

export const AppToolbar = ({
  className,
  sidebarTrigger = null,
  searchbar,
  back = false,
  logo = false,
  customItem,
  children,
}: AppToolbarProps) => {
  const user: User = useAppSelector((state: RootState) => state.user);
  const farm: Farm = useAppSelector((state: RootState) => state.farm);
  const router = useRouter();
  const profileImageURL =
    user && typeof user.profile_picture_url === "string"
      ? user.profile_picture_url
      : "";
  const notificationCount = user.notifications.length;

  return (
    <div className="pt-8">
      <Toolbar
        className={cn(
          "w-screen fixed top-0 left-0 flex justify-between px-4 py-2 z-50 h-16 max-h-16 min-h-16",
          className
        )}
      >
        <ToolbarGroup className="gap-.5">
          {sidebarTrigger ? sidebarTrigger : null}
          {back && !sidebarTrigger ? (
            <button
              className="p-2 cursor-pointer hover-highlight rounded-full"
              onClick={() => router.back()}
            >
              <ChevronLeft />
            </button>
          ) : null}
          {logo ? (
            <button
              className="p-2 cursor-pointer hover-highlight rounded-full flex flex-col gap-1 justify-center items-center"
              onClick={() => router.push("/")}
            >
              <img src="/rabbit.svg" alt="DillFresh" className="size-xs" />
              <span className="text-xs ">DillFresh</span>
            </button>
          ) : null}
          {customItem ? customItem : null}
        </ToolbarGroup>
        <ToolbarGroup className="flex-1 justify-center">
          {searchbar}
        </ToolbarGroup>
        <ToolbarGroup>
          <ToolbarBadge
            count={notificationCount}
            href="/notifications"
            iconSize={24}
          />
          {clientAccountPaths ? (
            <ToolbarAvatarDropdown
              imageSrc={profileImageURL}
              paths={farm.id === -1 ? clientAccountPaths : farmerAccountPaths}
            />
          ) : (
            <ToolbarAvatarLink imageSrc={profileImageURL} href="/account" />
          )}
        </ToolbarGroup>
      </Toolbar>
      {children}
    </div>
  );
};
