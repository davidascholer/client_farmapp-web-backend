import RouterManager from "@/app/router/RouterManager";
import Routes from "@/app/router/Routes";
import AppThemeProvider from "@/ui/theme/AppThemeProvider";
import useSignInOnFocus from "./utils/hooks/useSignInOnFocus";
import { Toaster } from "@/ui/components/sonner/Sonner";
import { DOMAIN } from "@/shared/constants";
import { useAppSelector } from "@/state/hooks";

function App() {
  const user = useAppSelector((state) => state.user);
  const theme = user.settings.theme || "dark";
  useSignInOnFocus();

  return (
    <AppThemeProvider defaultTheme={theme} storageKey={`${DOMAIN}-theme`}>
      <RouterManager>
        <Routes />
        <Toaster />
      </RouterManager>
    </AppThemeProvider>
  );
}

export default App;
