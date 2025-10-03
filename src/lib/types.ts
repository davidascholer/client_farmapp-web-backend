/*
FarmOn specific user types.
*/
export type FarmonUserType = {
  id: number;
  email: string;
  settings?: UserSettingsType;
  profileURL?: string;
  farmID?: number;
  savedFarms?: FarmProfileClientViewType["id"][];
};

export type DiscountType = {
  discount_code: string;
  discount_message: string;
  expiration: string;
  discount_percentage: number; //Float
};

export type DiscountTransactionType = DiscountType & {
  discountTotal: number;
  totalAfterDiscount: number;
};

export type UserSettingsType = {
  mode: "light" | "dark";
};

// export type ClientTransactionType = {
//   id: number | null;
//   farmID: number;
//   clientID?: number;
//   date: string;
//   products: ProductOrderType[];
//   discount?: APIDiscountTransactionType;
//   message?: string;
//   paymentMethod: string;
//   total: number;
// };

// /**
//  * All of the information needed to create an order on the server
//  */
// export type PostTransactionRequestType = {
//   clientID?: number;
//   farmID: number;
//   productOrders: ProductOrderType[];
//   paymentMethod: PaymentTypes;
//   farmCode?: string;
//   discountCode?: string;
//   message?: string;
// };

/**
 * All of the information needed to calculate an order on the server
 */
// export type GetTransactionRequestType = {
//   farmID: number;
//   productOrders: ProductOrderType[];
//   clientID?: number;
//   discountCode?: string;
// };

export type ClientDiscountType = {
  discountCode: string;
  discountTotal: number;
  discountPercentage: number;
  totalAfterDiscount: number;
  discountMessage?: string;
};

export type GenericObjectType = { [key: string]: string | number | boolean };

// Response types
export type AppResponseType = {
  ok: boolean;
  status: number;
};

export type ErrorResponseType = AppResponseType & {
  error: string;
};

export type UserResponseType = AppResponseType & {
  data: {
    user: FarmonUserType;
    message?: string;
  };
};

export type FarmResponseType = AppResponseType & {
  data: {
    farm: FarmProfileClientViewType;
    message?: string;
  };
};

export type FarmsResponseType = AppResponseType & {
  data: {
    farms: FarmProfileClientViewType[];
    message?: string;
  };
};

export type MessageType = {
  id: number;
  date: string;
  farmId: number;
  userId: number;
  toFarm: boolean;
  message: string;
};

export type UserMessageReturnType = {
  date: MessageType["date"];
  farmName: FarmProfileClientViewType["name"];
  userEmail: FarmonUserType["email"];
  toFarm: MessageType["toFarm"];
  message: MessageType["message"];
};

export type UserProfileSettingsType = {
  theme: "light" | "dark";
};
/**
 * Type that are dependent on the server response.
 * These types are used to map the server response to the client side.
 */

export type UserProfileType = {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  phone: string;
  address: string;
  birth_date: string;
  profile_picture_url: string;
  last_visit: string;
  date_joined: string;
  settings: UserProfileSettingsType;
};

export type UserFarmonProfileType = UserProfileType & {
  saved_farms: number[]; // json serialized FarmType[];
  notifications: FarmNotificationType[];
  messages: MessageServerType[];
  is_farmer: boolean;
  // reviews: string[]; // json serialized ReviewType[];
};

/* Farm types */

type DailyHoursType = {
  open: string;
  close: string;
  is_closed?: boolean;
  is_24_hours?: boolean;
};

// Signature expected on the server as well as return from the server .
export type WeekdayServerType = {
  monday: DailyHoursType;
  tuesday: DailyHoursType;
  wednesday: DailyHoursType;
  thursday: DailyHoursType;
  friday: DailyHoursType;
  saturday: DailyHoursType;
  sunday: DailyHoursType;
};

export type FarmNotificationType = {
  farm_id: number;
  message?: string;
  creation_date: string;
};

export type UserNotificationType = {
  farmID: FarmProfileClientViewType["id"];
  notifications: (FarmNotificationType & {
    is_read: string;
  })[];
};

