import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
import { TransactionProductType } from "./types";

export const truncatedString = (origString: string, maxLength: number) => {
  if (origString.length <= maxLength) return origString;
  return origString.substring(0, maxLength) + "...";
};

export const truncatedStrings = (origString: string, maxLength: number) => {
  const words = origString.split(" ");
  let returnString = "";
  words.map((word) => {
    const trancatedString = truncatedString(word, maxLength);
    returnString += trancatedString + " ";
  });
  return returnString;
};

export const formatFloat = (num: number, power: number) => {
  if (typeof num !== "number") {
    console.error('"num" is not a number');
    return -1;}
  return parseFloat(num.toFixed(power));
};

export const formatNumberToPrice = (num: number): string => {
  if(typeof num !== "number") return "$0.00";
  return "$" + num.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, "$&,");
};

export const formatObjectListToUrlParams = (
  productOrders: TransactionProductType[] | null
) => {
  if (!productOrders) return "";
  let returnString = "";
  productOrders.map((productOrder) => {
    returnString +=
      productOrder.product_name + "=" + productOrder.quantity + "&";
  });
  return returnString;
};

type FormatParamsType = { [k: string]: string };
export const formatParamsObj = (
  params: FormatParamsType[]
): TransactionProductType[] => {
  const returnParams: TransactionProductType[] = [];
  params.map((param) => {
    const parsedValue = parseInt(param.value);
    if (typeof parsedValue === "number" && parsedValue > 0)
      returnParams.push({ product_name: param.key, quantity: parsedValue });
  });
  return returnParams;
};

export const formatUTCDateToLocal = (UTCDate: string) => {
  const date = new Date(UTCDate);
  // Request a weekday along with a long date
  const options: Intl.DateTimeFormatOptions = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
  };

  return date.toLocaleString("en-US", options);
};

export const capitalizeFirstLetter = (str: string) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

// /**
//  * Handles extracting notifications from froms on the client side
//  * @param list of farms
//  * @returns a list of notifications
//  */
// export const filterNotificationsFromFarms = (
//   farmList: FarmProfileTypeFarmView[]
// ): UserNotificationType[] => {
//   // If the farm list is empty, return an empty array
//   if (farmList.length === 0) return [];

//   // Create an array of objects containing the farmID and the notifications
//   const returnNotifications: UserNotificationType[] = [];
//   farmList.map((farm) => {
//     console.debug("farm", farm);
//     // If the farm has no notifications or notifications do not exists, do not add anything
//     if (!farm.notifications || !farm.notifications.length) return;
//     // Iterate through the updated farm list and push the notifications to the return array
//     returnNotifications.push({
//       farmID: farm.id,
//       notifications: farm.notifications,
//     });
//   });

//   return returnNotifications;
// };

// export const updateNotifications = async (user: FarmonUserType) => {
//   const userFarmIDs = user.savedFarms;
//   console.debug("userFarmIDs", userFarmIDs);
//   if (!userFarmIDs) return;
//   const response = await getFarmsByIds({ ids: userFarmIDs });
//   const userFarms = (response as FarmsResponseType).data.farms;
//   console.debug("userFarms", userFarms);
//   if (!userFarms) return;
//   const farmNotifications = filterNotificationsFromFarms(userFarms);
//   console.debug("farmNotifications", farmNotifications);
// };

type StorageType =
  | "users"
  | "farms"
  | "transactions"
  | "farm-on-theme"
  | "user"
  | "notification-count"
  | "messages";
/**
 * Save an ambiguous item to local storage
 * @param type key for the storage
 * @param item object of any type
 */
export const saveToLocalStorage = async (type: StorageType, item: unknown) => {
  let itemsString = await localStorage.getItem(type);
  if (!itemsString) itemsString = "[]";
  const items = JSON.parse(itemsString);
  items.push(item);
  localStorage.setItem(type, JSON.stringify(items));
};

/**
 * Remove an ambiguous item from local storage
 * @param type key for the storage
 * @param item object of any type
 */
export const removeFromLocalStorage = (type: StorageType, item: unknown) => {
  const itemsString = localStorage.getItem(type);
  if (!itemsString) return;
  const items = JSON.parse(itemsString);
  const newItems: unknown[] = [];
  items.map((i: unknown) => {
    if (i !== item) newItems.push(i);
  });
  localStorage.setItem(type, JSON.stringify(newItems));
};

/**
 * Get an ambiguous item from local storage
 * @param type key for the storage
 * @param item object of any type
 */
export const getFromLocalStorage = (
  type: StorageType,
  item: unknown
): unknown => {
  const itemsString = localStorage.getItem(type);
  if (!itemsString) return null;
  const items = JSON.parse(itemsString);
  const returnItem = items.filter((i: unknown) => i === item)[0];
  return returnItem ? returnItem : null;
};
