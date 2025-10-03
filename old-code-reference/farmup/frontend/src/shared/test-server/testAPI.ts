// /**
//  * Mock server API functions for testing.
//  */
// import { FarmProfileClientViewType } from "@/app/api/util/types";
// import {
//   ClientTransactionType,
//   ErrorResponseType,
//   FarmResponseType,
//   FarmsResponseType,
//   TransactionResponseType,
//   TransactionsResponseType,
//   GetTransactionRequestType,
//   PostTransactionRequestType,
//   AppResponseType,
//   UserResponseType,
//   UserNotificationType,
//   MessageType,
//   UserMessageReturnType,
//   FarmonUserType,
// } from "../types";
// import {
//   APIDiscountTransactionType,
//   FarmProfileTypeFarmView,
//   APIProductTransactionType,
//   APIUserType,
// } from "./testAPITypes";
// import {
//   createDiscountTransactionSummary,
//   createProductTransactionSummary,
//   createRandomId,
//   createUTCDate,
//   filterFarmFromFarmId,
//   filterFarmsFromFarmIds,
//   getOrderTotal,
//   mutateAPIFarmToClientFarm,
//   mutateAPITransactionToClientTransaction,
// } from "./testAPIUtility";

// import {
//   apiOnlyGetUserById,
//   getAllFromLocalStorage,
//   replaceAllInLocalStorage,
//   saveToLocalStorage,
// } from "./testDBUtility";

// export const apiGetFarmById = async ({
//   id,
// }: {
//   id: number;
// }): Promise<FarmResponseType | ErrorResponseType> => {
//   const farms: FarmProfileTypeFarmView[] | null = await getAllFromLocalStorage("farms");
//   if (!farms)
//     return { status: 400, ok: false, data: { message: "farms not found" } };

//   const farm = await filterFarmFromFarmId(id, farms);
//   if (!farm)
//     return {
//       status: 400,
//       ok: false,
//       data: { message: "farm not found" },
//     };

//   const returnFarm: FarmProfileClientViewType = mutateAPIFarmToClientFarm(farm);

//   return {
//     status: 200,
//     ok: true,
//     data: {
//       farm: returnFarm,
//       message: "farm found successfully",
//     },
//   };
// };

// export const apiGetFarmsByIds = async ({
//   ids,
// }: {
//   ids: number[];
// }): Promise<FarmsResponseType | ErrorResponseType> => {
//   const farms: FarmProfileTypeFarmView[] | null = await getAllFromLocalStorage("farms");
//   if (!farms)
//     return { status: 400, ok: false, data: { message: "farms not found" } };

//   const filteredFarms = await filterFarmsFromFarmIds(ids, farms);
//   if (!filteredFarms)
//     return {
//       status: 400,
//       ok: false,
//       data: { message: "farm not found" },
//     };

//   const returnFarms: FarmProfileClientViewType[] = filteredFarms.map((farm) =>
//     mutateAPIFarmToClientFarm(farm)
//   );

//   return {
//     status: 200,
//     ok: true,
//     data: {
//       farms: returnFarms,
//       message: "farms found successfully",
//     },
//   };
// };

// /**
//  * Create an order summary for a client. An RPC as well as a utility function.
//  * Note: This return object is volatile and does not post the order to the database i.e. it is temporary.
//  * @param request farmID, products, discountCode
//  * @returns a transaction object with a discount object, product summary, and total
//  */
// export const apiCreateOrderTransaction = async (
//   request: GetTransactionRequestType
// ): Promise<TransactionResponseType | ErrorResponseType> => {
//   const errMsg = "Invalid request.";

//   const farms: FarmProfileTypeFarmView[] | null = await getAllFromLocalStorage("farms");
//   if (!farms)
//     return { status: 400, ok: false, data: { message: "farms not found" } };

//   // Get the farm
//   const farm: FarmProfileTypeFarmView | undefined = await filterFarmFromFarmId(
//     request.farmID,
//     farms
//   );

