// /* eslint-disable @typescript-eslint/no-explicit-any */

// /**
//  * All functions mock a database by storing data in local storage.
//  * This file is only accessed by the testAPI "server".
//  */
// import { ClientTransactionType } from "../types";
// import { APIUserType } from "./testAPITypes";

// /**
//  * Save a transaction to local storage
//  * @param id
//  * @param value
//  */
// export const saveTransactionToLocalStorageList = (
//   id: number,
//   value: ClientTransactionType
// ) => {
//   localStorage.setItem("transaction:" + id, JSON.stringify(value));
// };
// export const getAllTransactionsFromLocalStorage =
//   (): ClientTransactionType[] => {
//     const transactions: ClientTransactionType[] = [];
//     for (let i = 0; i < localStorage.length; i++) {
//       const key = localStorage.key(i);
//       if (key && key.startsWith("transaction:")) {
//         const transaction = localStorage.getItem(key);
//         if (transaction) transactions.push(JSON.parse(transaction));
//       }
//     }
//     return transactions;
//   };
// export const removeAllTransactionsFromLocalStorage = () => {
//   for (let i = 0; i < localStorage.length; i++) {
//     const key = localStorage.key(i);
//     if (key && key.startsWith("transaction:")) {
//       localStorage.removeItem(key);
//     }
//   }
// };

// type StorageType = "users" | "farms" | "transactions" | "farm-on-theme" | "user" | "notification-count" | "messages";
// /**
//  * Save an ambiguous item to local storage
//  * @param type key for the storage
//  * @param item object of any type
//  */
// export const saveToLocalStorage = async (type: StorageType, item: any) => {
//   let itemsString = await localStorage.getItem(type);
//   if (!itemsString) itemsString = "[]";
//   const items = JSON.parse(itemsString);
//   items.push(item);
//   localStorage.setItem(type, JSON.stringify(items));
// };

// /**
//  * Remove an ambiguous item from local storage
//  * @param type key for the storage
//  * @param item object of any type
//  */
// export const removeFromLocalStorage = (type: StorageType, item: any) => {
//   const itemsString = localStorage.getItem(type);
//   if (!itemsString) return;
//   const items = JSON.parse(itemsString);
//   const newItems: any[] = [];
//   items.map((i: any) => {
//     if (i !== item) newItems.push(i);
//   });
//   localStorage.setItem(type, JSON.stringify(newItems));
// };

// /**
//  * Get an ambiguous item from local storage
//  * @param type key for the storage
//  * @param item object of any type
//  */
// export const getFromLocalStorage = (type: StorageType, item: any): any => {
//   const itemsString = localStorage.getItem(type);
//   if (!itemsString) return null;
//   const items = JSON.parse(itemsString);
//   const returnItem = items.filter((i: any) => i === item)[0];
//   return returnItem ? returnItem : null;
// };

// /**
//  * Clear all local storage
//  */
// export const truncateLocalStorage = () => {
//   localStorage.clear();
// };

// /**
//  * Get all items from local storage with a given key
//  * @param type key for the storage
//  */
// export const getAllFromLocalStorage = (type: StorageType): any[] | null => {
//   const itemsString = localStorage.getItem(type);
//   if (!itemsString) return null;
//   const items = JSON.parse(itemsString);
//   return items;
// };

// /**
//  * Removes all items from local storage with a given key
//  * @param type key for the storage
//  */
// export const removeAllFromLocalStorage = (type: StorageType) => {
//   localStorage.removeItem(type);
// };

// /**
//  * Replaces all items from local storage with a given object
//  * @param type key for the storage
//  */
// export const replaceAllInLocalStorage = (type: StorageType, items: any[]) => {
//   localStorage.removeItem(type);
//   localStorage.setItem(type, JSON.stringify(items));
// };

// export const apiOnlyGetUserById = (id: number):APIUserType | null => {
//   const users = getAllFromLocalStorage("users");
//   if(!users) return null;
//   const user = users.find((u: APIUserType) => u.id === id);
//   if(!user) return null;
//   return user;
// }