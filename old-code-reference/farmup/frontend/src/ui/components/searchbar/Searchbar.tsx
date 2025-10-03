import React from "react";
import { Search, LoaderCircle } from "lucide-react";

import { InputAlt } from "../input/Input";
import { Button } from "../button/Button";
import { cn } from "../../lib/utils";
import { SearchFilterDropdown } from "../search-filter/SearchFilterDropdown";
import { SearchCategoryDropdown } from "../search-category/SearchCategoryDropdown";

interface SearchbarProps {
  //   placeholder?: string;
  //   onSearch: (query: string) => void;
  menuItems?: string[];
  filterItems?: string[];
  onFilterItemSelected?: (filterItem: string) => void;
  onMenuItemSelected?: (menuItem: string) => void;
  onSearchInputChanged?: (searchInpu: string) => void;
  className?: string;
  initialMenuSelection?: string;
  menuLabel?: string | null;
}

const Searchbar: React.FC<SearchbarProps> = ({
  menuItems,
  filterItems,
  className,
  initialMenuSelection,
  menuLabel,
  onMenuItemSelected = (menuItem: string) =>
    console.log("menuItemSelected", menuItem),
  onFilterItemSelected = (filterItem: string) =>
    console.log("filterItem selected from Searchbar", filterItem),
  onSearchInputChanged = (menuInput: string) =>
    console.log("menu input text changed in Searchbar", menuInput),
}) => {
  // For search input changed
  const [, startTextChangeTransition] = React.useTransition();
  const [searchInput, setSearchInputValue] = React.useState("");

  // for search input value entered (independent of searchInput state)
  const [searchInputHistory, formAction, formActionPending] =
    React.useActionState(
      async (previousState: FormDataEntryValue | null, formData: FormData) => {
        const newInput = formData.get("searchInput");
        addOptimisticHistoryItem(newInput + "");
        await new Promise((resolve) => setTimeout(resolve, 2000));
        // Reset the form data for controlled inputs
        setSearchInputValue("");
        return previousState
          ? `${previousState}` + " : " + `${newInput}`
          : newInput;
      },
      ""
    );

  // Use optimistic updates for history items
  const [, addOptimisticHistoryItem] = React.useOptimistic(
    `${searchInputHistory}`,
    (currentHistoryItems: string, newHistoryItem: string) => {
      return currentHistoryItems + " | " + newHistoryItem;
    }
  );

  const handleSearchTextChanged = (searchText: string) => {
    startTextChangeTransition(() => {
      setSearchInputValue(searchText);
      if (onSearchInputChanged) onSearchInputChanged(searchText);
    });
  };

  React.useEffect(() => {
    console.warn("Searchbar allHistoryItems no function applied", searchInputHistory);
  }, [searchInputHistory]);

  return (
    <form
      action={formAction}
      className={cn("flex-1 mx-auto justify-center flex gap-2", className)}
    >
      <div className="flex h-10 items-stretch bg-accent rounded-xl max-w-lg w-full">
        {menuItems ? (
          <div
            id="dropdown-menu-container"
            className="flex items-stretch"
          >
            <SearchCategoryDropdown
              categoryItems={menuItems}
              categoryItemSelected={onMenuItemSelected}
              initialSelection={initialMenuSelection}
              menuLabel={menuLabel}
            />
          </div>
        ) : null}

        <InputAlt
          type="search"
          name="searchInput"
          disabled={formActionPending}
          searchInputValue={searchInput}
          onInputChanged={handleSearchTextChanged}
          placeholder="Search"
          className="rounded-none bg-inherit border-none h-full px-4 font-medium border-transparent focus-visible:ring-0 hover-highlight"
        />
        <Button
          type="submit"
          disabled={formActionPending}
          variant="ghost"
          className="bg-inherit h-full border-none rounded-none rounded-r-xl shrink-0 inline-flex items-center py-2.5 px-4 text-sm font-medium text-center hover:bg-black hover:bg-opacity-10"
        >
          {formActionPending ? <LoaderCircle /> : <Search />}
        </Button>
      </div>
      {filterItems ? (
        <SearchFilterDropdown
          filterItems={filterItems}
          filterItemSelected={onFilterItemSelected}
          className="hidden xs:flex"
          triggerClassName="hover-highlight flex"
        />
      ) : null}
    </form>
  );
};

export default Searchbar;
