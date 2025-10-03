// import { beforeAll, describe, expect, test } from "vitest";
// import { fetchAuthTokens } from "../controller/userApi";
// import { fetchWithHeaders } from "../util/util";
// import {
//   addDiscountToFarm,
//   deleteDiscountFromFarm,
//   getFarms,
//   getDiscountsFromFarm,
//   getUsersFarm,
//   getFarmName,
//   setFarmName,
//   getFarmNameFromFarmId,
//   getFarmType,
//   setFarmType,
//   getFarmTypeFromFarmId,
//   getFarmPaymentMethods,
//   setFarmPaymentMethods,
//   getFarmPaymentMethodsFromFarmId,
//   getProductsFromFarm,
//   addProductToFarm,
//   deleteProductFromFarm,
//   updateProductFromFarm,
//   replaceFarmProductByName,
//   updateFarmLocation,
//   updateFarmHours,
//   updateFarmPaymentCode,
//   updateFarmPhone,
//   updateFarmDescription,
//   addFarmNotification,
//   getFarmNotifications,
//   deleteFarmNotification,
//   getFarmMessages,
//   addFarmMessage,
//   deleteFarmMessage,
//   clearAllFarmMessages,
//   createTransaction,
//   createMockTransaction,
//   getUserTransactions,
//   getUserFarmTransactions,
//   createFarm,
//   getUserProfile,
//   getUserProfileSavedFarms,
//   getUserProfileMessages,
//   getUserProfileNotifications,
//   addUserProfileSavedFarms,
//   removeUserProfileSavedFarms,
//   createUserProfileMessage,
//   deleteUserProfileMessage,
//   clearAllUserProfileMessages,
//   addUserProfileNotification,
//   setUserProfileNotificationToRead,
//   removeUserProfileNotification,
//   setUserProfileMessageToRead,
//   getUnlistedFarms,
//   getFarmById,
// } from "@/app/api/controller/farmApi";
// import {
//   FarmProfileClientViewType,
//   FarmProfileTypeFarmView,
//   GenericFarmProfileType,
//   TransactionClientType,
//   UserFarmonProfileType,
// } from "@/lib/types";
// import {
//   TEST_CLIENT_EMAIL,
//   TEST_CLIENT_ID,
//   TEST_FARM_ID,
//   TEST_FARM_STAND_EMAIL,
//   TEST_PASSWORD,
// } from "./constants";

// // Only use this to create a new farm
// const testFarmObject: FarmProfileTypeFarmView = {
//   id: -1, // To omit type error. This is not read by the server as it's auto created.
//   name: "test name",
//   farm_type: 0,
//   location: {
//     address: "123 Main St, Springfield, IL 62701",
//     coordinates: {
//       lat: 40.123456,
//       lng: -89.123456,
//     },
//   },
//   payment_methods: ["CASH", "VENMO"],
//   products: [
//     {
//       product_name: "APPLES",
//       quantity_in_stock: 4,
//       price_per_unit: 1.99,
//       unit: "each",
//     },
//     {
//       product_name: "ORANGES",
//       quantity_in_stock: 10,
//       price_per_unit: 2.5,
//       unit: "each",
//     },
//     {
//       product_name: "CHERRIES",
//       quantity_in_stock: 50,
//       price_per_unit: 5.99,
//       unit: "lbs",
//     },
//   ],
//   hours: {
//     monday: {
//       open: "8am",
//       close: "5pm",
//     },
//     tuesday: {
//       open: "8am",
//       close: "5pm",
//     },
//     wednesday: {
//       open: "8am",
//       close: "5pm",
//     },
//     thursday: {
//       open: "8am",
//       close: "5pm",
//     },
//     friday: {
//       open: "8am",
//       close: "5pm",
//     },
//     saturday: {
//       open: "9am",
//       close: "3pm",
//     },
//     sunday: {
//       open: "closed",
//       close: "closed",
//     },
//   },
//   phone: "555-1234",
//   description: "This is a test farm description",
//   payment_code: "123456",
//   discounts: [],
//   notifications: [],
//   messages: [],
//   // reviews: [],
// };

// describe("Farmon All Endpoints Quick Test", () => {
//   test("farmon_users endpoint is up and running.", async () => {
//     const response = await fetchWithHeaders("/farmon_transactions/test/", {
//       method: "GET",
//       headers: {},
//     });
//     expect(response.status).toBe(200);
//   });
//   test("farmon_transactions endpoint is up and running.", async () => {
//     const response = await fetchWithHeaders("/farmon_users/test/", {
//       method: "GET",
//       headers: {},
//     });
//     expect(response.status).toBe(200);
//   });
//   test("Test farmon_farms endpoint to be up and running.", async () => {
//     const response = await fetchWithHeaders("/farmon_farms/test/", {
//       method: "GET",
//       headers: {},
//     });
//     expect(response.status).toBe(200);
//   });
//   test("Get the unlisted farms from the server.", async () => {
//     const response = await getUnlistedFarms();
//     const responseData = response.data as { farms: GenericFarmProfileType[] };

