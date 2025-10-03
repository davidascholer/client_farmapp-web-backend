import { fetchWithHeaders, validateResponse } from "@/app/api/util/util";
import {
  ApiResponseType,
  DiscountServerType,
  FarmServerCreateType,
  FarmProfileClientViewType,
  FarmNotificationType,
  TransactionServerType,
  TransactionClientType,
  UserFarmonProfileType,
  FarmProfileTypeFarmView,
  FarmProductClientType,
} from "@/shared/types";

/**
 * Get a list of all of the farms
 * @host /farmon_farms/
 * @returns a list of farms
 */
export const getFarms = async (): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_farms/farms/", {
    method: "GET",
  });

  const data = await response.json();
  const returnResponse = validateResponse(
    response,
    data,
    data.farms as FarmProfileClientViewType[]
  );
  return returnResponse;
};

/**
 * Get all of the unlisted farms from the farm data on the server.
 * @host /farmon_farms/get_unlisted_farms/
 * @returns an api response with a status response along with either data object or an error string
 */
export const getUnlistedFarms = async (): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_farms/get_unlisted_farms/", {
    method: "GET",
  });

  const data = await response.json();
  const returnResponse = validateResponse(
    response,
    data,
    data.farms as FarmProfileClientViewType[]
  );
  return returnResponse;
};

/**
 * Get a farm with a given id
 * @host /farmon_farms/get_farm_by_id/
 * @returns a list of farms
 */
export const getFarmById = async ({ farm_id }: { farm_id: number }) => {
  const response = await fetchWithHeaders("/farmon_farms/get_farm_by_id/", {
    method: "POST",
    body: {
      farm_id,
    },
  });

  const data = await response.json();
  const returnResponse = validateResponse(
    response,
    data,
    data.farm as FarmProfileClientViewType
  );
  return returnResponse;
};

/**
 * Get the currently logged in users farm
 * @host /farmon_farms/farm_user_farm/
 * @headers Authorization token with a JWT prefix
 * @returns a response with user data
 */
export const getUsersFarm = async ({
  authToken,
}: {
  authToken: string;
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_farms/farm_user_farm/", {
    method: "GET",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
  });

  const data = await response.json();

  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: data.error,
    };
  }

  const farmData = data.farm as FarmProfileClientViewType;

  return {
    ok: true,
    status: response.status,
    data: farmData
  };
};

/**
 * Create a new farm if the user doesn't already have one.
 * @host /farmon_farms/farm_user_farm/
 * @headers Authorization token with a JWT prefix
 * @param email
 * @param password
 * @param code
 * @returns a basic response
 */

export const createFarm = async ({
  authToken,
  newFarm,
}: {
  authToken: string;
  newFarm: FarmServerCreateType;
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_farms/farm_user_farm/", {
    method: "POST",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
    body: {
      name: newFarm.name,
      farm_type: newFarm.farm_type,
      location: newFarm.location,
      payment_methods: newFarm.payment_methods,
      products: newFarm.products,
      hours: newFarm.hours,
      phone: newFarm.phone,
      description: newFarm.description,
      payment_code: newFarm.payment_code,
    },
  });
  const responseData = await response.json();

  if (response.status !== 201) {
    return {
      ok: false,
      status: response.status,
      error: responseData.error,
    };
  }
  return {
    ok: true,
    status: response.status,
    data: responseData,
  };
};

/**
 * Get the farm type for a farm.
 * Must be logged in with a farm attached to account.
 * @host /farmon_farms/farm_name/
 * @headers Authorization token with a JWT prefix
 * @param authToken
 * @returns an api response with a status response along with either data object or an error string
 */
export const getFarmName = async ({
  authToken,
}: {
  authToken: string;
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_farms/farm_name/", {
    method: "GET",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
  });
  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }
  const data = (await response.json()) as {
    name: FarmProfileClientViewType["name"];
  };
  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Set the farm type for a farm.
 * Must be logged in with a farm attached to account.
 * @host /farmon_farms/farm_name/
 * @headers Authorization token with a JWT prefix
 * @param authToken
 * @param name
 * @returns an api response with a status response along with either data object or an error string
 */