//   if (!farm)
//     return {
//       status: 404,
//       ok: false,
//       data: {
//         message: errMsg,
//       },
//     };

//   // Create a product summary from the farm and the products
//   const productOrders: APIProductTransactionType[] =
//     await createProductTransactionSummary(farm, request.productOrders);

//   if (!productOrders)
//     return {
//       status: 400,
//       ok: false,
//       data: {
//         message: errMsg,
//       },
//     };

//   // Create a discount summary from the farm and the product summary
//   let discountSummary: APIDiscountTransactionType | undefined = undefined;
//   if (request.discountCode) {
//     discountSummary = await createDiscountTransactionSummary(
//       farm,
//       productOrders,
//       request.discountCode
//     );

//     if (!discountSummary)
//       return {
//         status: 400,
//         ok: false,
//         data: {
//           message: "discount code is invalid",
//         },
//       };
//   }

//   const orderTotal = getOrderTotal(productOrders);
//   const clientID: number | undefined = request.clientID ?? undefined;
//   const date = createUTCDate();
//   const transaction: ClientTransactionType = {
//     id: null,
//     farmID: request.farmID,
//     clientID: clientID,
//     products: productOrders,
//     date: date,
//     total: orderTotal,
//     discount: discountSummary,
//     paymentMethod: "",
//     message: "transaction fetched successfully",
//   };

//   return {
//     status: 200,
//     ok: true,
//     data: {
//       transaction: transaction,
//     },
//   };
// };

// /**
//  * Create an order transaction and post an order to the database
//  * @param request farmID, products, discountCode
//  * @returns a transaction object with a discount object, product summary, and total
//  */
// export const apiPostOrderTransaction = async (
//   request: PostTransactionRequestType
// ): Promise<TransactionResponseType | ErrorResponseType> => {
//   // Make sure the request matches the APIOrderType
//   if (!request.farmID || !request.productOrders || !request.paymentMethod)
//     return {
//       status: 400,
//       ok: false,
//       data: { message: "invalid request" },
//     };

//   // Get the transaction from the database
//   const response: TransactionResponseType | ErrorResponseType =
//     await apiCreateOrderTransaction(request);
//   if (!response.ok) return response as ErrorResponseType;
//   const transaction = (response as TransactionResponseType).data.transaction;

//   // Get the farm information from the db
//   const farms: FarmProfileTypeFarmView[] | null = await getAllFromLocalStorage("farms");
//   if (!farms)
//     return { status: 400, ok: false, data: { message: "farms not found" } };
//   const farm: FarmProfileTypeFarmView | undefined = await filterFarmFromFarmId(
//     request.farmID,
//     farms
//   );
//   // Ensure the farm exists
//   if (!farm)
//     return {
//       status: 404,
//       ok: false,
//       data: {
//         message: "farm not found",
//       },
//     };
//   // Ensure the farm code is valid and matches the farmID's code
//   if (farm.code !== request.farmCode)
//     return {
//       status: 400,
//       ok: false,
//       data: { message: "farm code is invalid" },
//     };

//   // Make sure none of the products are out of stock
//   let outOfStock: boolean = false;
//   let productOutOfStock: string = "";
//   const farmProducts = farm.products;
//   transaction.products.map((product) => {
//     const farmProduct = farmProducts.find(
//       (farmProduct) => farmProduct.name === product.name
//     );
//     if (farmProduct && farmProduct.quantityInStock < product.quantity) {
//       productOutOfStock = product.name;
//       outOfStock = true;
//     }
//   });

//   if (outOfStock)
//     return {
//       status: 400,
//       ok: false,
//       data: { message: `${productOutOfStock} out of stock` },
//     };

//   // Create the order transaction
//   const orderTotal = getOrderTotal(transaction.products);
//   const orderTransaction: ClientTransactionType = {
//     id: createRandomId(),
//     farmID: request.farmID,
//     clientID: request.clientID ?? undefined,
//     products: transaction.products,
//     date: transaction.date,
//     total: orderTotal,
//     discount: transaction.discount,
//     paymentMethod: request.paymentMethod,
//   };

