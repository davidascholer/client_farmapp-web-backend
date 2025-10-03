import React, { useEffect, useRef } from "react";
import { APIProvider, Map } from "@vis.gl/react-google-maps";

import {
  ErrorResponseType,
  FarmProfileClientViewType,
  FarmsResponseType,
  // GenericFarmProfileType,
} from "@/shared/types";
import Searchbar from "@/ui/components/searchbar/Searchbar";
import { AppToolbar } from "../../components/app-toolbar/AppToolbar";
import Markers from "./Markers";
import BottomDrawer from "./BottomDrawer";
import { ChevronDown } from "lucide-react";
import { getAllFarms } from "@/app/api/util/util";
import { useAppSelector } from "@/state/hooks";
import useForceDelay from "@/app/utils/hooks/useForceDelay";
import LoadingWithToolbar from "@/app/components/LoadingWithToolbar";
import ErrorBoundary from "@/app/components/ErrorBoundary";

type MenuItemsType = "All" | "Stands" | "Stores";
type FilterItemsType = "Open 24 hours";
const INITIAL_MENU_ITEMS: MenuItemsType[] = ["Stands", "Stores"];
const FILTER_ITEMS = ["Open 24 hours"];

export default function HomePage() {
  const user = useAppSelector((state) => state.user);
  const allFarms = useRef<FarmProfileClientViewType[]>([]);
  const paddingBottom = user.signedIn ? "pb-32" : "pb-16";
  const [error, setError] = React.useState<string | null>(null);
  const seattle = { lat: 47.6061, lng: -122.3328 };
  const [menuSelection, setMenuSelection] =
    React.useState<MenuItemsType>("All");
  const [filterSelection, setFilterSelection] = React.useState<
    FilterItemsType | ""
  >("");
  const [textSelection, setTextSelection] = React.useState<
    FilterItemsType | ""
  >("");

  const [filteredFarms, setFilteredFarms] = React.useState<
    FarmProfileClientViewType[]
  >([]);
  const loading = useForceDelay();

  useEffect(() => {
    const fetchFarms = async () => {
      const response = await getAllFarms();

      if (!response.ok)
        return setError((response as ErrorResponseType).error + "");

      const farmsFromResponse = (response as FarmsResponseType).data.farms;
      allFarms.current = farmsFromResponse;
      setFilteredFarms(farmsFromResponse);
    };
    fetchFarms();
  }, []);

  const handleMenuItemClicked = (menuItem: string) => {
    setMenuSelection(menuItem as MenuItemsType);
  };

  const handleSearchInputChanged = (searchInput: string) => {
    setTextSelection(searchInput as FilterItemsType);
  };

  const handleFilterClicked = (item: string) => {
    setFilterSelection(item as FilterItemsType);
  };

  /**
   * First, we handle the menu selection
   * Then, we handle the filter selection
   * Finally, we handle the text selection
   */

  const filterBySelection = (farmsToFilter: FarmProfileClientViewType[]) => {
    // Filter by filter selection
    switch (filterSelection) {
      case "Open 24 hours": {
        const newFarms: FarmProfileClientViewType[] = [];
        farmsToFilter.map((farm) => {
          if (
            farm?.hours?.monday?.open &&
            farm.hours.monday.open.includes("open") &&
            farm.hours.monday.close.includes("open") &&
            farm.hours.tuesday.open.includes("open") &&
            farm.hours.tuesday.close.includes("open") &&
            farm.hours.wednesday.open.includes("open") &&
            farm.hours.wednesday.close.includes("open") &&
            farm.hours.thursday.open.includes("open") &&
            farm.hours.thursday.close.includes("open") &&
            farm.hours.friday.open.includes("open") &&
            farm.hours.friday.close.includes("open") &&
            farm.hours.saturday.open.includes("open") &&
            farm.hours.saturday.close.includes("open") &&
            farm.hours.sunday.open.includes("open") &&
            farm.hours.sunday.close.includes("open")
          )
            newFarms.push(farm);
        });
        return newFarms;
      }
      default:
        return farmsToFilter;
    }
  };

  const filterByText = (farmsToFilter: FarmProfileClientViewType[]) => {
    if (textSelection === "") return farmsToFilter;
    // Filter by text selection
    return farmsToFilter.filter((farm) =>
      farm.name.toLowerCase().includes(textSelection.toLowerCase())
    );
  };

  const filterByMenu = (
    farmsToFilter: FarmProfileClientViewType[]
  ): FarmProfileClientViewType[] => {
    // Filter by menu selection
    switch (menuSelection) {
      case "All":
        return farmsToFilter;
      case "Stores":
        return farmsToFilter.filter(
          (farm) => farm.farm_type && farm.farm_type === 1
        );
      case "Stands":
        return farmsToFilter.filter(
          (farm) => farm.farm_type && farm.farm_type === 2
        );
      default:
        return farmsToFilter;
    }
  };

  useEffect(() => {
    let filteredFarms = filterBySelection(allFarms.current);
    filteredFarms = filterByText(filteredFarms);
    filteredFarms = filterByMenu(filteredFarms);
    setFilteredFarms(filteredFarms);
  }, [filterSelection, textSelection, menuSelection]);

  if (error) return <div>{error}</div>;

  if (loading) {
    return <LoadingWithToolbar />;
  }

  return (
    <ErrorBoundary>
      <APIProvider apiKey={import.meta.env.VITE_GOOGLE_KEY}>
        <div className="w-screen h-screen">
          <AppToolbar
            searchbar={
              <Searchbar
                className="flex-1"
                menuItems={INITIAL_MENU_ITEMS}
                filterItems={FILTER_ITEMS}
                onMenuItemSelected={handleMenuItemClicked}
                onFilterItemSelected={handleFilterClicked}
                onSearchInputChanged={handleSearchInputChanged}
                initialMenuSelection={"All"}
              />
            }
          >
            {/* padding bottom should be the height of the bottom nav and top nav togther */}
            <div className={"w-full h-full fixed " + paddingBottom}>
              <Map
                mapId={"DEMO_MAP_ID"}
                defaultCenter={seattle}
                defaultZoom={9}
                gestureHandling={"greedy"}
                style={{ background: "black" }}
              >
                <Markers farms={filteredFarms} defaultPosition={seattle} />
              </Map>
              <div className="flex justify-center content-end align-middle">
                <BottomDrawer
                  farms={filteredFarms}
                  triggerButton={
                    <div className="fixed left-4 top-[9rem] flex flex-col justify-center items-center">
                      <button className="flex flex-col justify-center items-center size-16 bg-accent p-4 rounded-full group">
                        <span className="text-sm text-primary font-medium">
                          list
                        </span>
                        <ChevronDown className="group-hover:rotate-180 translate-all duration-300 stroke-primary" />
                      </button>
                    </div>
                  }
                />
              </div>
            </div>
          </AppToolbar>
        </div>
      </APIProvider>
    </ErrorBoundary>
  );
}