//     expect(response.status).toBe(200);
//     expect(responseData.farms).toBeDefined();
//     expect(responseData.farms.length).toBeGreaterThanOrEqual(0);
//     expect(responseData.farms[0].name).toBeDefined();
//     expect(responseData.farms[0].location).toBeDefined();
//     expect(responseData.farms[0].location.address).toBeDefined();
//     expect(responseData.farms[0].location.coordinates).toBeDefined();
//     expect(responseData.farms[0].location.coordinates.lat).toBeDefined();
//     expect(responseData.farms[0].location.coordinates.lng).toBeDefined();
//   });
// });

// describe("Farmon Farms Endpoints", () => {
//   let accessToken = "";

//   beforeAll(async () => {
//     // Get token
//     const tokenResponse = await fetchAuthTokens({
//       email: TEST_FARM_STAND_EMAIL,
//       password: TEST_PASSWORD,
//     });
//     expect(tokenResponse.status).toEqual(200);
//     accessToken = tokenResponse.data?.access || "";
//     expect(typeof tokenResponse.data?.access).toEqual("string");
//   });

//   /* Test this on the test server ONLY if the user does not have a farm already. Otherwise, it should fail. */
//   test.skip("Create a farm on persistent server.", async () => {
//     const response = await createFarm({
//       authToken: accessToken,
//       newFarm: testFarmObject,
//     });

//     expect(response.status).toBe(201);
//   });

//   test("Get all listed farms.", async () => {
//     const response = await getFarms();

//     const data = response.data as {
//       farms: FarmProfileClientViewType[];
//     };

//     expect(response.status).toBe(200);
//     expect(data.farms).toBeDefined();
//     expect(data.farms.length).toBeGreaterThanOrEqual(1);
//     expect(data.farms[0].id).toBeDefined();
//     expect(data.farms[0].name).toBeDefined();
//     expect(data.farms[0].farm_type).toBeDefined();
//     expect(data.farms[0].products).toBeDefined();
//     expect(data.farms[0].location).toBeDefined();
//     expect(data.farms[0].phone).toBeDefined();
//     expect(data.farms[0].payment_methods).toBeDefined();
//     expect(data.farms[0].hours).toBeDefined();
//     expect(data.farms[0].description).toBeDefined();
//   });

//   test("Get a farm by a farm id", async () => {
//     const response = await getFarmById({ farm_id: TEST_FARM_ID });

//     const data = response.data as FarmProfileClientViewType;

//     expect(response.status).toBe(200);
//     expect(data).toBeDefined();
//     expect(data.id).toBeDefined();
//     expect(data.name).toBeDefined();
//     expect(data.farm_type).toBeDefined();
//     expect(data.products).toBeDefined();
//     expect(data.location).toBeDefined();
//     expect(data.phone).toBeDefined();
//     expect(data.payment_methods).toBeDefined();
//     expect(data.hours).toBeDefined();
//     expect(data.description).toBeDefined();
//   });

//   test("Get the user's farm.", async () => {
//     const response = await getUsersFarm({ authToken: accessToken });
//     const data = response.data as {
//       farm: FarmProfileTypeFarmView;
//     };

//     expect(response.status).toBe(200);
//     expect(data.farm).toBeDefined();
//     expect(data.farm.id).toBeDefined();
//     expect(data.farm.name).toBeDefined();
//     expect(data.farm.farm_type).toBeDefined();
//     expect(data.farm.products).toBeDefined();
//     expect(data.farm.location).toBeDefined();
//     expect(data.farm.phone).toBeDefined();
//     expect(data.farm.payment_methods).toBeDefined();
//     expect(data.farm.hours).toBeDefined();
//     expect(data.farm.description).toBeDefined();
//     expect(data.farm.payment_code).toBeDefined();
//     expect(data.farm.discounts).toBeDefined();
//     expect(data.farm.notifications).toBeDefined();
//     expect(data.farm.messages).toBeDefined();
//   });

//   describe("Farm name tests", () => {
//     test("Get the farm user's farm name.", async () => {
//       const response = await getFarmName({ authToken: accessToken });
//       const data = response.data as {
//         name: FarmProfileClientViewType["name"];
//       };

//       expect(response.status).toBe(200);
//       expect(data.name).toBeDefined();
//     });

//     test("Set the farm user's farm name.", async () => {
//       const response = await setFarmName({
//         authToken: accessToken,
//         name: "Test Farm Stand",
//       });
//       const data = response.data as {
//         name: FarmProfileClientViewType["name"];
//       };

//       expect(response.status).toBe(200);
//       expect(data.name).toBeDefined();
//       expect(data.name).toBe("Test Farm Stand");
//     });

//     test("Get the user's farm name from a pubic farm", async () => {
//       const response = await getFarmNameFromFarmId({
//         farm_id: TEST_FARM_ID,
//       });
//       const data = response.data as {
//         name: FarmProfileClientViewType["name"];
//       };

//       expect(response.status).toBe(200);
//       expect(data.name).toBeDefined();
//     });

//     test("Get the user's farm name from a non-existent farm", async () => {
//       const response = await getFarmNameFromFarmId({
//         farm_id: -1,
//       });
//       expect(response.status).toBe(400);
//     });
//   });

//   describe("Farm type tests", () => {
//     test("Get the farm user's farm type.", async () => {
//       const response = await getFarmType({ authToken: accessToken });
//       const data = response.data as {
//         farm_type: FarmProfileClientViewType["farm_type"];
//       };

