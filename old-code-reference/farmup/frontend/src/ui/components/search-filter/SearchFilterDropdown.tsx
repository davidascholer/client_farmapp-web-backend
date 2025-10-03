import React from "react";
import { ChevronDown } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../dropdown-menu/DropdownMenu";
import { cn } from "@/ui/lib/utils";

interface SearchFilterDropdownProps {
  filterItems: string[];
  filterItemSelected: (filterItem: string) => void;
  className?: string;
  triggerClassName?: string;
  triggerTitle?: string;
  menuLabel?: string | null;
}

export const SearchFilterDropdown: React.FC<SearchFilterDropdownProps> = ({
  filterItems,
  triggerTitle = "Filter",
  menuLabel,
  className,
  triggerClassName,
  filterItemSelected,
}) => {
  const [currentSelection, setCurrentSelection] = React.useState<string>("");

  const handleFilterItemSelected = (filterItem: string) => {
    if (filterItem === currentSelection) {
      setCurrentSelection("");
      filterItemSelected("");
    } else {
      setCurrentSelection(filterItem);
      filterItemSelected(filterItem);
    }
  };

  return (
    <div
      className={cn(
        "h-10 items-stretch bg-accent rounded-xl flex outline-none focus-visible:ring-0",
        className
      )}
    >
      <DropdownMenu>
        <DropdownMenuTrigger
          data-dropdown-toggle="dropdown"
          className={cn(
            "bg-inherit rounded-xl px-4 shrink-0 inline-flex items-center text-sm font-medium text-center focus-visible:ring-0",
            triggerClassName
          )}
        >
          <span className="mr-1">{triggerTitle}</span>
          <ChevronDown />
        </DropdownMenuTrigger>
        <DropdownMenuContent className="bg-accent">
          {menuLabel ? (
            <>
              <DropdownMenuLabel>{menuLabel}</DropdownMenuLabel>
              <DropdownMenuSeparator />
            </>
          ) : null}
          {filterItems.map((filterItem, key) => (
            <DropdownMenuCheckboxItem
              key={key}
              className="cursor-pointer hover:bg-primary focus:bg-primary"
              checked={currentSelection === filterItem}
              onCheckedChange={() => handleFilterItemSelected(filterItem)}
            >
              {filterItem}
            </DropdownMenuCheckboxItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};
