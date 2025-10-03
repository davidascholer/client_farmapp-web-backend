import AppNavbar from "./app-navbar/AppNavbar";
import { AppToolbar } from "./app-toolbar/AppToolbar";
import { Outlet } from "react-router-dom";

export const AppNav = () => {
  return (
    <>
      <AppToolbar />
      <main className="m-0 p-0 w-full">
        <Outlet />
      </main>
      <AppNavbar />
    </>
  );
};
