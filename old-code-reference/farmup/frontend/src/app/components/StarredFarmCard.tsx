// baisc typescript component for the farm card

import FarmCard from "@/app/components/farm-card/FarmCard";
import StarButton from "@/app/components/StarButton";
import { useState } from "react";
import { isFavorite } from "../pages/map/utils";
import {
  ErrorResponseType,
  FarmProfileClientViewType,
  UserFarmonProfileType,
} from "@/shared/types";
import AppAlertDialog from "./AppAlertDialog";
import { useAppDispatch, useAppSelector } from "@/state/hooks";
import {
  addUserProfileSavedFarms,
  removeUserProfileSavedFarms,
} from "../api/controller/farmApi";
import { verifyUserSession } from "../api/util/util";
import { setUserSavedFarms } from "@/state/services/userSlice";
import { cn } from "@/ui/lib/utils";

const StarredFarmCard = ({
  farm,
  className,
}: {
  farm: FarmProfileClientViewType;
  className?: string;
}) => {
  const user = useAppSelector((state) => state.user);
  const [alert, setAlert] = useState<boolean>(false);
  const dispatch = useAppDispatch();
  const isFavorited = isFavorite(user.saved_farms, farm.id)

  const handleAddToFavorites = async (
    farmId: FarmProfileClientViewType["id"]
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
    const response = isFavorited
      ? await removeUserProfileSavedFarms({
          authToken,
          farm_id: farmId,
        })
      : await addUserProfileSavedFarms({
          authToken,
          farm_id: farmId,
        });

    if (!response.ok) {
      console.error((response as ErrorResponseType).error);
      return;
    }

    const newFarms = (response.data as UserFarmonProfileType).saved_farms;
    dispatch(setUserSavedFarms(newFarms));
  };

  if (!user) return null;

  return (
    <>
      {user.signedIn ? (
        <FarmCard
          className={cn(className)}
          farm={farm}
          farmButton={farm.farm_type === 1 || farm.farm_type === 2}
          starButton={
            farm.farm_type !== 1 &&
            farm.farm_type !== 2 ? null : isFavorited ? (
              <AppAlertDialog
                title="Remove Farm"
                open={alert}
                setOpen={setAlert}
                content={
                  "Are you sure you want to remove " +
                  farm.name +
                  " from your favorites?"
                }
                continueAction={() => {
                  handleAddToFavorites(farm.id);
                }}
              >
                <StarButton
                  isFilled={isFavorited}
                  size={42}
                  className="ml-auto mt-2 mr-4"
                  onClick={() => setAlert(true)}
                />
              </AppAlertDialog>
            ) : (
              <StarButton
                isFilled={isFavorited}
                size={42}
                className="ml-auto mt-2 mr-4"
                onClick={() => handleAddToFavorites(farm.id)}
              />
            )
          }
        />
      ) : (
        <FarmCard
          className={cn(className)}
          farm={farm}
          farmButton={farm.farm_type === 1 || farm.farm_type === 2}
          starButton={null}
        />
      )}
    </>
  );
};

export default StarredFarmCard;
