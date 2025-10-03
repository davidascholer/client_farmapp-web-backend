// import { FarmProfileTypeFarmView } from "../test-server/testAPITypes";

// const farms: FarmProfileTypeFarmView[] = [
//   {
//     id: 1,
//     name: "Colony Creek Farm Stand",
//     description: "This is a test farm.",
//     type: 0,
//     hours: {
//       alwaysOpen: false,
//       hours: {
//         monday: {
//           open: "08:00",
//           close: "17:00",
//         },
//         tuesday: {
//           open: "08:00",
//           close: "17:00",
//         },
//         wednesday: {
//           open: "08:00",
//           close: "17:00",
//         },
//         thursday: {
//           open: "08:00",
//           close: "17:00",
//         },
//         friday: {
//           open: "08:00",
//           close: "17:00",
//         },
//         saturday: {
//           open: "08:00",
//           close: "17:00",
//         },
//         sunday: {
//           open: "08:00",
//           close: "17:00",
//         },
//       },
//     },
//     phone: "555-555-5555",
//     code: "FARMON",
//     discounts: [
//       {
//         discountCode: "SAVE15",
//         discountPercentage: 0.15,
//         discountMessage: "Save 15% on all items.",
//         expiration: "2025-12-31",
//       },
//     ],
//     notifications: [
//       { id:11111, creationDate: "2025-2-4", message: "Cucumbers are back in stock!" },
//     ],
//     paymentMethods: ["CASH", "VENMO"],
//     location: {
//       address: "Flinn Rd, Bow, WA 98232",
//       coordinates: {
//         lat: 48.63917291243965,
//         lng: -122.29722796407187,
//       },
//     },
//     products: [
//       {
//         name: "Carrots",
//         quantityInStock: 5,
//         pricePerUnit: 3.99,
//         unit: "bundle",
//       },
//       {
//         name: "Spinach",
//         quantityInStock: 5,
//         pricePerUnit: 5.99,
//         unit: "lb",
//       },
//     ],
//   },
//   {
//     id: 2,
//     name: "Around the Table Farm",
//     description: "This is a test farm.",
//     type: 1,
//     hours: {
//       alwaysOpen: false,
//       hours: {
//         monday: {
//           open: "08:00",
//           close: "17:00",
//         },
//         tuesday: {
//           open: "08:00",
//           close: "17:00",
//         },
//         wednesday: {
//           open: "08:00",
//           close: "17:00",
//         },
//         thursday: {
//           open: "08:00",
//           close: "17:00",
//         },
//         friday: {
//           open: "08:00",
//           close: "17:00",
//         },
//         saturday: {
//           open: "08:00",
//           close: "17:00",
//         },
//         sunday: {
//           open: "08:00",
//           close: "17:00",
//         },
//       },
//     },
//     phone: "555-555-5555",
//     code: "FARMON",
//     discounts: [
//       {
//         discountCode: "SAVE15",
//         discountPercentage: 0.15,
//         discountMessage: "Save 15% on all items.",
//         expiration: "2025-12-31",
//       },
//     ],
//     notifications: [
//       { id:22222, creationDate: "2025-2-4", message: "Apples are back in stock!" },
//     ],
//     paymentMethods: ["CASH"],
//     location: {
//       address: "20322 Pugh Rd NE, Poulsbo, WA 98370",
//       coordinates: {
//         lat: 47.80034372680192,
//         lng: -122.62688777678034,
//       },
//     },
//     products: [
//       {
//         name: "Celery",
//         quantityInStock: 5,
//         pricePerUnit: 2.0,
//         unit: "each",
//       },
//       {
//         name: "Spinach",
//         quantityInStock: 5,
//         pricePerUnit: 6.99,
//         unit: "lb",
//       },
//     ],
//   },
//   {
//     id: 3,
//     name: "Shoreline Farmers Market",
//     description: "This is a test farm.",
//     type: 0,
//     hours: {
//       alwaysOpen: true,
//     },
//     phone: "555-555-5555",
//     code: "FARMON",
//     discounts: [
//       {
//         discountCode: "SAVE15",
//         discountPercentage: 0.15,
//         discountMessage: "Save 15% on all items.",
//         expiration: "2025-12-31",
//       },
//     ],
//     notifications: [
//       { id:33333, creationDate: "2025-2-4", message: "Pears are back in stock!" },
//     ],
//     paymentMethods: ["CASH", "ZELLE"],
//     location: {
//       address: "18821 Aurora Ave N, Shoreline, WA 98133",
//       coordinates: {
//         lat: 47.78861303747079,
//         lng: -122.34455114723376,
//       },
//     },
//     products: [
//       {
//         name: "Celery",
//         quantityInStock: 5,
//         pricePerUnit: 2.0,
//         unit: "each",
//       },
//       {
//         name: "Spinach",
//         quantityInStock: 5,
//         pricePerUnit: 6.99,
//         unit: "lb",
//       },
//     ],
//   },
//   {
//     id: 4,
//     name: "Wallingford Farmers Market",
//     description: "This is a test farm.",
//     type: 1,
//     hours: {
//       alwaysOpen: true,
//     },
//     phone: "555-555-5555",
//     code: "FARMON",
//     discounts: [
//       {
//         discountCode: "SAVE15",
//         discountPercentage: 0.15,
//         discountMessage: "Save 15% on all items.",
//         expiration: "2025-12-31",
//       },
//     ],
//     notifications: [
//       { id:44444, creationDate: "2025-2-4", message: "Bananas are back in stock!" },
//     ],
//     paymentMethods: ["CASH", "VENMO"],
//     location: {
//       address: "4800 Meridian Ave N, Seattle, WA 98103",
//       coordinates: {
//         lat: 47.68684407620006,
//         lng: -122.32639230604876,
//       },
//     },
//     products: [
//       {
//         name: "Celery",
//         quantityInStock: 5,
//         pricePerUnit: 2.0,
//         unit: "each",
//       },
//       {
//         name: "Spinach",
//         quantityInStock: 5,
//         pricePerUnit: 6.99,
//         unit: "lb",
//       },
//     ],
//   },
//   {
//     id: 5,
//     name: "Lake Hills Farm Fresh Produce",
//     description: "This is a test farm.",
//     type: 0,
//     hours: {
//       alwaysOpen: true,
//     },
//     phone: "555-555-5555",
//     code: "FARMON",
//     discounts: [
//       {
//         discountCode: "SAVE15",
//         discountPercentage: 0.15,
//         discountMessage: "Save 15% on all items.",
//         expiration: "2025-12-31",
//       },
//     ],
//     notifications: [
//       { id:55555, creationDate: "2025-2-4", message: "Peaches are back in stock!" },
//     ],
//     paymentMethods: ["CASH", "VENMO", "ZELLE"],
//     location: {
//       address: "15500 SE 16th St, Bellevue, WA 98007",
//       coordinates: {
//         lat: 47.61548743093781,
//         lng: -122.12967152654434,
//       },
//     },
//     products: [
//       {
//         name: "Celery",
//         quantityInStock: 5,
//         pricePerUnit: 2.0,
//         unit: "each",
//       },
//       {
//         name: "Spinach",
//         quantityInStock: 5,
//         pricePerUnit: 6.99,
//         unit: "lb",
//       },
//     ],
//   },
//   {
//     id: 6,
//     name: "Local Roots Farmstand",
//     description: "This is a test farm.",
//     type: 1,
//     hours: {
//       alwaysOpen: true,
//     },
//     phone: "555-555-5555",
//     code: "FARMON",
//     discounts: [
//       {
//         discountCode: "SAVE15",
//         discountPercentage: 0.15,
//         discountMessage: "Save 15% on all items.",
//         expiration: "2025-12-31",
//       },
//     ],
//     notifications: [
//       { id:66666, creationDate: "2025-2-4", message: "Blackberries are back in stock!" },
//     ],
//     paymentMethods: ["CASH"],
//     location: {
//       address: "12400 262nd Ave NE, Duvall, WA 98019",
//       coordinates: {
//         lat: 47.73062910718451,
//         lng: -121.98894050736043,
//       },
//     },
//     products: [
//       {
//         name: "Celery",
//         quantityInStock: 5,
//         pricePerUnit: 2.0,
//         unit: "each",
//       },
//       {
//         name: "Spinach",
//         quantityInStock: 5,
//         pricePerUnit: 6.99,
//         unit: "lb",
//       },
//     ],
//   },
//   {
//     id: 7,
//     name: "Nature's Last Stand Farm",
//     description: "This is a test farm.",
//     type: 0,
//     hours: {
//       alwaysOpen: true,
//     },
//     phone: "555-555-5555",
//     code: "FARMON",
//     discounts: [
//       {
//         discountCode: "SAVE15",
//         discountPercentage: 0.15,
//         discountMessage: "Save 15% on all items.",
//         expiration: "2025-12-31",
//       },
//     ],
//     notifications: [
//       { id:77777, creationDate: "2025-2-4", message: "Raspberries are back in stock!" },
//     ],
//     paymentMethods: ["CASH", "ZELLE"],
//     location: {
//       address: "1534 W Snoqualmie River Rd NE, Carnation, WA 98014",
//       coordinates: {
//         lat: 47.64608078890738,
//         lng: -121.9435434043979,
//       },
//     },
//     products: [
//       {
//         name: "Celery",
//         quantityInStock: 5,
//         pricePerUnit: 2.0,
//         unit: "each",
//       },
//       {
//         name: "Spinach",
//         quantityInStock: 5,
//         pricePerUnit: 6.99,
//         unit: "lb",
//       },
//     ],
//   },
//   {
//     id: 8,
//     name: "Full Circle Farm",
//     description: "This is a test farm.",
//     type: 1,
//     hours: {
//       alwaysOpen: true,
//     },
//     phone: "555-555-5555",
//     code: "FARMON",
//     discounts: [
//       {
//         discountCode: "SAVE15",
//         discountPercentage: 0.15,
//         discountMessage: "Save 15% on all items.",
//         expiration: "2025-12-31",
//       },
//     ],
//     notifications: [
//       { id:88888, creationDate: "2025-2-4", message: "Strawberries are back in stock!" },
//     ],
//     paymentMethods: ["CASH"],
//     location: {
//       address: "31904 NE 8th St, Carnation, WA 98014",
//       coordinates: {
//         lat: 47.635884992788746,
//         lng: -121.9193316161512,
//       },
//     },
//     products: [
//       {
//         name: "Celery",
//         quantityInStock: 5,
//         pricePerUnit: 2.0,
//         unit: "each",
//       },
//       {
//         name: "Spinach",
//         quantityInStock: 5,
//         pricePerUnit: 6.99,
//         unit: "lb",
//       },
//     ],
//   },
//   {
//     id: 9,
//     name: "Whistling Train Farm",
//     description: "This is a test farm.",
//     type: 0,
//     hours: {
//       alwaysOpen: true,
//     },
//     phone: "555-555-5555",
//     code: "FARMON",
//     discounts: [
//       {
//         discountCode: "SAVE15",
//         discountPercentage: 0.15,
//         discountMessage: "Save 15% on all items.",
//         expiration: "2025-12-31",
//       },
//     ],
//     notifications: [
//       { id:99999, creationDate: "2025-2-4", message: "Avocados are back in stock!" },
//     ],
//     paymentMethods: ["CASH"],
//     location: {
//       address: "27127 78th Ave S, Kent, WA 98032",
//       coordinates: {
//         lat: 47.37829387148883,
//         lng: -122.23711133688906,
//       },
//     },
//     products: [
//       {
//         name: "Celery",
//         quantityInStock: 5,
//         pricePerUnit: 2.0,
//         unit: "each",
//       },
//       {
//         name: "Spinach",
//         quantityInStock: 5,
//         pricePerUnit: 6.99,
//         unit: "lb",
//       },
//     ],
//   },
//   {
//     id: 10,
//     name: "Chipping Twig Farms",
//     description: "This is a test farm.",
//     type: 0,
//     hours: {
//       alwaysOpen: true,
//     },
//     phone: "555-555-5555",
//     code: "FARMON",
//     discounts: [
//       {
//         discountCode: "SAVE15",
//         discountPercentage: 0.15,
//         discountMessage: "Save 15% on all items.",
//         expiration: "2025-12-31",
//       },
//     ],
//     notifications: [
//       { id:10101, creationDate: "2025-2-4", message: "Plums are back in stock!" },
//     ],
//     paymentMethods: ["CASH"],
//     location: {
//       address: "19314 Orting Kapowsin Hwy E, Orting, WA 98360",
//       coordinates: {
//         lat: 47.10605013859003,
//         lng: -122.22046573246948,
//       },
//     },
//     products: [
//       {
//         name: "Celery",
//         quantityInStock: 5,
//         pricePerUnit: 2.0,
//         unit: "each",
//       },
//       {
//         name: "Spinach",
//         quantityInStock: 5,
//         pricePerUnit: 6.99,
//         unit: "lb",
//       },
//     ],
//   },
// ];

// export default farms;