export const setFarmName = async ({
  authToken,
  name,
}: {
  authToken: string;
  name: FarmProfileClientViewType["name"];
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_farms/farm_name/", {
    method: "POST",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
    body: {
      name,
    },
  });
  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }
  const data = (await response.json()) as {
    name: FarmProfileClientViewType["name"];
  };
  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Get the farm type for a specified farm id.
 * All accessible.
 * @host /farmon_farms/farm_get_farm_name_by_id/
 * @returns an api response with a status response along with either data object or an error string
 */
export const getFarmNameFromFarmId = async ({
  farm_id,
}: {
  farm_id: number;
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders(
    "/farmon_farms/farm_get_farm_name_by_id/",
    {
      method: "POST",
      body: {
        farm_id,
      },
    }
  );
  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }
  const data = (await response.json()) as {
    name: FarmProfileClientViewType["name"];
    message: string;
  };
  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Get the farm type for a farm.
 * Must be logged in with a farm attached to account.
 * @host /farmon_farms/farm_type/
 * @headers Authorization token with a JWT prefix
 * @param authToken
 * @returns an api response with a status response along with either data object or an error string
 */
export const getFarmType = async ({
  authToken,
}: {
  authToken: string;
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_farms/farm_type/", {
    method: "GET",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
  });
  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }
  const data = (await response.json()) as {
    farm_type: FarmProfileClientViewType["farm_type"];
  };
  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Set the farm type for a farm.
 * Must be logged in with a farm attached to account.
 * @host /farmon_farms/farm_type/
 * @headers Authorization token with a JWT prefix
 * @param authToken
 * @param farm_type
   0 = Other
   1 = Farm Store
   2 = Farm Stand
 * @returns an api response with a status response along with either data object or an error string
 */
export const setFarmType = async ({
  authToken,
  farm_type,
}: {
  authToken: string;
  farm_type: FarmProfileClientViewType["farm_type"];
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_farms/farm_type/", {
    method: "POST",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
    body: {
      farm_type,
    },
  });
  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }
  const data = (await response.json()) as {
    farm_type: FarmProfileClientViewType["farm_type"];
  };
  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Get the farm type for a specified farm id.
 * All accessible.
 * @host /farmon_farms/farm_get_farm_type_by_id/
 * @returns an api response with a status response along with either data object or an error string
 */
