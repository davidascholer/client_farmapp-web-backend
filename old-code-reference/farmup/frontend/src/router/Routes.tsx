import { Routes as AppRoutes, Route } from "react-router-dom";

import paths from "./paths";
import Home from "../pages/map/HomePage";
import SignUp from "../pages/auth/SignUpPage";
import SignIn from "../pages/auth/SignInPage";
import NotFound from "../pages/NotFound";
import AccountPage from "../pages/AccountPage";
import TransactionsPage from "../pages/transactions-page/TransactionsPage";
import SettingsPage from "../pages/SettingsPage";
import FarmProfilePage from "../pages/FarmProfilePage";
import UserProfilePage from "../pages/UserProfilePage";
import MessagesPage from "../pages/MessagesPage";
import NotificationsPage from "../pages/NotifcationsPage";
import SavedFarmsPage from "../pages/SavedFarmsPage";
import FarmPage from "../pages/farm-page/FarmPage";
import CheckoutPage from "../pages/checkout-page/CheckoutPage";
import PostPurchasePage from "../pages/PostPurchasePage";
import TermsOfService from "../pages/TermsOfService";
import PrivacyPolicy from "../pages/PrivacyPolicy";
import VerifyCode from "../pages/auth/VerifyCode";
import TokenSentPage from "../pages/auth/TokenSentPage";
import VerifyToken from "../pages/auth/VerifyToken";
import ForgotPasswordPage from "../pages/auth/ForgotPasswordPage";
import ResetPasswordPage from "../pages/auth/ResetPasswordPage";
import { AppNav } from "../components/AppNav";
import EditFarmPage from "../pages/EditFarmPage";
import CreateFarmPage from "../pages/CreateFarmPage";
import FarmAccountPage from "../pages/FarmAccountPage";
import FarmTransactionsPage from "../pages/transactions-page/FarmTransactionsPage";
import FarmProductsPage from "../pages/FarmProductsPage";

function Routes() {
  return (
    <AppRoutes>
      {/* Route in this section have access to the navbar */}
      <Route element={<AppNav />}>
        <Route index element={<Home />} />
        {/* Route in this section have access to the shared auth components */}
        <Route path={paths.messages} element={<MessagesPage />} />
        <Route path={paths.savedFarms} element={<SavedFarmsPage />} />
        <Route path={paths.farmer.root} element={<FarmAccountPage />} />
      </Route>
      <Route path={paths.userProfile} element={<UserProfilePage />} />
      <Route path={paths.farmer.root}>
        <Route index element={<FarmAccountPage />} />
        <Route path={paths.farmer.farmProfile} element={<FarmProfilePage />} />
        <Route path={paths.farmer.createFarm} element={<CreateFarmPage />} />
        <Route path={paths.farmer.editFarm} element={<EditFarmPage />} />
        <Route path={paths.farmer.farmTransactions} element={<FarmTransactionsPage />} />
        <Route path={paths.farmer.farmProducts} element={<FarmProductsPage />} />
      </Route>
      <Route path={paths.auth.root}>
        <Route index element={<SignIn />} />
        <Route path={paths.auth.signUp} element={<SignUp />} />
        <Route
          path={paths.auth.resetPassword}
          element={<ResetPasswordPage />}
        />
        <Route
          path={paths.auth.forgotPassword}
          element={<ForgotPasswordPage />}
        />
        <Route path={paths.auth.verifyToken+"/:token"} element={<VerifyToken />} />
        <Route path={paths.auth.tokenSent} element={<TokenSentPage />} />
      </Route>
      <Route path={paths.auth.verifyCode+"/:code"} element={<VerifyCode />} />
      <Route path={paths.notifications} element={<NotificationsPage />} />
      <Route path={paths.account} element={<AccountPage />} />
      <Route path={paths.settings} element={<SettingsPage />} />
      <Route path={paths.checkout+"/:id"} element={<CheckoutPage />} />
      <Route path={paths.transactions} element={<TransactionsPage />} />
      <Route path={paths.farm+"/:id"} element={<FarmPage />} />
      <Route path={paths.postPurchase+"/:id"} element={<PostPurchasePage />} />
      <Route path={paths.privacyPolicy} element={<PrivacyPolicy />} />
      <Route path={paths.termsOfService} element={<TermsOfService />} />
      <Route path="*" element={<NotFound />} />
    </AppRoutes>
  );
}

export default Routes;