// Used for both farms and users.
export type MessageServerType = {
  message: "string";
  to_id: number;
  from_id: number;
  creation_date: string;
  is_read: boolean;
};

export type LocationServerType = {
  address: string;
  coordinates: {
    lat: number;
    lng: number;
  };
};

/* Request and return types expected to/from the apis */

export type APIListReturnType = {
  count: number;
  next: string;
  previous: string;
  results: {
    name: string;
    url: string;
  }[];
};

export type APIDetailReturnType = {
  abilities: string;
  height: string;
};

export type ApiResponseType = {
  ok: boolean;
  status: number;
  error?: string;
  data?: unknown;
};

/** START Types that exactly match the signatures of the server */

// Type returned from server for farms.
export type FarmProductClientType = {
  product_name: string;
  price_per_unit: number;
  quantity_in_stock: number;
  unit: string;
  image_url?: string;
};

// Type sent to the server.
export type DiscountServerType = {
  discount_code: string;
  discount_percentage: number; //float
  expiration: string;
  discount_message?: string;
};

// Type returned from server.
export type DiscountClientType = DiscountServerType & {
  discount_total: number;
  total_after_discount: number;
};

export type PaymentTypes = "CASH" | "VENMO" | "ZELLE";

// Only the name and location fields for a generic location.
export type GenericFarmProfileType = {
  name: string;
  location: LocationServerType;
};

// The expected fields from the server response for a user.
export type FarmProfileClientViewType = {
  id: number;
  name: string;
  farm_type: -1 | 0 | 1 | 2; // -1 = None, 0 = Unlisted, 1 = Farm store, 2 = Farm stand
  products: FarmProductClientType[];
  location: LocationServerType;
  phone: string;
  payment_methods: PaymentTypes[];
  hours: WeekdayServerType;
  description: string;
  // image_urls: string[]; // Todo: Feature
};

// The expected fields from the server response for a farm.
export type FarmProfileTypeFarmView = FarmProfileClientViewType & {
  discounts: DiscountType[]; // json serialized DiscountType[];
  payment_code: string;
  notifications: FarmNotificationType[];
  messages: MessageServerType[];
  // reviews: string[];
};

// Type expected fields to server for saving farm data.
export type FarmServerCreateType = {
  name: string;
  farm_type: -1 | 0 | 1 | 2; // -1 = Unlisted, 0 = Other, 1 = Farm store, 2 = Farm stand
  products: FarmProductClientType[];
  location: LocationServerType;
  phone: string;
  payment_methods: PaymentTypes[];
  hours: WeekdayServerType;
  description: string;
  payment_code: string;
  // image_urls: string[]; // Todo: Feature
};

// Type returned from server for transactions.
export type TransactionProductClientType = {
  product_name: string;
  price_per_unit: number;
  quantity_sold: number;
  unit: string;
  image_url?: string;
};

export type TransactionProductType = {
  product_name: string; // name of the product
  quantity: number; // quantity of the product
};

// The expected fields to server for creating a transaction.
// User needs to be signed in as the server pulls the user's information from the JWT token.
export type TransactionServerType = {
  farm_id: number;
  payment_method: PaymentTypes;
  products: TransactionProductType[]; // array of products returned from transaction
  payment_code?: string; // payment code for the transaction (if any, e.g. a code for a farm's payment system)
  discount_code?: string; // optional, if the user has a discount code to apply
  message?: string; // optional, a message to the farm
};

// The expected fields returned from the server when fetching transactions
// * Only on object if the transaction was saved
export type TransactionClientType = {
  id?: number; // *
  farmon_farm: number; // *
  farmon_client: number; // *
  date: string; // * date of the transaction in ISO format
  farmon_farm_name: string; // farm name
  farmon_client_email: string; // client id (user who made the transaction)
  products: TransactionProductClientType[]; // array of products ordered
  discount: DiscountClientType | Record<string, never>; // discount applied to the transaction, if any
  total: number; // total amount of the transaction after any discounts
  payment_method: PaymentTypes; // payment method used for the transaction
  message?: string; // optional message to the farm
};

/** END Types that exactly match the signatures of the server */