//       expect(response.status).toBe(200);
//       expect(data.farm_type).toBeDefined();
//     });

//     test("Set the farm user's farm type.", async () => {
//       const response = await setFarmType({
//         authToken: accessToken,
//         farm_type: 2,
//       });
//       const data = response.data as {
//         farm_type: FarmProfileClientViewType["farm_type"];
//       };

//       expect(response.status).toBe(200);
//       expect(data.farm_type).toBeDefined();
//       expect(data.farm_type).toBe(2);
//     });

//     test("Get the user's farm type from a pubic farm", async () => {
//       const response = await getFarmTypeFromFarmId({
//         farm_id: TEST_FARM_ID,
//       });
//       const data = response.data as {
//         farm_type: FarmProfileClientViewType["farm_type"];
//       };

//       expect(response.status).toBe(200);
//       expect(data.farm_type).toBeDefined();
//     });

//     test("Get the user's farm type from a non-existent farm", async () => {
//       const response = await getFarmTypeFromFarmId({
//         farm_id: -1,
//       });
//       expect(response.status).toBe(400);
//     });
//   });

//   describe("Payment methods tests", () => {
//     test("Get the farm user's payment types.", async () => {
//       const response = await getFarmPaymentMethods({ authToken: accessToken });
//       const data = response.data as {
//         payment_methods: FarmProfileClientViewType["payment_methods"];
//       };

//       expect(response.status).toBe(200);
//       expect(data.payment_methods).toBeDefined();
//       expect(data.payment_methods.length).toBeGreaterThanOrEqual(1);
//       expect(data.payment_methods[0]).toBeDefined();
//     });

//     test("Set the farm user's payment methods.", async () => {
//       const response = await setFarmPaymentMethods({
//         authToken: accessToken,
//         payment_methods: ["CASH", "VENMO"],
//       });
//       const data = response.data as {
//         payment_methods: FarmProfileClientViewType["payment_methods"];
//       };

//       expect(response.status).toBe(200);
//       expect(data.payment_methods).toBeDefined();
//       expect(data.payment_methods[0]).toBeDefined();
//       expect(data.payment_methods.length).toBeGreaterThanOrEqual(1);
//     });

//     test("Get the user's farm payment methods from a pubic farm", async () => {
//       const response = await getFarmPaymentMethodsFromFarmId({
//         farm_id: TEST_FARM_ID,
//       });
//       const data = response.data as {
//         payment_methods: FarmProfileClientViewType["payment_methods"];
//       };

//       expect(response.status).toBe(200);
//       expect(data.payment_methods).toBeDefined();
//     });

//     test("Get the user's farm payment methods from a non-existent farm", async () => {
//       const response = await getFarmPaymentMethodsFromFarmId({
//         farm_id: -1,
//       });
//       expect(response.status).toBe(400);
//     });
//   });

//   describe.sequential("Farm products tests", () => {
//     test("Get all of the farm user's products.", async () => {
//       const response = await getProductsFromFarm({ authToken: accessToken });
//       const data = response.data as {
//         products: FarmProfileClientViewType["products"];
//       };

//       expect(response.status).toBe(200);
//       expect(data.products).toBeDefined();
//       expect(data.products[0]).toBeDefined();
//     });

//     test("Add a new product farm user's product.", async () => {
//       const response = await addProductToFarm({
//         authToken: accessToken,
//         product_name: "TEST PRODUCT",
//         quantity_in_stock: 40,
//         price_per_unit: 4.0,
//         unit: "kg",
//       });
//       const data = response.data as {
//         products: FarmProfileClientViewType["products"];
//       };

//       expect(response.status).toBe(201);
//       expect(data.products).toBeDefined();
//       expect(data.products[0]).toBeDefined();
//     });

//     test("Replace a product farm user's product.", async () => {
//       const response = await replaceFarmProductByName({
//         authToken: accessToken,
//         product_name: "APPLES",
//         quantity_in_stock: 5,
//         price_per_unit: 2.99,
//         unit: "lbs",
//       });
//       const data = response.data as {
//         products: FarmProfileClientViewType["products"];
//       };

//       expect(response.status).toBe(200);
//       expect(data.products).toBeDefined();
//       expect(data.products[0]).toBeDefined();
//     });

//     test("Delete a product farm user's product.", async () => {
//       const response = await deleteProductFromFarm({
//         authToken: accessToken,
//         product_name: "TEST PRODUCT",
//       });
//       const data = response.data as {
//         products: FarmProfileClientViewType["products"];
//       };

//       expect(response.status).toBe(200);
//       expect(data.products).toBeDefined();
//     });

//     test("Replace the inventory of a product farm user's product.", async () => {
//       const response = await updateProductFromFarm({
//         authToken: accessToken,
//         product_name: "CHERRIES",
//         quantity_in_stock: 20,
//       });
//       const data = response.data as {
//         products: FarmProfileClientViewType["products"];
//       };

//       expect(response.status).toBe(200);
//       expect(data.products).toBeDefined();
//     });
//   });

//   describe.sequential("Discount tests", () => {
//     test("Get the user's farm discounts.", async () => {
//       const response = await getDiscountsFromFarm({ authToken: accessToken });
//       const data = response.data as {
//         discounts: FarmProfileTypeFarmView["discounts"];
//       };