export const getFarmTypeFromFarmId = async ({
  farm_id,
}: {
  farm_id: number;
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders(
    "/farmon_farms/farm_get_farm_type_by_id/",
    {
      method: "POST",
      body: {
        farm_id,
      },
    }
  );
  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }
  const data = (await response.json()) as {
    farm_type: FarmProfileClientViewType["farm_type"];
    message: string;
  };
  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Get all payment methods for a farm.
 * Must be logged in with a farm attached to account.
 * @host /farmon_farms/farm_payment_methods/
 * @headers Authorization token with a JWT prefix
 * @param authToken
 * @returns an api response with a status response along with either data object or an error string
 */
export const getFarmPaymentMethods = async ({
  authToken,
}: {
  authToken: string;
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders(
    "/farmon_farms/farm_payment_methods/",
    {
      method: "GET",
      headers: {
        Authorization: `JWT ${authToken}`,
      },
    }
  );
  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }
  const data = (await response.json()) as {
    payment_methods: FarmProfileClientViewType["payment_methods"];
  };
  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Set payment methods for a farm.
 * Must be logged in with a farm attached to account.
 * @host /farmon_farms/farm_payment_methods/
 * @headers Authorization token with a JWT prefix
 * @param authToken
 * @param payment_methods
 * @returns an api response with a status response along with either data object or an error string
 */
export const setFarmPaymentMethods = async ({
  authToken,
  payment_methods,
}: {
  authToken: string;
  payment_methods: FarmProfileClientViewType["payment_methods"];
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders(
    "/farmon_farms/farm_payment_methods/",
    {
      method: "POST",
      headers: {
        Authorization: `JWT ${authToken}`,
      },
      body: {
        payment_methods,
      },
    }
  );
  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }
  const data = (await response.json()) as {
    payment_methods: FarmProfileClientViewType["payment_methods"];
    message: string;
  };
  console.debug("data", data);
  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Get the farm payment methods for a specified farm id.
 * All accessible.
 * @host /farmon_farms/farm_get_payment_methods_by_id/
 * @returns an api response with a status response along with either data object or an error string
 */
export const getFarmPaymentMethodsFromFarmId = async ({
  farm_id,
}: {
  farm_id: number;
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders(
    "/farmon_farms/farm_get_payment_methods_by_id/",
    {
      method: "POST",
      body: {
        farm_id,
      },
    }
  );
  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }
  const data = (await response.json()) as {
    payment_methods: FarmProfileClientViewType["payment_methods"];
  };

  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Get all products for a farm.
 * Must be logged in with a farm attached to account.
 * @host /farmon_farms/farm_product/
 * @headers Authorization token with a JWT prefix
 * @param authToken
 * @returns an api response with a status response along with either data object or an error string
 */
export const getProductsFromFarm = async ({
  authToken,
}: {
  authToken: string;
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_farms/farm_product/", {
    method: "GET",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
  });
  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }
  const data = (await response.json()) as {
    discount: FarmProfileTypeFarmView["products"];
  };
  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Add a product to a farm.
 * Must be logged in with a farm attached to account.
 * @host /farmon_farms/farm_product/
 * @headers Authorization token with a JWT prefix
 * @param authToken
 * @param product_name
 * @param price_per_unit
 * @param quantity_in_stock
 * @param unit
 * @returns an api response with a status response along with either data object or an error string
 */
export const addProductToFarm = async ({
  authToken,
  product_name,
  price_per_unit,
  quantity_in_stock,
  unit,
}: {
  authToken: string;
} & FarmProductClientType): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_farms/farm_product/", {
    method: "POST",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
    body: {
      product_name,
      price_per_unit,
      quantity_in_stock,
      unit,
    },
  });
  if (response.status !== 201) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }
  const data = (await response.json()) as {
    products: FarmProfileTypeFarmView["products"];
  };
  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Replace a product's info in a farm.
 * Must be logged in with a farm attached to account.
 * @host /farmon_farms/farm_product/
 * @headers Authorization token with a JWT prefix
 * @param authToken
 * @param product_name
 * @param price_per_unit
 * @param quantity_in_stock
 * @param unit
 * @returns an api response with a status response along with either data object or an error string
 */
export const replaceFarmProductByName = async ({
  authToken,
  product_name,
  price_per_unit,
  quantity_in_stock,
  unit,
}: {
  authToken: string;
} & FarmProductClientType): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_farms/farm_product/", {
    method: "PATCH",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
    body: {
      product_name,
      price_per_unit,
      quantity_in_stock,
      unit,
    },
  });

  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }
  const data = (await response.json()) as {
    farm: FarmProfileTypeFarmView["products"];
  };

  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Delete a product from a farm.
 * Must be logged in with a farm attached to account.
 * @host /farmon_farms/farm_product/
 * @headers Authorization token with a JWT prefix
 * @param authToken
 * @param product_name
 * @returns an api response with a status response along with either data object or an error string
 */
export const deleteProductFromFarm = async ({
  authToken,
  product_name,
}: {
  authToken: string;
  product_name: FarmProductClientType["product_name"];
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_farms/farm_product/", {
    method: "DELETE",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
    body: {
      product_name,
    },
  });
  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }
  const data = (await response.json()) as {
    message: string;
    products: FarmProfileTypeFarmView["products"];
  };
  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Update just the inventory of a product in a farm.
 * Must be logged in with a farm attached to account.
 * @host /farmon_farms/farm_update_product_inventory/
 * @headers Authorization token with a JWT prefix
 * @param authToken
 * @param product_name
 * @returns an api response with a status response along with either data object or an error string
 */
