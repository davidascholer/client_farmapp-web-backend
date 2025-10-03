import { FarmProfileClientViewType, UserFarmonProfileType } from "@/lib/types";

export const isFavorite = (
  userFarms: UserFarmonProfileType["saved_farms"],
  farmId: FarmProfileClientViewType["id"]
): boolean => {
  if (!userFarms) return false;
  return userFarms.includes(farmId) || false;
};