//       expect(response.status).toBe(200);
//       expect(data.discounts).toBeDefined();
//     });

//     test("Add a discount to a farm.", async () => {
//       const response = await addDiscountToFarm({
//         authToken: accessToken,
//         discount_code: "30OFF",
//         discount_message: "Get 30% off on all orders during weekends!",
//         expiration: "2023-10-01",
//         discount_percentage: 0.3,
//       });
//       const data = response.data as {
//         discounts: FarmProfileTypeFarmView["discounts"];
//       };

//       expect(response.status).toBe(201);
//       expect(data.discounts).toBeDefined();
//       expect(data.discounts[0]).toBeDefined();
//       expect(data.discounts[0].discount_code).toBeDefined();
//       expect(data.discounts[0].discount_code).toBe("30OFF");
//       expect(data.discounts[0].discount_message).toBeDefined();
//       expect(data.discounts[0].discount_message).toBe(
//         "Get 30% off on all orders during weekends!"
//       );
//       expect(data.discounts[0].expiration).toBeDefined();
//       expect(data.discounts[0].expiration).toBe("2023-10-01");
//       expect(data.discounts[0].discount_percentage).toBeDefined();
//       expect(data.discounts[0].discount_percentage).toBe(0.3);
//     });

//     test("Add the same discount to the same farm.", async () => {
//       const response = await addDiscountToFarm({
//         authToken: accessToken,
//         discount_code: "30OFF",
//         discount_message: "Get 30% off on all orders during weekends!",
//         expiration: "2023-10-01",
//         discount_percentage: 0.3,
//       });
//       expect(response.status).toBe(400);
//     });

//     test("Delete a discount from a farm.", async () => {
//       const response = await deleteDiscountFromFarm({
//         authToken: accessToken,
//         discount_code: "30OFF",
//       });
//       expect(response.status).toBe(200);
//     });

//     test("Delete a non-existent discount from a farm.", async () => {
//       const response = await deleteDiscountFromFarm({
//         authToken: accessToken,
//         discount_code: "30OFF",
//       });

//       expect(response.status).toBe(400);
//     });
//   });

//   describe.sequential("Farm notification tests", () => {
//     let creationDate = "";
//     test("Get all notifications from a user's farm.", async () => {
//       const response = await getFarmNotifications({
//         authToken: accessToken,
//       });
//       const data = response.data as {
//         notifications: FarmProfileTypeFarmView["notifications"];
//       };

//       expect(response.status).toBe(200);
//       expect(data.notifications).toBeDefined();
//       expect(data.notifications.length).toBe(0);
//     });

//     test("Add a notification to a farm.", async () => {
//       const response = await addFarmNotification({
//         authToken: accessToken,
//         message: "This is a new test notification",
//       });
//       const data = response.data as {
//         notifications: FarmProfileTypeFarmView["notifications"];
//       };
//       creationDate = data.notifications[0].creation_date;

//       expect(response.status).toBe(201);
//       expect(data.notifications).toBeDefined();
//       expect(data.notifications.length).toBe(1);
//       expect(data.notifications[0]).toBeDefined();
//       expect(data.notifications[0].message).toBeDefined();
//       expect(data.notifications[0].message).toBe(
//         "This is a new test notification"
//       );
//       expect(data.notifications[0].creation_date).toBeDefined();
//     });

//     test("Delete a notification from a farm.", async () => {
//       const response = await deleteFarmNotification({
//         authToken: accessToken,
//         creation_date: creationDate,
//       });
//       const data = response.data as {
//         notifications: FarmProfileTypeFarmView["notifications"];
//       };

//       expect(response.status).toBe(200);
//       expect(data.notifications).toBeDefined();
//       expect(data.notifications.length).toBe(0);
//     });
//   });

//   describe.sequential("Farm messages tests", () => {
//     let creationDate = "";
//     test("Get all messages from a user's farm.", async () => {
//       const response = await getFarmMessages({
//         authToken: accessToken,
//       });
//       const data = response.data as {
//         messages: FarmProfileTypeFarmView["messages"];
//       };

//       expect(response.status).toBe(200);
//       expect(data.messages).toBeDefined();
//       expect(data.messages.length).toBe(0);
//     });

//     test("Add a message to a farm.", async () => {
//       const response = await addFarmMessage({
//         authToken: accessToken,
//         user_id: TEST_CLIENT_ID,
//         message: "hello from farm",
//       });
//       const data = response.data as {
//         messages: FarmProfileTypeFarmView["messages"];
//       };

//       expect(response.status).toBe(201);
//       expect(data.messages).toBeDefined();
//       expect(data.messages.length).toBe(1);
//       expect(data.messages[0]).toBeDefined();
//       expect(data.messages[0].message).toBeDefined();
//       expect(data.messages[0].message).toBe("hello from farm");
//       expect(data.messages[0].creation_date).toBeDefined();
//       creationDate = data.messages[0].creation_date;
//       expect(data.messages[0].to_id).toBeDefined();
//       expect(data.messages[0].from_id).toBe(TEST_FARM_ID);
//     });