export const updateProductFromFarm = async ({
  authToken,
  product_name,
  quantity_in_stock,
}: {
  authToken: string;
  product_name: FarmProductClientType["product_name"];
  quantity_in_stock: FarmProductClientType["quantity_in_stock"];
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders(
    "/farmon_farms/farm_update_product_inventory/",
    {
      method: "PATCH",
      headers: {
        Authorization: `JWT ${authToken}`,
      },
      body: {
        product_name,
        quantity_in_stock,
      },
    }
  );
  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }
  const data = (await response.json()) as {
    message: string;
    products: FarmProfileTypeFarmView["products"];
  };
  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Update the location of a user's farm.
 * Must be logged in with a farm attached to account.
 * @host /farmon_farms/farm_location/
 * @headers Authorization token with a JWT prefix
 * @param authToken
 * @param location
 * @returns an api response with a status response along with either data object or an error string
 */
export const updateFarmLocation = async ({
  authToken,
  location,
}: {
  authToken: string;
  location: FarmProfileTypeFarmView["location"];
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_farms/farm_location/", {
    method: "POST",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
    body: {
      location,
    },
  });
  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }
  const data = (await response.json()) as {
    location: FarmProfileTypeFarmView["location"];
  };
  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Update the hours of a user's farm.
 * Must be logged in with a farm attached to account.
 * @host /farmon_farms/farm_hours/
 * @headers Authorization token with a JWT prefix
 * @param authToken
 * @param hours
 * @returns an api response with a status response along with either data object or an error string
 */
export const updateFarmHours = async ({
  authToken,
  hours,
}: {
  authToken: string;
  hours: FarmProfileTypeFarmView["hours"];
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_farms/farm_hours/", {
    method: "POST",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
    body: {
      hours,
    },
  });
  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }
  const data = (await response.json()) as {
    hours: FarmProfileTypeFarmView["hours"];
  };
  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Update the payment code of a user's farm.
 * Must be logged in with a farm attached to account.
 * @host /farmon_farms/farm_payment_code/
 * @headers Authorization token with a JWT prefix
 * @param authToken
 * @param payment_code
 * @returns an api response with a status response along with either data object or an error string
 */
export const updateFarmPaymentCode = async ({
  authToken,
  payment_code,
}: {
  authToken: string;
  payment_code: FarmProfileTypeFarmView["payment_code"];
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_farms/farm_payment_code/", {
    method: "POST",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
    body: {
      payment_code,
    },
  });
  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }
  const data = (await response.json()) as {
    payment_code: FarmProfileTypeFarmView["payment_code"];
  };
  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Update the phone number of a user's farm.
 * Must be logged in with a farm attached to account.
 * @host /farmon_farms/farm_phone/
 * @headers Authorization token with a JWT prefix
 * @param authToken
 * @param phone
 * @returns an api response with a status response along with either data object or an error string
 */
export const updateFarmPhone = async ({
  authToken,
  phone,
}: {
  authToken: string;
  phone: FarmProfileTypeFarmView["phone"];
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_farms/farm_phone/", {
    method: "POST",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
    body: {
      phone,
    },
  });
  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }
  const data = (await response.json()) as {
    phone: FarmProfileTypeFarmView["phone"];
  };
  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Update the description of a user's farm.
 * Must be logged in with a farm attached to account.
 * @host /farmon_farms/farm_description/
 * @headers Authorization token with a JWT prefix
 * @param authToken
 * @param description
 * @returns an api response with a status response along with either data object or an error string
 */
export const updateFarmDescription = async ({
  authToken,
  description,
}: {
  authToken: string;
  description: FarmProfileTypeFarmView["description"];
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_farms/farm_description/", {
    method: "POST",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
    body: {
      description,
    },
  });
  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }
  const data = (await response.json()) as {
    description: FarmProfileTypeFarmView["description"];
  };
  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Get all notifications for a farm.
 * Must be logged in with a farm attached to account.
 * @host /farmon_farms/farm_notification/
 * @headers Authorization token with a JWT prefix
 * @param auth_token
 * @returns an api response with a status response along with either data object or an error string
 */
export const getFarmNotifications = async ({
  authToken,
}: {
  authToken: string;
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_farms/farm_notification/", {
    method: "GET",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
  });
  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }
  const data = (await response.json()) as {
    notifications: FarmProfileTypeFarmView["notifications"];
  };
  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Add a notification to a farm.
 * Must be logged in with a farm attached to account.
 * @host /farmon_farms/farm_notification/
 * @headers Authorization token with a JWT prefix
 * @param auth_token
 * @param message
 * @returns an api response with a status response along with either data object or an error string
 */
export const addFarmNotification = async ({
  authToken,
  message,
}: {
  authToken: string;
  message: FarmNotificationType["message"];
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_farms/farm_notification/", {
    method: "POST",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
    body: {
      message,
    },
  });
  if (response.status !== 201) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }
  const data = (await response.json()) as {
    notifications: FarmNotificationType[];
  };
  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Delete a notifications for a farm.
 * Must be logged in with a farm attached to account.
 * @host /farmon_farms/farm_notification/
 * @headers Authorization token with a JWT prefix
 * @param auth_token
 * @param message
 * @returns an api response with a status response along with either data object or an error string
 */
