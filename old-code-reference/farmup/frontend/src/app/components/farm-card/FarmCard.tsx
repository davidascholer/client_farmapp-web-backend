import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
  CardContent,
} from "@/ui/components/card/Card";
import { cn } from "@/ui/lib/utils";
import { ReactNode } from "react";
import FarmCardStoreButton from "./FarmCardStoreButton";
import { FarmProfileClientViewType, WeekdayServerType } from "@/shared/types";

const Hours = ({
  hours,
  className,
}: {
  hours: WeekdayServerType;
  className?: string;
}) => {
  if (hours == null) {
    return <span></span>;
  } else {
    const days = [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ];
    return (
      <div
        className={cn("text-sm w-full flex flex-col justify-center", className)}
      >
        <div className="flex flex-col xs:flex-row gap-x-3 mb-1 justify-center">
          <span>{days[0]}</span>
          <span>
            {hours.monday.open} - {hours.monday.close}
          </span>
        </div>
        <div className="flex flex-col xs:flex-row gap-x-3 mb-1 justify-center">
          <span>{days[1]}</span>
          <span>
            {hours.tuesday.open} - {hours.tuesday.close}
          </span>
        </div>
        <div className="flex flex-col xs:flex-row gap-x-3 mb-1 justify-center">
          <span>{days[2]}</span>
          <span>
            {hours.wednesday.open} - {hours.wednesday.close}
          </span>
        </div>
        <div className="flex flex-col xs:flex-row gap-x-3 mb-1 justify-center">
          <span>{days[3]}</span>
          <span>
            {hours.thursday.open} - {hours.thursday.close}
          </span>
        </div>
        <div className="flex flex-col xs:flex-row gap-x-3 mb-1 justify-center">
          <span>{days[4]}</span>
          <span>
            {hours.friday.open} - {hours.friday.close}
          </span>
        </div>
        <div className="flex flex-col xs:flex-row gap-x-3 mb-1 justify-center">
          <span>{days[5]}</span>
          <span>
            {hours.saturday.open} - {hours.saturday.close}
          </span>
        </div>
        <div className="flex flex-col xs:flex-row gap-x-3 mb-1 justify-center">
          <span>{days[6]}</span>
          <span>
            {hours.sunday.open} - {hours.sunday.close}
          </span>
        </div>
      </div>
    );
  }
};

const FarmCard = ({
  className,
  farm,
  farmButton = false,
  starButton,
}: {
  className?: string;
  farm: FarmProfileClientViewType;
  farmButton?: ReactNode;
  starButton?: ReactNode;
}) => {
  console.debug("FarmCard", farm);
  return (
    <Card className={cn("mb-4 p-1 bg-accent", className)}>
      {starButton ? (
        <div id="star-container" className="flex justify-end">
          {starButton}
        </div>
      ) : null}
      <div className="flex flex-col justify-center">
        <CardHeader className="text-center p-1">
          <div className="flex justify-center items-center w-ful">
            <img
              className="p-1 rounded-md w-16"
              src={farm.farm_type == 2 ? "/farmstand.svg" : "/farmstore.svg"}
            />
          </div>
          <CardTitle>{farm.name}</CardTitle>
        </CardHeader>
        <CardDescription>
          <div className="text-center">
            <div>{farm.location.address}</div>
          </div>
        </CardDescription>
        <CardContent className="text-center px-8 flex-1 flex justify-center items-center">
          <Hours hours={farm.hours} className="flex flex-col justify-center" />
        </CardContent>
      </div>
      <CardFooter className="flex justify-center">
        {farmButton ? <FarmCardStoreButton farmID={farm.id} /> : null}
      </CardFooter>
    </Card>
  );
};

export default FarmCard;
