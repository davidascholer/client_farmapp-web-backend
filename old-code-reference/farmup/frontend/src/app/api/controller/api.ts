/**
 * Controller that serves as a bridge between the frontend and the backend.
 * All API calls should be made through this controller.
 */

import { ApiResponseType, LocationServerType } from "@/shared/types";

/**
 * Get the geo location of a designated address
 * @param address
 * @returns a location object with lat and lng
 */
export const getGeoLocation = async ({
  street,
  city,
  state,
  zip,
}: {
  street: string;
  city: string;
  state: string;
  zip: string;
}): Promise<ApiResponseType> => {
  // Replace spaces with +
  const streetFormatted = street.replace(/ /g, "+");
  const cityFormatted = city.replace(/ /g, "+");
  const stateFormatted = state.replace(/ /g, "+");
  const response = await fetch(
    `https://maps.googleapis.com/maps/api/geocode/xml?address=${streetFormatted},+${cityFormatted},+${stateFormatted}&key=${
      import.meta.env.VITE_GOOGLE_KEY
    }`
  );
  if (!response.ok) {
    return {
      ok: false,
      status: response.status,
      error: "Unable to get geo location",
    };
  }
  const responseXML = await response.text();
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(responseXML, "text/xml");

  // Now you can query the XML using DOM methods
  const locationElement = xmlDoc.getElementsByTagName("location");
  const latElement = locationElement[0].getElementsByTagName("lat")[0];
  const lngElement = locationElement[0].getElementsByTagName("lng")[0];
  const lat = latElement.textContent;
  const lng = lngElement.textContent;

  // Optionally grab the formatted address
  const formattedAddressElement =
    xmlDoc.getElementsByTagName("formatted_address");
  const formattedAddress =
    formattedAddressElement[0].textContent ||
    street + ", " + city + ", " + state + " " + zip;

  if (!lat || !lng) {
    return {
      ok: false,
      status: response.status,
      error: "Unable to parse geo location",
    };
  }

  const returnData: {
    coordinates: LocationServerType["coordinates"];
    formattedAddress: string;
  } = {
    coordinates: {
      lat: parseFloat(lat),
      lng: parseFloat(lng),
    },
    formattedAddress: formattedAddress,
  };

  return {
    ok: true,
    status: response.status,
    data: returnData,
  };
};