export const deleteFarmNotification = async ({
  authToken,
  creation_date,
}: {
  authToken: string;
  creation_date: FarmNotificationType["creation_date"];
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_farms/farm_notification/", {
    method: "DELETE",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
    body: {
      creation_date,
    },
  });
  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }
  const data = (await response.json()) as {
    notifications: FarmNotificationType[];
  };
  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Get all messages for a farm.
 * Must be logged in with a farm attached to account.
 * @host /farmon_farms/farm_messages/
 * @headers Authorization token with a JWT prefix
 * @param auth_token
 * @returns an api response with a status response along with either data object or an error string
 */
export const getFarmMessages = async ({
  authToken,
}: {
  authToken: string;
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_farms/farm_messages/", {
    method: "GET",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
  });
  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }
  const data = (await response.json()) as {
    messages: FarmProfileTypeFarmView["messages"];
  };
  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Add a message from a farm to both the farm and the specified user.
 * Must be logged in with a farm attached to account.
 * @host /farmon_farms/farm_messages/
 * @headers Authorization token with a JWT prefix
 * @param auth_token
 * @param user_id
 * @param message
 * @returns an api response with a status response along with either data object or an error string
 */
export const addFarmMessage = async ({
  authToken,
  user_id,
  message,
}: {
  authToken: string;
  user_id: number;
  message: FarmNotificationType["message"];
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_farms/farm_messages/", {
    method: "POST",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
    body: {
      message,
      user_id,
    },
  });
  if (response.status !== 201) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }
  const data = (await response.json()) as {
    messages: FarmProfileTypeFarmView["messages"];
  };

  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Delete a message for a farm.
 * Must be logged in with a farm attached to account.
 * @host /farmon_farms/farm_messages/
 * @headers Authorization token with a JWT prefix
 * @param auth_token
 * @param message
 * @returns an api response with a status response along with either data object or an error string
 */
export const deleteFarmMessage = async ({
  authToken,
  creation_date,
}: {
  authToken: string;
  creation_date: FarmNotificationType["creation_date"];
}) => {
  const response = await fetchWithHeaders("/farmon_farms/farm_messages/", {
    method: "DELETE",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
    body: {
      creation_date,
    },
  });
  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }
  const data = (await response.json()) as {
    messages: FarmProfileTypeFarmView["messages"];
  };
  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Clear all messages for a farm.
 * Must be logged in with a farm attached to account.
 * @host /farmon_farms/farm_clear_messages/
 * @headers Authorization token with a JWT prefix
 * @param auth_token
 * @returns an api response with a status response along with either data object or an error string
 */
export const clearAllFarmMessages = async ({
  authToken,
}: {
  authToken: string;
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders(
    "/farmon_farms/farm_clear_messages/",
    {
      method: "POST",
      headers: {
        Authorization: `JWT ${authToken}`,
      },
    }
  );
  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }
  const data = (await response.json()) as {
    messages: FarmProfileTypeFarmView["messages"];
  };
  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Get all discounts for a farm.
 * Must be logged in with a farm attached to account.
 * @host /farmon_farms/farm_discount/
 * @headers Authorization token with a JWT prefix
 * @param authToken
 * @returns an api response with a status response along with either data object or an error string
 */
export const getDiscountsFromFarm = async ({
  authToken,
}: {
  authToken: string;
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_farms/farm_discount/", {
    method: "GET",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
  });
  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }
  const data = (await response.json()) as {
    discounts: FarmProfileTypeFarmView["discounts"];
  };
  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Get all discounts for a farm.
 * Must be logged in with a farm attached to account.
 * @host /farmon_farms/farm_discount/
 * @headers Authorization token with a JWT prefix
 * @param auth_token
 * @param discount_code
 * @param discount_message
 * @param expiration
 * @param discount_percentage
 * @returns an api response with a status response along with either data object or an error string
 */