//   // Post the order to the database
//   saveToLocalStorage("transactions", orderTransaction);

//   // Delete the product counts from the farm's inventory
//   const farmsFromDB = await getAllFromLocalStorage("farms");
//   const allFarms: FarmProfileTypeFarmView[] | null = farmsFromDB ?? [];
//   const updatedFarms = allFarms.map((farm: FarmProfileTypeFarmView) => {
//     if (farm.id !== request.farmID) return farm;
//     transaction.products.map((product) => {
//       const farmProduct = farm.products.find(
//         (farmProduct) => farmProduct.name === product.name
//       );
//       if (!farmProduct) return;
//       farmProduct.quantityInStock -= product.quantity;
//     });
//     return farm;
//   });

//   // Update the farms in the database
//   replaceAllInLocalStorage("farms", updatedFarms);

//   const clientTransaction: ClientTransactionType = {
//     id: orderTransaction.id,
//     farmID: orderTransaction.farmID,
//     clientID: orderTransaction.clientID,
//     date: orderTransaction.date,
//     products: transaction.products,
//     total: orderTotal,
//     discount: transaction.discount,
//     paymentMethod: request.paymentMethod,
//     message: "transaction posted successfully",
//   };

//   // Return the order total if everything checks out
//   return {
//     status: 200,
//     ok: true,
//     data: {
//       transaction: clientTransaction,
//     },
//   };
// };

// /**
//  * Get all transactions for a farm
//  * Note: When actually implementing this, make sure the user has permission to view the transactions
//  * @param id farmID
//  * @returns a list of transactions for a farm in client form
//  */
// export const apiGetTransactionsByFarmId = async ({
//   farmID,
// }: {
//   farmID: number;
// }): Promise<TransactionsResponseType | ErrorResponseType> => {
//   const transactions: ClientTransactionType[] | null =
//     await getAllFromLocalStorage("transactions");
//   if (!transactions)
//     return {
//       status: 400,
//       ok: false,
//       data: { message: "transactions not found" },
//     };

//   // Get all transactions with the given farmID
//   const farmTransactions: ClientTransactionType[] = [];
//   transactions.forEach((transaction) => {
//     if (transaction.farmID === farmID) {
//       const clientTransaction: ClientTransactionType = {
//         id: transaction.id,
//         clientID: transaction.clientID,
//         farmID: transaction.farmID,
//         date: transaction.date,
//         products: transaction.products,
//         total: transaction.total,
//         discount: transaction.discount,
//         paymentMethod: transaction.paymentMethod,
//         message: "",
//       };
//       farmTransactions.push(clientTransaction);
//     }
//   });

//   return {
//     status: 200,
//     ok: true,
//     data: {
//       transactions: farmTransactions,
//     },
//   };
// };

// /**
//  * Get all transactions for a user
//  * Note: When actually implementing this, make sure the user has permission to view the transactions
//  * @param id clientID
//  * @returns a list of transactions for a user in client form
//  */
// export const apiGetTransactionsByUserId = async ({
//   clientID,
// }: {
//   clientID: number;
// }): Promise<TransactionsResponseType | ErrorResponseType> => {
//   const transactions: ClientTransactionType[] | null =
//     await getAllFromLocalStorage("transactions");
//   if (!transactions)
//     return {
//       status: 400,
//       ok: false,
//       data: { message: "transactions not found" },
//     };

//   // Get all transactions with the given farmID
//   const farmTransactions: ClientTransactionType[] = [];
//   transactions.forEach((transaction) => {
//     if (transaction.clientID === clientID) {
//       const clientTransaction: ClientTransactionType =
//         mutateAPITransactionToClientTransaction(transaction);
//       farmTransactions.push(clientTransaction);
//     }
//   });

//   return {
//     status: 200,
//     ok: true,
//     data: {
//       transactions: farmTransactions,
//     },
//   };
// };

