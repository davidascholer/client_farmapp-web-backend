"use client";
import { Label } from "@/ui/components/label/Label";
import { Switch } from "@/ui/components/switch/Switch";
import { SignInMessage } from "../../components/SignInMessage";
// import useAppToast from "@/app/utils/hooks/useAppToast";
import { useAppDispatch, useAppSelector } from "@/state/hooks";
import PageContainer from "../../components/PageContainer";
import { Separator } from "@/ui/components/separator/Separator";
import { ErrorResponseType, UserFarmonProfileType } from "@/lib/types";
import { verifyUserSession } from "../../api/util/util";
import { setUserSettings } from "../../api/controller/userApi";
import { replaceUserSettings } from "@/state/services/userSlice";

const SettingsPageRow = ({
  children,
  label,
}: {
  label: React.ReactNode;
  children: React.ReactNode;
}) => {
  return (
    <>
      <div className="flex justify-between items-center px-4 my-6">
        <Label className="text-lg">{label}</Label>
        {children}
      </div>
      <Separator className="m-2" />
    </>
  );
};

export default function SettingsPage() {
  const user = useAppSelector((state) => state.user);
  const dispatch = useAppDispatch();

  const handleUpdateTheme = async (
    themeMode: UserFarmonProfileType["settings"]["theme"]
  ) => {
    if (!user) return;

    const authTokenResponse = await verifyUserSession();
    if (!authTokenResponse.ok) {
      console.error("Please login to add farms to your favorites");
    }

    const authToken = (authTokenResponse as { authToken: string }).authToken;
    if (!authToken) {
      console.error("No auth token found");
      return;
    }
    const response = await setUserSettings({
      authToken,
      theme: themeMode,
    });

    if (!response.ok) {
      console.error((response as ErrorResponseType).error);
      return;
    }

    const data = response.data as UserFarmonProfileType;
    const newSettings = data.settings;
    dispatch(replaceUserSettings(newSettings));
  };

  return (
    <PageContainer>
      {user.signedIn ? (
        <div className="w-full py-4 px-8">
          {
            <SettingsPageRow
              label={
                (user.settings.theme === "light" ? "Light" : "Dark") + " Theme"
              }
            >
              <Switch
                id="settings-theme"
                checked={user.settings.theme === "dark"}
                onCheckedChange={() =>
                  handleUpdateTheme(
                    user.settings.theme === "dark" ? "light" : "dark"
                  )
                }
                aria-readonly
              />
            </SettingsPageRow>
          }
        </div>
      ) : (
        <SignInMessage />
      )}
    </PageContainer>
  );
}