export const addDiscountToFarm = async ({
  authToken,
  discount_code,
  discount_message,
  expiration,
  discount_percentage,
}: { authToken: string } & DiscountServerType): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_farms/farm_discount/", {
    method: "POST",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
    body: {
      discount_code,
      discount_message,
      expiration,
      discount_percentage,
    },
  });
  if (response.status !== 201) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }
  const data = (await response.json()) as {
    discounts: FarmProfileTypeFarmView["discounts"];
  };
  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Delete a discount from a farm.
 * Must be logged in with a farm attached to account.
 * @host /farmon_farms/farm_discount/
 * @headers Authorization token with a JWT prefix
 * @param authToken
 * @param discount_code
 * @returns an api response with a status response along with either data object or an error string
 */
export const deleteDiscountFromFarm = async ({
  authToken,
  discount_code,
}: {
  authToken: string;
  discount_code: DiscountServerType["discount_code"];
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_farms/farm_discount/", {
    method: "DELETE",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
    body: {
      discount_code,
    },
  });
  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }
  return {
    ok: true,
    status: response.status,
    data: {},
  };
};

/**
 * Get the transactions for the user.
 * Must be logged in with a farm attached to account.
 * @host /farmon_transactions/get_user_transactions/
 * @headers Authorization token with a JWT prefix
 * @param authToken
 * @returns an api response with a status response along with either data object or an error string
 */
export const getUserTransactions = async ({
  authToken,
}: {
  authToken: string;
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders(
    "/farmon_transactions/get_user_transactions/",
    {
      method: "GET",
      headers: {
        Authorization: `JWT ${authToken}`,
      },
    }
  );
  const data = await response.json();

  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: data.error as string,
    };
  }

  return {
    ok: true,
    status: response.status,
    data: data.transactions as TransactionClientType[],
  };
};

/**
 * Get the transactions for a user's farm.
 * Must be logged in with a farm attached to account.
 * @host /farmon_transactions/get_farm_transactions/
 * @headers Authorization token with a JWT prefix
 * @param authToken
 * @returns an api response with a status response along with either data object or an error string
 */
export const getUserFarmTransactions = async ({
  authToken,
}: {
  authToken: string;
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders(
    "/farmon_transactions/get_farm_transactions/",
    {
      method: "GET",
      headers: {
        Authorization: `JWT ${authToken}`,
      },
    }
  );
  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }

  const data = (await response.json()) as {
    transactions: TransactionClientType[];
  };
  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Create a transaction for reference only.
 * Only users, not farms, can create transactions.
 * Must be logged in with a farm attached to account.
 * @host /farmon_transactions/create_transaction/
 * @headers Authorization token with a JWT prefix
 * @param authToken
 * @param farm_id
 * @param payment_method
 * @param discount_code
 * @param message
 * @param products
 * @param payment_code
 * @returns an api response with a status response along with either data object or an error string
 */
export const createMockTransaction = async ({
  authToken,
  farm_id,
  payment_method,
  discount_code,
  message,
  products,
}: {
  authToken: string;
} & TransactionServerType): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders(
    "/farmon_transactions/create_transaction/",
    {
      method: "POST",
      headers: {
        Authorization: `JWT ${authToken}`,
      },
      body: {
        farm_id,
        payment_method,
        discount_code,
        message,
        products,
      },
    }
  );
  const data = await response.json();

  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: data.error as string,
    };
  }

  return {
    ok: true,
    status: response.status,
    data: data as TransactionClientType,
  };
};

/**
 * Create a transaction and save all state on the server.
 * Only users, not farms, can create transactions.
 * Must be logged in with a farm attached to account.
 * Same as createMockTransaction, but with payment_code.
 * @host /farmon_transactions/create_transaction/
 * @headers Authorization token with a JWT prefix
 * @param authToken
 * @param farm_id
 * @param payment_method
 * @param discount_code
 * @param message
 * @param products
 * @param payment_code
 * @returns an api response with a status response along with either data object or an error string
 */
export const createTransaction = async ({
  authToken,
  farm_id,
  payment_method,
  discount_code,
  message,
  products,
  payment_code,
}: {
  authToken: string;
} & TransactionServerType): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders(
    "/farmon_transactions/create_transaction/",
    {
      method: "POST",
      headers: {
        Authorization: `JWT ${authToken}`,
      },
      body: {
        farm_id,
        payment_method,
        discount_code,
        message,
        products,
        payment_code,
      },
    }
  );
  const data = await response.json();

  if (response.status !== 201) {
    return {
      ok: false,
      status: response.status,
      error: data.error as string,
    };
  }

  return {
    ok: true,
    status: response.status,
    data: data as TransactionClientType,
  };
};