// /**
//  * Get a transactions from a transaction ID
//  * Note: When actually implementing this, make sure the user has permission to view the transactions
//  * @param id transactionID
//  * @returns a detail of a transaction`
//  */
// export const apiGetTransactionDetail = async ({
//   transactionId,
// }: {
//   transactionId: number;
// }): Promise<TransactionResponseType | ErrorResponseType> => {
//   const transactions: ClientTransactionType[] | null =
//     await getAllFromLocalStorage("transactions");
//   if (!transactions)
//     return {
//       status: 400,
//       ok: false,
//       data: { message: "transactions not found" },
//     };

//   const transaction: ClientTransactionType | undefined = transactions.find(
//     (t) => t.id === transactionId
//   );

//   if (!transaction)
//     return {
//       status: 400,
//       ok: false,
//       data: { message: "transaction not found" },
//     };

//   const clientTransaction: ClientTransactionType = {
//     id: transaction.id,
//     clientID: transaction.clientID,
//     farmID: transaction.farmID,
//     date: transaction.date,
//     products: transaction.products,
//     total: transaction.total,
//     discount: transaction.discount,
//     paymentMethod: transaction.paymentMethod,
//     message: "",
//   };

//   return {
//     status: 200,
//     ok: true,
//     data: {
//       transaction: clientTransaction,
//     },
//   };
// };

// /**
//  * @returns all of the farms in the database in client viewable form
//  */
// export const apiGetAllFarms = async (): Promise<
//   FarmsResponseType | ErrorResponseType
// > => {
//   try {
//     const farms: FarmProfileTypeFarmView[] | null = await getAllFromLocalStorage("farms");
//     if (!farms)
//       return { status: 400, ok: false, data: { message: "farms not found" } };

//     const clientFarms: FarmProfileClientViewType[] = farms.map((farm) => {
//       return mutateAPIFarmToClientFarm(farm);
//     });
//     return {
//       status: 200,
//       ok: true,
//       data: {
//         farms: clientFarms,
//         message: "farms fetched successfully",
//       },
//     };
//   } catch (error) {
//     console.error("error fetching farms", error);
//     return {
//       status: 500,
//       ok: false,
//       data: { message: "error fetching farms" },
//     };
//   }
// };

// /**
//  * Grabs the user from the database by email and verifies the password.
//  * @param email
//  * @param password
//  * @returns a user object if found, otherwise undefined
//  */
// export const apiAppLogin = async ({
//   email,
//   password,
// }: {
//   email: string;
//   password: string;
// }): Promise<object | undefined> => {
//   // Get the user from the database, if exists
//   const users: APIUserType[] | null = await getAllFromLocalStorage("users");
//   const user = users?.find((user) => user.email === email);
//   if (!user)
//     return {
//       status: 400,
//       ok: false,
//       data: {
//         message: "user not found",
//       },
//     };
//   if (user.password !== password)
//     return {
//       status: 400,
//       ok: false,
//       data: {
//         message: "user with matching password not found",
//       },
//     };

//   const clientUser: FarmonUserType = {
//     id: user.id,
//     email: user.email,
//     settings: user.settings,
//     profileURL: user.profileURL,
//     farmID: user.farmID,
//     savedFarms: user.savedFarms,
//   };

//   await setTimeout(() => {}, 500);

//   return {
//     status: 200,
//     ok: true,
//     data: {
//       user: clientUser,
//     },
//   };
// };

// /**
//  * Set the email and password with a generated id to the database.
//  * @param email
//  * @param password
//  * @returns a user object if found, otherwise undefined
//  */
// export const apiAppSignup = async ({
//   email,
//   password,
//   passwordConfirm,
// }: {
//   email: string;
//   password: string;
//   passwordConfirm: string;
// }): Promise<object | undefined> => {
//   // Check if the passwords match
//   if (password !== passwordConfirm) {
//     return {
//       status: 400,
//       ok: false,
//       data: {
//         message: "passwords do not match",
//       },
//     };
//   }