//     test("Delete a message from a farm.", async () => {
//       const response = await deleteFarmMessage({
//         authToken: accessToken,
//         creation_date: creationDate,
//       });
//       const data = response.data as {
//         messages: FarmProfileTypeFarmView["messages"];
//       };

//       expect(response.status).toBe(200);
//       expect(data.messages).toBeDefined();
//       expect(data.messages.length).toBe(0);
//     });
//   });

//   describe("Single endpoint logic tests", () => {
//     test("Update a user farm location.", async () => {
//       const response = await updateFarmLocation({
//         authToken: accessToken,
//         location: {
//           address: "600 Queen Anne Ave N Seattle WA 98109",
//           coordinates: {
//             lat: 47.62550508118854,
//             lng: -122.35663326627186,
//           },
//         },
//       });
//       const data = response.data as {
//         location: FarmProfileTypeFarmView["location"];
//       };

//       expect(response.status).toBe(200);
//       expect(data.location).toBeDefined();
//       expect(data.location.address).toBeDefined();
//       expect(data.location.coordinates).toBeDefined();
//       expect(data.location.coordinates.lat).toBeDefined();
//       expect(data.location.coordinates.lat).toBe(47.62550508118854);
//       expect(data.location.coordinates.lng).toBeDefined();
//       expect(data.location.coordinates.lng).toBe(-122.35663326627186);
//     });

//     test("Update a user farm hours.", async () => {
//       const response = await updateFarmHours({
//         authToken: accessToken,
//         hours: {
//           monday: {
//             open: "closed",
//             close: "closed",
//           },
//           tuesday: {
//             open: "8am",
//             close: "5pm",
//           },
//           wednesday: {
//             open: "8am",
//             close: "5pm",
//           },
//           thursday: {
//             open: "8am",
//             close: "5pm",
//           },
//           friday: {
//             open: "8am",
//             close: "5pm",
//           },
//           saturday: {
//             open: "9am",
//             close: "3pm",
//           },
//           sunday: {
//             open: "closed",
//             close: "closed",
//           },
//         },
//       });
//       const data = response.data as {
//         hours: FarmProfileClientViewType["hours"];
//       };

//       expect(response.status).toBe(200);
//       expect(data.hours).toBeDefined();
//       expect(data.hours.monday).toBeDefined();
//       expect(data.hours.monday.open).toBeDefined(); // Ensure 'open' exists
//       expect(data.hours.monday.open).toBe("closed");
//       expect(data.hours.monday.open).toBe("closed");
//       expect(data.hours.monday.close).toBeDefined();
//       expect(data.hours.monday.close).toBe("closed");
//       expect(data.hours.tuesday).toBeDefined();
//       expect(data.hours.tuesday.open).toBeDefined();
//       expect(data.hours.tuesday.open).toBe("8am");
//       expect(data.hours.tuesday.close).toBeDefined();
//       expect(data.hours.tuesday.close).toBe("5pm");
//       expect(data.hours.wednesday).toBeDefined();
//       expect(data.hours.wednesday.open).toBeDefined();
//       expect(data.hours.wednesday.open).toBe("8am");
//       expect(data.hours.wednesday.close).toBeDefined();
//       expect(data.hours.wednesday.close).toBe("5pm");
//       expect(data.hours.thursday).toBeDefined();
//       expect(data.hours.thursday.open).toBeDefined();
//       expect(data.hours.thursday.open).toBe("8am");
//       expect(data.hours.thursday.close).toBeDefined();
//       expect(data.hours.thursday.close).toBe("5pm");
//       expect(data.hours.friday).toBeDefined();
//       expect(data.hours.friday.open).toBeDefined();
//       expect(data.hours.friday.open).toBe("8am");
//       expect(data.hours.friday.close).toBeDefined();
//       expect(data.hours.friday.close).toBe("5pm");
//       expect(data.hours.saturday).toBeDefined();
//       expect(data.hours.saturday.open).toBeDefined();
//       expect(data.hours.saturday.open).toBe("9am");
//       expect(data.hours.saturday.close).toBeDefined();
//       expect(data.hours.saturday.close).toBe("3pm");
//       expect(data.hours.sunday).toBeDefined();
//       expect(data.hours.sunday.open).toBeDefined();
//       expect(data.hours.sunday.open).toBe("closed");
//       expect(data.hours.sunday.close).toBeDefined();
//       expect(data.hours.sunday.close).toBe("closed");
//     });

//     test("Update a user farm payment code.", async () => {
//       const response = await updateFarmPaymentCode({
//         authToken: accessToken,
//         payment_code: "123456",
//       });
//       const data = response.data as {
//         payment_code: FarmProfileTypeFarmView["payment_code"];
//       };

//       expect(response.status).toBe(200);
//       expect(data.payment_code).toBeDefined();
//       expect(data.payment_code).toBe("123456");
//     });

//     test("Update a user farm phone number.", async () => {
//       const response = await updateFarmPhone({
//         authToken: accessToken,
//         phone: "555-123-4567",
//       });
//       const data = response.data as {
//         phone: FarmProfileTypeFarmView["phone"];
//       };

//       expect(response.status).toBe(200);
//       expect(data.phone).toBeDefined();
//       expect(data.phone).toBe("555-123-4567");
//     });