/**
 * Get the profile for a user.
 * Must be logged in with a farm attached to account.
 * @host /farmon_users/get_user_profile/
 * @headers Authorization token with a JWT prefix
 * @param authToken
 * @returns an api response with a status response along with either data object or an error string
 */
export const getUserProfile = async ({
  authToken,
}: {
  authToken: string;
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_users/get_user_profile/", {
    method: "GET",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
  });
  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }

  const data = (await response.json()) as { profile: UserFarmonProfileType };
  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Get the saved farms from a profile for a user.
 * Must be logged in with a farm attached to account.
 * @host /farmon_users/saved_farms/
 * @headers Authorization token with a JWT prefix
 * @param authToken
 * @returns an api response with a status response along with either data object or an error string
 */
export const getUserProfileSavedFarms = async ({
  authToken,
}: {
  authToken: string;
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_users/saved_farms/", {
    method: "GET",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
  });
  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }

  const data = (await response.json()) as {
    profile: UserFarmonProfileType["saved_farms"];
  };
  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Add a saved farm to a user's profile.
 * Must be logged in with a farm attached to account.
 * @host /farmon_users/saved_farms/
 * @headers Authorization token with a JWT prefix
 * @param authToken
 * @param farm_id
 * @returns an api response with a status response along with either data object or an error string
 */
export const addUserProfileSavedFarms = async ({
  authToken,
  farm_id,
}: {
  authToken: string;
  farm_id: number;
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_users/saved_farms/", {
    method: "POST",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
    body: {
      farm_id,
    },
  });
  if (response.status !== 201) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }

  const data = (await response.json()) as {
    saved_farms: UserFarmonProfileType["saved_farms"];
  };
  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Remove a saved farm to a user's profile.
 * Must be logged in with a farm attached to account.
 * @host /farmon_users/saved_farms/
 * @headers Authorization token with a JWT prefix
 * @param authToken
 * @param farm_id
 * @returns an api response with a status response along with either data object or an error string
 */
export const removeUserProfileSavedFarms = async ({
  authToken,
  farm_id,
}: {
  authToken: string;
  farm_id: number;
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_users/saved_farms/", {
    method: "DELETE",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
    body: {
      farm_id,
    },
  });
  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }

  const data = (await response.json()) as {
    saved_farms: UserFarmonProfileType["saved_farms"];
  };
  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Get the messages from a profile for a user.
 * Must be logged in with a farm attached to account.
 * @host /farmon_users/messages/
 * @headers Authorization token with a JWT prefix
 * @param authToken
 * @returns an api response with a status response along with either data object or an error string
 */
export const getUserProfileMessages = async ({
  authToken,
}: {
  authToken: string;
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_users/messages/", {
    method: "GET",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
  });
  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }

  const data = (await response.json()) as {
    profile: UserFarmonProfileType["messages"];
  };
  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Create a message from a profile and send to both a user and a farm.
 * Must be logged in with a farm attached to account.
 * @host /farmon_users/messages/
 * @headers Authorization token with a JWT prefix
 * @param authToken
 * @param farm_id
 * @param message
 * @returns an api response with a status response along with either data object or an error string
 */
export const createUserProfileMessage = async ({
  authToken,
  farm_id,
  message,
}: {
  authToken: string;
  farm_id: number;
  message: string;
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_users/messages/", {
    method: "POST",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
    body: {
      farm_id,
      message,
    },
  });
  if (response.status !== 201) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }

  const data = (await response.json()) as {
    messages: UserFarmonProfileType["messages"];
  };
  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Set a message's is_read property to true.
 * Must be logged in with a farm attached to account.
 * @host /farmon_users/messages/
 * @headers Authorization token with a JWT prefix
 * @param authToken
 * @param creation_date
 * @returns an api response with a status response along with either data object or an error string
 */
