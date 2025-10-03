/*
Include the title, url, and icon for each route that is displayed in the navigation bar.
*/
import { ForwardRefExoticComponent, RefAttributes } from "react";
import {
  Map,
  Mail,
  Carrot,
  LucideProps,
  User,
  Rabbit,
  Settings,
} from "lucide-react";

import paths from "./paths";

export type RouterPathsType = {
  title: string;
  url: string;
  icon?: ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>
  >;
};

export const routerPaths: RouterPathsType[] = [
  {
    title: "Map",
    url: `/${paths.home}`,
    icon: Map,
  },
  {
    title: "Saved Farms",
    url: `/${paths.savedFarms}`,
    icon: Carrot,
  },
  {
    title: "Messages",
    url: `/${paths.messages}`,
    icon: Mail,
  },
  {
    title: "My Farm",
    url: `/${paths.farmer.root}`,
    icon: Rabbit,
  },
];

export const clientAccountPaths: RouterPathsType[] = [
  {
    title: "Account",
    url: `/${paths.account}`,
    icon: User,
  },
  {
    title: "Settings",
    url: `/${paths.settings}`,
    icon: Settings,
  },
];
export const farmerAccountPaths: RouterPathsType[] = [
  ...clientAccountPaths,
  {
    title: "My Farm",
    url: `/${paths.farmer.root}`,
    icon: Rabbit,
  },
];