//     test("Update a user farm description.", async () => {
//       const response = await updateFarmDescription({
//         authToken: accessToken,
//         description: "This is a new farm description",
//       });
//       const data = response.data as {
//         description: FarmProfileTypeFarmView["description"];
//       };

//       expect(response.status).toBe(200);
//       expect(data.description).toBeDefined();
//       expect(data.description).toBe("This is a new farm description");
//     });
//   });
// });

// describe("Farmon Transactions Endpoints", () => {
//   test("Get all transactions for a farm", async () => {
//     // Get token
//     const tokenResponse = await fetchAuthTokens({
//       email: TEST_FARM_STAND_EMAIL,
//       password: TEST_PASSWORD,
//     });
//     expect(tokenResponse.status).toEqual(200);
//     expect(typeof tokenResponse.data?.access).toEqual("string");
//     const accessToken = tokenResponse.data?.access || "";

//     const response = await getUserFarmTransactions({
//       authToken: accessToken,
//     });

//     const data = response.data as {
//       transactions: TransactionClientType[];
//     };

//     expect(response.status).toBe(200);
//     expect(data.transactions).toBeDefined();
//     expect(data.transactions.length).toBeGreaterThanOrEqual(0);
//   });

//   test("Get all transactions for user", async () => {
//     // Get token
//     const tokenResponse = await fetchAuthTokens({
//       email: TEST_CLIENT_EMAIL,
//       password: TEST_PASSWORD,
//     });
//     expect(tokenResponse.status).toEqual(200);
//     expect(typeof tokenResponse.data?.access).toEqual("string");
//     const accessToken = tokenResponse.data?.access || "";

//     const response = await getUserTransactions({
//       authToken: accessToken,
//     });

//     const data = response.data as {
//       transactions: TransactionClientType[];
//     };

//     expect(response.status).toBe(200);
//     expect(data.transactions).toBeDefined();
//     expect(data.transactions.length).toBeGreaterThanOrEqual(0);
//   });

//   test.sequential("Create a mock transaction", async () => {
//     // Get token
//     const tokenResponse = await fetchAuthTokens({
//       email: TEST_CLIENT_EMAIL,
//       password: TEST_PASSWORD,
//     });
//     expect(tokenResponse.status).toEqual(200);
//     expect(typeof tokenResponse.data?.access).toEqual("string");
//     const accessToken = tokenResponse.data?.access || "";

//     // Update test farm product
//     const farmTokenResponse = await fetchAuthTokens({
//       email: TEST_FARM_STAND_EMAIL,
//       password: TEST_PASSWORD,
//     });
//     expect(farmTokenResponse.status).toEqual(200);
//     expect(typeof farmTokenResponse.data?.access).toEqual("string");
//     const farmAccessToken = farmTokenResponse.data?.access || "";

//     const farmProductResponse = await updateProductFromFarm({
//       authToken: farmAccessToken,
//       product_name: "APPLES",
//       quantity_in_stock: 4,
//     });
//     expect(farmProductResponse.status).toBe(200);

//     const response = await createMockTransaction({
//       authToken: accessToken,
//       farm_id: TEST_FARM_ID,
//       payment_method: "CASH",
//       products: [
//         {
//           product_name: "APPLES",
//           quantity: 3,
//         },
//       ],
//       payment_code: "123456",
//     });
//     expect(response.status).toBe(200);
//   });

//   describe.sequential.skip("Test on a persistent server", () => {
//     test("Create a saved transaction", async () => {
//       // Get token
//       const tokenResponse = await fetchAuthTokens({
//         email: TEST_CLIENT_EMAIL,
//         password: TEST_PASSWORD,
//       });
//       expect(tokenResponse.status).toEqual(200);
//       expect(typeof tokenResponse.data?.access).toEqual("string");
//       const accessToken = tokenResponse.data?.access || "";

//       const response = await createTransaction({
//         authToken: accessToken,
//         farm_id: TEST_FARM_ID,
//         payment_method: "CASH",
//         products: [
//           {
//             product_name: "APPLES",
//             quantity: 3,
//           },
//         ],
//         payment_code: "123456",
//       });
//       expect(response.status).toBe(201);
//     });

//     test("Create a transaction with invalid products", async () => {
//       // Get token
//       const tokenResponse = await fetchAuthTokens({
//         email: TEST_CLIENT_EMAIL,
//         password: TEST_PASSWORD,
//       });
//       expect(tokenResponse.status).toEqual(200);
//       expect(typeof tokenResponse.data?.access).toEqual("string");
//       const accessToken = tokenResponse.data?.access || "";

//       const response = await createTransaction({
//         authToken: accessToken,
//         farm_id: TEST_FARM_ID,
//         payment_method: "CASH",
//         products: [
//           {
//             product_name: "APPLES",
//             quantity: 3,
//           },
//         ],
//         payment_code: "123456",
//       });
//       expect(response.status).toBe(400);
//     });
//   });

//   // Feature not yet implemented
//   // test("Get the reviews from the user profile.", async () => {
//   //   expect(response.status).toBe(200);
//   // });
// });

// describe("Farmon User Endpoints", () => {
//   let accessToken = "";
//   beforeAll(async () => {
//     // Get token
//     const tokenResponse = await fetchAuthTokens({
//       email: TEST_CLIENT_EMAIL,
//       password: TEST_PASSWORD,
//     });
//     expect(tokenResponse.status).toEqual(200);
//     accessToken = tokenResponse.data?.access || "";
//     expect(typeof tokenResponse.data?.access).toEqual("string");
//   });