export const setUserProfileMessageToRead = async ({
  authToken,
  creation_date,
}: {
  authToken: string;
  creation_date: string;
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_users/messages/", {
    method: "PATCH",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
    body: {
      creation_date,
    },
  });

  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }

  const data = (await response.json()) as {
    messages: UserFarmonProfileType["messages"];
  };

  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Delete a message from a profile.
 * Must be logged in with a farm attached to account.
 * @host /farmon_users/messages/
 * @headers Authorization token with a JWT prefix
 * @param authToken
 * @param creation_date
 * @returns an api response with a status response along with either data object or an error string
 */
export const deleteUserProfileMessage = async ({
  authToken,
  creation_date,
}: {
  authToken: string;
  creation_date: string;
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_users/messages/", {
    method: "DELETE",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
    body: {
      creation_date,
    },
  });

  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }

  const data = (await response.json()) as {
    messages: UserFarmonProfileType["messages"];
  };

  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Clear all messages for a user.
 * Must be logged in with a farm attached to account.
 * @host /farmon_users/clear_messages/
 * @headers Authorization token with a JWT prefix
 * @param auth_token
 * @returns an api response with a status response along with either data object or an error string
 */
export const clearAllUserProfileMessages = async ({
  authToken,
}: {
  authToken: string;
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_users/clear_messages/", {
    method: "POST",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
  });
  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }
  const data = (await response.json()) as {
    messages: UserFarmonProfileType["messages"];
  };

  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Get the notifications from a profile for a user.
 * Must be logged in with a farm attached to account.
 * @host /farmon_users/notifications/
 * @headers Authorization token with a JWT prefix
 * @param authToken
 * @returns an api response with a status response along with either data object or an error string
 */
export const getUserProfileNotifications = async ({
  authToken,
}: {
  authToken: string;
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_users/notifications/", {
    method: "GET",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
  });
  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }

  const data = (await response.json()) as {
    notifications: UserFarmonProfileType["notifications"];
  };
  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Add a notification, using the farm's signature, to a user.
 * Must be logged in with a farm attached to account.
 * @host /farmon_users/notifications/
 * @headers Authorization token with a JWT prefix
 * @param authToken
 * @param farm_id
 * @param message
 * @param creation_date
 * @returns an api response with a status response along with either data object or an error string
 */
export const addUserProfileNotification = async ({
  authToken,
  farm_id,
  message,
  creation_date,
}: {
  authToken: string;
  farm_id: number;
  message: string;
  creation_date: string;
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_users/notifications/", {
    method: "POST",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
    body: {
      farm_id,
      message,
      creation_date,
    },
  });

  if (response.status !== 201) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }

  const data = (await response.json()) as {
    notifications: UserFarmonProfileType["notifications"];
  };
  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Change a notification's is_read value to true.
 * Must be logged in with a farm attached to account.
 * @host /farmon_users/notifications/
 * @headers Authorization token with a JWT prefix
 * @param authToken
 * @param creation_date
 * @returns an api response with a status response along with either data object or an error string
 */
export const setUserProfileNotificationToRead = async ({
  authToken,
  creation_date,
}: {
  authToken: string;
  creation_date: string;
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_users/notifications/", {
    method: "PATCH",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
    body: {
      creation_date,
    },
  });
  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }

  const data = (await response.json()) as {
    notifications: UserFarmonProfileType["notifications"];
  };
  return {
    ok: true,
    status: response.status,
    data,
  };
};

/**
 * Delete a notifications from a profile for a user.
 * Notifications are automatically deleted after 30 days.
 * Notifications are added from saved farms if less than 30 days old.
 * Must be logged in with a farm attached to account.
 * @host /farmon_users/notifications/
 * @headers Authorization token with a JWT prefix
 * @param authToken
 * @returns an api response with a status response along with either data object or an error string
 */
export const removeUserProfileNotification = async ({
  authToken,
  creation_date,
}: {
  authToken: string;
  creation_date: string;
}): Promise<ApiResponseType> => {
  const response = await fetchWithHeaders("/farmon_users/notifications/", {
    method: "DELETE",
    headers: {
      Authorization: `JWT ${authToken}`,
    },
    body: {
      creation_date,
    },
  });

  if (response.status !== 200) {
    return {
      ok: false,
      status: response.status,
      error: (response as ApiResponseType).error,
    };
  }

  const data = (await response.json()) as {
    notifications: UserFarmonProfileType["notifications"];
  };

  return {
    ok: true,
    status: response.status,
    data,
  };
};
