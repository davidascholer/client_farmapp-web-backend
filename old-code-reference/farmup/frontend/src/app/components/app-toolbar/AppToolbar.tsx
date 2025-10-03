import { cn } from "@/ui/lib/utils";
import {
  Toolbar,
  ToolbarAvatarDropdown,
  ToolbarAvatarLink,
  ToolbarBadge,
  ToolbarGroup,
} from "@/ui/components/toolbar/Toolbar";
import { farmerAccountPaths, clientAccountPaths } from "@/app/router/RouterPaths";
import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "@/state/hooks";

type AppToolbarProps = {
  sidebarTrigger?: React.ReactNode;
  className?: string;
  searchbar?: React.ReactNode;
  back?: boolean;
  logo?: boolean;
  customItem?: React.ReactNode;
  children?: React.ReactNode;
};

export const AppToolbar = ({
  className,
  sidebarTrigger = null,
  searchbar,
  back = false,
  logo = false,
  customItem,
  children,
}: AppToolbarProps) => {
  const user = useAppSelector((state) => state.user);
  const farm = useAppSelector((state) => state.farm);
  const navigate = useNavigate();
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
              onClick={() => navigate(-1)}
            >
              <ChevronLeft />
            </button>
          ) : null}
          {logo ? (
            <button
              className="p-2 cursor-pointer hover-highlight rounded-full flex flex-col gap-1 justify-center items-center"
              onClick={() => navigate("/")}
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