//   test("Get the entire farmon user profile.", async () => {
//     const response = await getUserProfile({
//       authToken: accessToken,
//     });

//     const data = response.data as {
//       profile: UserFarmonProfileType;
//     };

//     expect(response.status).toBe(200);
//     expect(data.profile).toBeDefined();
//     expect(data.profile.id).toBeDefined();
//     expect(data.profile.is_farmer).toBeDefined();
//     expect(data.profile.saved_farms).toBeDefined();
//     expect(data.profile.notifications).toBeDefined();
//     expect(data.profile.messages).toBeDefined();
//   });

//   describe("User saved farms tests", () => {
//     test("Get the saved farms from the user profile.", async () => {
//       const response = await getUserProfileSavedFarms({
//         authToken: accessToken,
//       });

//       const data = response.data as {
//         saved_farms: UserFarmonProfileType["saved_farms"];
//       };

//       expect(response.status).toBe(200);
//       expect(data.saved_farms).toBeDefined();
//       expect(data.saved_farms.length).toBe(0);
//     });

//     test("Add a saved farm to the users profile.", async () => {
//       const response = await addUserProfileSavedFarms({
//         authToken: accessToken,
//         farm_id: TEST_FARM_ID,
//       });

//       const data = response.data as {
//         saved_farms: UserFarmonProfileType["saved_farms"];
//       };

//       expect(response.status).toBe(201);
//       expect(data.saved_farms).toBeDefined();
//       expect(data.saved_farms.length).toBeGreaterThanOrEqual(1);
//       expect(data.saved_farms[0]).toBeTypeOf("number");
//     });

//     test("Remove a saved farm from the users profile.", async () => {
//       const response = await removeUserProfileSavedFarms({
//         authToken: accessToken,
//         farm_id: TEST_FARM_ID,
//       });

//       const data = response.data as {
//         saved_farms: UserFarmonProfileType["saved_farms"];
//       };

//       expect(response.status).toBe(200);
//       expect(data.saved_farms).toBeDefined();
//       expect(data.saved_farms.length).toBe(0);
//     });
//   });

//   describe.sequential("User notifications tests", () => {
//     test("Add a notification to the user profile.", async () => {
//       const response = await addUserProfileNotification({
//         authToken: accessToken,
//         farm_id: TEST_FARM_ID,
//         message: "This is a new test notification",
//         creation_date: "2025-04-15 07:02:05",
//       });

//       const responseData = response.data as {
//         notifications: {
//           message: string;
//           is_read: boolean;
//           creation_date: string;
//           farm_id: number;
//         }[];
//       };

//       expect(response.status).toBe(201);
//       expect(responseData).toBeDefined();
//       expect(responseData.notifications).toBeDefined();
//       expect(responseData.notifications.length).toBeGreaterThanOrEqual(1);
//       expect(responseData.notifications[0].message).toBeDefined();
//       expect(responseData.notifications[0].message).toBe(
//         "This is a new test notification"
//       );
//       expect(responseData.notifications[0].is_read).toBe(false);
//       expect(responseData.notifications[0].is_read).toBeDefined();
//       expect(responseData.notifications[0].creation_date).toBeDefined();
//       expect(responseData.notifications[0].creation_date).toBe(
//         "2025-04-15 07:02:05"
//       );
//       expect(responseData.notifications[0].farm_id).toBeDefined();
//       expect(responseData.notifications[0].farm_id).toBe(TEST_FARM_ID);
//     });

//     test("Get the notifications from the user profile.", async () => {
//       const response = await getUserProfileNotifications({
//         authToken: accessToken,
//       });
//       const responseData = response.data as {
//         notifications: {
//           message: string;
//           is_read: boolean;
//           creation_date: string;
//           farm_id: number;
//         }[];
//       };

//       expect(response.status).toBe(200);
//       expect(responseData).toBeDefined();
//       expect(responseData.notifications).toBeDefined();
//       expect(responseData.notifications.length).toBeGreaterThanOrEqual(1);
//       expect(responseData.notifications[0].message).toBeDefined();
//       expect(responseData.notifications[0].message).toBe(
//         "This is a new test notification"
//       );
//       expect(responseData.notifications[0].is_read).toBe(false);
//       expect(responseData.notifications[0].is_read).toBeDefined();
//       expect(responseData.notifications[0].creation_date).toBeDefined();
//       expect(responseData.notifications[0].creation_date).toBe(
//         "2025-04-15 07:02:05"
//       );
//       expect(responseData.notifications[0].farm_id).toBeDefined();
//       expect(responseData.notifications[0].farm_id).toBe(TEST_FARM_ID);
//     });

//     test("Set a notification's is_read property to true.", async () => {
//       const response = await setUserProfileNotificationToRead({
//         authToken: accessToken,
//         creation_date: "2025-04-15 07:02:05",
//       });
//       const responseData = response.data as {
//         notifications: {
//           message: string;
//           is_read: boolean;
//           creation_date: string;
//           farm_id: number;
//         }[];
//       };