//   // check if a user with the email already exists
//   const users: APIUserType[] | null = await getAllFromLocalStorage("users");
//   if (users && users.find((user) => user.email === email)) {
//     return {
//       status: 400,
//       ok: false,
//       data: {
//         message: "user with email already exists",
//       },
//     };
//   }

//   const user: APIUserType = {
//     id: createRandomId(),
//     email,
//     password,
//   };

//   const clientUser: FarmonUserType = {
//     id: user.id,
//     email: user.email,
//     settings: user.settings,
//     profileURL: user.profileURL,
//     farmID: user.farmID,
//     savedFarms: user.savedFarms,
//   };

//   saveToLocalStorage("users", user);

//   await setTimeout(() => {}, 500);

//   return {
//     status: 200,
//     ok: true,
//     data: {
//       user: clientUser,
//     },
//   };
// };

// /**
//  * Set the email and password with a generated id to the database.
//  * @param email
//  * @param password
//  * @returns a user object if found, otherwise undefined
//  */

// /**
//  * Grabs the user password from the database by email.
//  * @param email
//  * @returns a string password
//  */
// export const apiGetPassword = async ({
//   email,
// }: {
//   email: string;
// }): Promise<object | undefined> => {
//   // Get the user from the database, if exists
//   const users: APIUserType[] | null = await getAllFromLocalStorage("users");
//   const user = users?.find((user) => user.email === email);
//   if (!user)
//     return {
//       status: 400,
//       ok: false,
//       data: {
//         message: "user not found",
//       },
//     };

//   return {
//     status: 200,
//     ok: true,
//     data: {
//       password: user.password,
//     },
//   };
// };

// /**
//  * Puts a new value to a transaction property
//  * @param id the transaction id
//  * @param property the property of the transaction to change
//  * @param value the new value
//  * @returns a basic result
//  */
// export const apiPatchTransactionItem = async ({
//   id,
//   property,
//   value,
// }: {
//   id: number;
//   property: string;
//   value: unknown;
// }): Promise<AppResponseType> => {
//   // Get the transaction from the database
//   const transactions: ClientTransactionType[] | null =
//     await getAllFromLocalStorage("transactions");
//   if (!transactions)
//     return {
//       status: 400,
//       ok: false,
//     };

//   try {
//     const updatedTransactions: ClientTransactionType[] = transactions.map((t) => {
//       if (t.id === id) {
//         return { ...t, [property]: value };
//       }
//       return t;
//     });
//     // PUT the transactions
//     replaceAllInLocalStorage("transactions", updatedTransactions);

//     return { ok: true, status: 200 };
//     // eslint-disable-next-line @typescript-eslint/no-unused-vars
//   } catch (e) {
//     return { ok: false, status: 400 };
//   }
// };

// /**
//  * Pacthes a new value to a user property
//  * @param id the user id
//  * @param property the property to change
//  * @param value the new value
//  * @returns the updated user
//  */
// export const apiPatchUserItem = async ({
//   id,
//   property,
//   value,
// }: {
//   id: number;
//   property: string;
//   value: unknown;
// }): Promise<UserResponseType | ErrorResponseType> => {
//   // Get the users from the database
//   const users: APIUserType[] | null = await getAllFromLocalStorage("users");
//   if (!users)
//     return {
//       status: 400,
//       ok: false,
//       data: { message: "users not found" },
//     };

//   let updatedUser;

//   try {
//     const updatedUsers: APIUserType[] = users.map((u) => {
//       if (u.id === id) {
//         updatedUser = { ...u, [property]: value };
//         return updatedUser;
//       }
//       return u;
//     });
//     // PUT the users
//     replaceAllInLocalStorage("users", updatedUsers);

//     // Replace the user in the database
//     window.localStorage.setItem("user", JSON.stringify(updatedUser));

//     return {
//       ok: true,
//       status: 200,
//       data: { user: updatedUser, message: "user updated successfully" },
//     };
//     // eslint-disable-next-line @typescript-eslint/no-unused-vars
//   } catch (e) {
//     return { ok: false, status: 500, data: { message: "error updating user" } };
//   }
// };

