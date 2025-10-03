// /**
//  * Utility functions that only exist on the server.
//  */
// import { DiscountType, FarmClientType } from "@/app/api/util/types";
// import {
//   ClientTransactionType,
//   FarmonUserType,
//   ProductOrderType,
// } from "../types";
// import {
//   APIDiscountTransactionType,
//   FarmProfileTypeFarmView,
//   APIProductTransactionType,
//   APIUserType,
// } from "./testAPITypes";

// export const formatFloat = (num: number, power: number) => {
//   return parseFloat(num.toFixed(power));
// };

// export const createProductTransactionSummary = async (
//   farm: FarmProfileTypeFarmView,
//   orderProducts: ProductOrderType[]
// ): Promise<APIProductTransactionType[]> => {
//   const productSummary: APIProductTransactionType[] = [];

//   orderProducts.map((product) => {
//     // Find the corresponding product in the farm
//     const farmProduct = farm.products.find(
//       (farmProduct) =>
//         farmProduct.name.toLowerCase() === product.name.toLowerCase()
//     );
//     // Extract the price per unit from the farm product
//     if (!farmProduct) return null;
//     productSummary.push({
//       name: farmProduct.name,
//       pricePerUnit: farmProduct.pricePerUnit,
//       unit: farmProduct.unit,
//       quantity: product.quantity,
//     });
//   });

//   return productSummary;
// };

// export const createDiscountTransactionSummary = async (
//   farm: FarmProfileTypeFarmView,
//   orderProducts: APIProductTransactionType[],
//   discountCode: string
// ): Promise<APIDiscountTransactionType | undefined> => {
//   // Verify and get the discount object that matches the discount code of the farm.
//   const discountDict: DiscountType | null = await getFarmDiscountFromCode(
//     farm,
//     discountCode
//   );

//   console.debug(
//     "Todo: In createDiscountTransactionSummary, create discountExpired feature."
//   );
//   const discountExpired = false; //discountDict?.expiration < new Date().toISOString();
//   if (!discountDict || discountExpired) return undefined;

//   let percentage = 0;
//   switch (discountDict.discountCode) {
//     case "":
//       break;
//     case "SAVE10":
//       percentage = discountDict.discountPercentage;
//       break;
//     case "SAVE15":
//       percentage = discountDict.discountPercentage;
//       break;
//     default:
//       break;
//   }

//   // calculate the total before discount
//   const orderTotal = getOrderTotal(orderProducts);
//   const discountTotal = formatFloat(orderTotal * percentage, 2);
//   const totalAfterDiscount = formatFloat(orderTotal * (1 - percentage), 2);

//   return {
//     discountCode: discountDict.discountCode,
//     discountPercentage: percentage,
//     expiration: "",
//     discountMessage: "",
//     discountTotal,
//     totalAfterDiscount,
//   };
// };

// export const getOrderTotal = (
//   orderProducts: ProductOrderType[]
// ): number => {
//   let orderTotal: number = 0;
//   orderProducts.map((product) => {
//     orderTotal += product.pricePerUnit * product.quantity;
//   });
//   orderTotal = formatFloat(orderTotal, 2);
//   return orderTotal;
// };

// const getFarmDiscountFromCode = async (
//   farm: FarmProfileTypeFarmView,
//   discountCode: string
// ): Promise<DiscountType | null> => {
//   const discountObj = await farm.discounts?.find(
//     (discount) => discount.discountCode === discountCode
//   );
//   if (!discountObj) return null;
//   return discountObj;
// };

// export const filterFarmFromFarmId = async (
//   farmId: number,
//   farms: FarmProfileTypeFarmView[]
// ): Promise<FarmProfileTypeFarmView | undefined> => {
//   const farm = farms.find((farm) => farm.id === farmId);
//   return farm;
// };

// export const filterFarmsFromFarmIds = async (
//   farmIds: FarmProfileTypeFarmView["id"][],
//   farms: FarmProfileTypeFarmView[]
// ): Promise<FarmProfileTypeFarmView[] | undefined> => {
//   const returnFarms: FarmProfileTypeFarmView[] = [];
//   farmIds.map((farmId) => {
//     const farm = farms.find((farm) => farm.id === farmId);
//     if (farm) returnFarms.push(farm);
//   });
//   return returnFarms;
// };

// export const createRandomId = () => {
//   return Math.floor(Math.random() * 1000000000);
// };

// export const mutateAPIFarmToClientFarm = (
//   farm: FarmProfileTypeFarmView
// ): FarmClientType => {
//   return {
//     id: farm.id,
//     name: farm.name,
//     type: farm.type,
//     products: farm.products,
//     location: farm.location,
//     hours: farm.hours,
//     description: farm.description,
//     notifications: farm.notifications,
//     paymentMethods: farm.paymentMethods,
//     phone: farm.phone,
//     // imageURLs: farm.imageURLs,
//   };
// };

// export const mutateAPITransactionToClientTransaction = (
//   transactions: ClientTransactionType
// ): ClientTransactionType => {
//   return {
//     id: transactions.id,
//     farmID: transactions.farmID,
//     clientID: transactions.clientID,
//     date: transactions.date,
//     products: transactions.products,
//     discount: transactions.discount,
//     message: transactions.message,
//     paymentMethod: transactions.paymentMethod,
//     total: transactions.total,
//   };
// };

// export const mutateAPIUserToClientUser = (
//   user: APIUserType
// ): FarmonUserType => {
//   return {
//     id: user.id,
//     email: user.email,
//     settings: user.settings,
//     profileURL: user.profileURL,
//   };
// };

// export const createUTCDate = () => {
//   const date = new Date();
//   const now_utc = Date.UTC(
//     date.getUTCFullYear(),
//     date.getUTCMonth(),
//     date.getUTCDate(),
//     date.getUTCHours(),
//     date.getUTCMinutes(),
//     date.getUTCSeconds()
//   );

//   return new Date(now_utc).toUTCString();
// };