//       expect(response.status).toBe(200);
//       expect(responseData).toBeDefined();
//       expect(responseData.notifications).toBeDefined();
//       expect(responseData.notifications.length).toBeGreaterThanOrEqual(1);
//       expect(responseData.notifications[0].message).toBeDefined();
//       expect(responseData.notifications[0].message).toBe(
//         "This is a new test notification"
//       );
//       expect(responseData.notifications[0].is_read).toBeDefined();
//       expect(responseData.notifications[0].is_read).toBe(true);
//       expect(responseData.notifications[0].creation_date).toBeDefined();
//       expect(responseData.notifications[0].creation_date).toBe(
//         "2025-04-15 07:02:05"
//       );
//       expect(responseData.notifications[0].farm_id).toBeDefined();
//       expect(responseData.notifications[0].farm_id).toBe(TEST_FARM_ID);
//     });

//     test("Delete a notification from the user profile.", async () => {
//       const response = await removeUserProfileNotification({
//         authToken: accessToken,
//         creation_date: "2025-04-15 07:02:05",
//       });
//       const responseData = response.data as {
//         notifications: {
//           message: string;
//           is_read: boolean;
//           creation_date: string;
//           farm_id: number;
//         }[];
//       };

//       expect(response.status).toBe(200);
//       expect(responseData).toBeDefined();
//       expect(responseData.notifications).toBeDefined();
//       expect(responseData.notifications.length).toBe(0);
//     });
//   });

//   describe.sequential("User messages tests", () => {
//     let creationDate = "";
//     test("Get the messages from the user profile.", async () => {
//       const response = await getUserProfileMessages({
//         authToken: accessToken,
//       });

//       expect(response.status).toBe(200);
//       expect(response.data).toBeDefined();
//     });

//     test("Add a message from a user profile to both the user and the designated farm.", async () => {
//       const response = await createUserProfileMessage({
//         authToken: accessToken,
//         farm_id: TEST_FARM_ID,
//         message: "hello from test user profile",
//       });

//       const data = response.data as {
//         messages: UserFarmonProfileType["messages"];
//       };
//       // Assign the creation date to the variable for later use
//       creationDate = data.messages[0].creation_date;
//       expect(response.status).toBe(201);
//       expect(data).toBeDefined();
//       expect(data.messages).toBeDefined();
//       expect(data.messages.length).toBeGreaterThanOrEqual(1);
//     });

//     test("Set a message's is_read property to true.", async () => {
//       const response = await setUserProfileMessageToRead({
//         authToken: accessToken,
//         creation_date: creationDate,
//       });
//       const data = response.data as {
//         messages: UserFarmonProfileType["messages"];
//       };

//       expect(response.status).toBe(200);
//       expect(data).toBeDefined();
//       expect(data.messages).toBeDefined();
//       expect(data.messages.length).toBeGreaterThanOrEqual(1);
//     });

//     test("Delete a message from the user.", async () => {
//       const response = await deleteUserProfileMessage({
//         authToken: accessToken,
//         creation_date: creationDate,
//       });

//       const data = response.data as {
//         messages: UserFarmonProfileType["messages"];
//       };

//       expect(response.status).toBe(200);
//       expect(data).toBeDefined();
//       expect(data.messages.length).toBeGreaterThanOrEqual(0);
//     });
//   });
// });

// describe("Cleanup", () => {
//   test("Delete all messages for a farm.", async () => {
//     // Get token
//     const tokenResponse = await fetchAuthTokens({
//       email: TEST_FARM_STAND_EMAIL,
//       password: TEST_PASSWORD,
//     });
//     expect(tokenResponse.status).toEqual(200);
//     expect(typeof tokenResponse.data?.access).toEqual("string");
//     const farmAccessToken = tokenResponse.data?.access || "";

//     const response = await clearAllFarmMessages({
//       authToken: farmAccessToken,
//     });
//     const data = response.data as {
//       messages: FarmProfileTypeFarmView["messages"];
//     };

//     expect(response.status).toBe(200);
//     expect(data.messages).toBeDefined();
//     expect(data.messages.length).toBeGreaterThanOrEqual(0);
//   });

//   test("Delete all messages for a user.", async () => {
//     // Get token
//     const tokenResponse = await fetchAuthTokens({
//       email: TEST_CLIENT_EMAIL,
//       password: TEST_PASSWORD,
//     });
//     expect(tokenResponse.status).toEqual(200);
//     expect(typeof tokenResponse.data?.access).toEqual("string");
//     const farmAccessToken = tokenResponse.data?.access || "";

//     const response = await clearAllUserProfileMessages({
//       authToken: farmAccessToken,
//     });

//     const data = response.data as {
//       messages: UserFarmonProfileType["messages"];
//     };

//     expect(response.status).toBe(200);
//     expect(data.messages).toBeDefined();
//     expect(data.messages.length).toBeGreaterThanOrEqual(0);
//   });
// });
// /*
//         const data = response.data as {
//           saved_farms: UserFarmonProfileType["saved_farms"];
//         };

//         expect(response.status).toBe(200);
//         expect(data.saved_farms).toBeDefined();
//         expect(data.saved_farms.length).toBeGreaterThanOrEqual(1);
//         expect(data.saved_farms[0]).toBeTypeOf("number");

// */