// /**
//  * Fetches the farm notifications from a farm
//  * @param list of farms
//  * @returns
//  */

// export const apiGetFarmNotifications = async ({
//   farmIDs,
// }: {
//   farmIDs: FarmProfileClientViewType["id"][];
// }): Promise<
//   (AppResponseType & { data: UserNotificationType[] }) | ErrorResponseType
// > => {
//   // Get the farms

//   const allFarms = await getAllFromLocalStorage("farms");

//   if (!allFarms)
//     return { status: 400, ok: false, data: { message: "farms not found" } };

//   // Return an empty array if no farms are found
//   const filteredFarmsByIdList: FarmProfileTypeFarmView[] | undefined =
//     await filterFarmsFromFarmIds(farmIDs, allFarms);

//   // Return an empty array if no farms are found
//   if (!filteredFarmsByIdList)
//     return {
//       status: 400,
//       ok: false,
//       data: { message: "farms not found" },
//     };

//   if (filterFarmFromFarmId.length === 0) {
//     return {
//       status: 200,
//       ok: true,
//       data: [],
//     };
//   }

//   const returnNotifications: UserNotificationType[] = [];
//   filteredFarmsByIdList.map((farm) => {
//     // If the farm has no notifications or notifications do not exists, do not add anything
//     if (!farm.notifications || !farm.notifications.length) return;
//     // Iterate through the updated farm list and push the notifications to the return array
//     returnNotifications.push({
//       farmID: farm.id,
//       notifications: farm.notifications,
//     });
//   });

//   return { status: 200, ok: true, data: returnNotifications };
// };

// /**
//  * Posts a message to the database
//  * @param farmId
//  * @param clientID
//  * @param message
//  * @param toFarm true if the message is to the farm, false if the message is to the user
//  * @returns the message object
//  */
// export const apiPostMessageToServer = async ({
//   farmId,
//   userId,
//   toFarm,
//   message,
// }: {
//   farmId: MessageType["farmId"];
//   userId: MessageType["userId"];
//   toFarm: boolean;
//   message: MessageType["message"];
// }): Promise<(AppResponseType & { data: MessageType }) | ErrorResponseType> => {
//   const messageObj: MessageType = {
//     id: createRandomId(),
//     date: createUTCDate(),
//     farmId: farmId,
//     userId: userId,
//     toFarm: toFarm,
//     message: message,
//   };

//   saveToLocalStorage("messages", messageObj);

//   return {
//     status: 200,
//     ok: true,
//     data: messageObj,
//   };
// };

// /**
//  * Posts a message to the database
//  * @param id
//  * @param source the source of the messages i.e. farm or user
//  * @returns a list of messages
//  */
// export const apiGetUserMessages = async ({
//   id,
//   source,
// }: {
//   id: MessageType["userId"] | MessageType["farmId"];
//   source: "farm" | "user";
// }): Promise<
//   (AppResponseType & { data: UserMessageReturnType[] }) | ErrorResponseType
// > => {
//   const messages: MessageType[] | null = await getAllFromLocalStorage(
//     "messages"
//   );
//   if (!messages)
//     return { status: 400, ok: false, data: { message: "messages not found" } };

//   const filteredMessage: MessageType[] = messages.filter(
//     (m: MessageType) => id === (source === "user" ? m.userId : m.farmId)
//   );

//   const userMessages: UserMessageReturnType[] = [];

//   filteredMessage.map(async (m: MessageType) => {
//     const farmResponse = await apiGetFarmById({ id: m.farmId });
//     const farm = (farmResponse as FarmResponseType).data.farm.name;
//     if (!farm) return;

//     const user: APIUserType | null = apiOnlyGetUserById(m.userId);
//     if (!user) return;

//     const responseObj: UserMessageReturnType = {
//       date: m.date,
//       farmName: farm,
//       userEmail: user.email,
//       toFarm: m.toFarm,
//       message: m.message,
//     };

//     userMessages.push(responseObj);
//   });

//   return {
//     status: 200,
//     ok: true,
//     data: userMessages,
//   };
// };
