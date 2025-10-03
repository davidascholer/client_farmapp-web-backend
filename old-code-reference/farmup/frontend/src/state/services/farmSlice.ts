import { FarmProductClientType, FarmProfileTypeFarmView } from "@/shared/types";
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  id: -1, // Default id, can be set later
  name: "",
  farm_type: -1, // -1 = none, 0 = unlisted, 1 = farm store, 2 = farm stand
  products: [],
  location: {
    address: "",
    coordinates: {
      lat: 0,
      lng: 0,
    },
  },
  hours: {
      monday: { open: "00:00", close: "24:00" },
      tuesday: { open: "00:00", close: "24:00" },
      wednesday: { open: "00:00", close: "24:00" },
      thursday: { open: "00:00", close: "24:00" },
      friday: { open: "00:00", close: "24:00" },
      saturday: { open: "00:00", close: "24:00" },
      sunday: { open: "00:00", close: "24:00" },
  },
  description: "",
  messages: [],
  notifications: [],
  payment_methods: [], // Default payment methods
  phone: "", // Default to undefined, can be set later
  // imageURLs: undefined, // Default to undefined, can be set later
  discounts: [],
  payment_code: "",
} as FarmProfileTypeFarmView;

export const farmSlice = createSlice({
  name: "farm",
  initialState,
  reducers: {
    setFarm: (state, action) => {
      const farm: FarmProfileTypeFarmView = action.payload;
      state.id = farm.id;
      state.name = farm.name || ""; // Ensure name is set, fallback to empty string if undefined
      state.farm_type = farm.farm_type || -1; // Ensure type is set, fallback to 0 if undefined
      state.products = farm.products || []; // Ensure products are set, fallback to empty array if undefined
      state.location = farm.location // Ensure location is set correctly, this should always be provided by the server
        ? farm.location
        : {
            address: "", // Fallback to empty address
            coordinates: {
              lat: 0, // Fallback to 0 latitude
              lng: 0, // Fallback to 0 longitude
            },
          };
      state.hours = farm.hours // Ensure hours are set, fallback to default if undefined
        ? farm.hours
        : {
            monday: { open: "00:00", close: "24:00" },
            tuesday: { open: "00:00", close: "24:00" },
            wednesday: { open: "00:00", close: "24:00" },
            thursday: { open: "00:00", close: "24:00" },
            friday: { open: "00:00", close: "24:00" },
            saturday: { open: "00:00", close: "24:00" },
            sunday: { open: "00:00", close: "24:00" }, // Default hours for Sunday
          }; // Ensure hours are set, fallback to default if undefined
      if (farm.description) {
        state.description = farm.description; // Set description if available
      }
      state.notifications = farm.notifications; // Set notifications if available
      state.payment_methods = farm.payment_methods || []; // Ensure payment methods are set
      state.phone = farm.phone; // Set phone if available
      //   state.imageURLs = farm.imageURLs; // Set image URLs if available
      state.discounts = farm.discounts || []; // Ensure discounts are set
      state.payment_code = farm.payment_code || ""; // Ensure farm code is set
    },
    setStateFarmName: (state, action) => {
      state.name = action.payload;
    },
    setStateFarmType: (state, action) => {
      state.farm_type = action.payload;
    },
    updateProductQuantity: (state, action) => {
      const { productName, newQuantity } = action.payload;
      const productIndex = state.products.findIndex(
        (product: FarmProductClientType) => product.product_name === productName
      );
      if (productIndex !== -1) {
        state.products[productIndex].quantity_in_stock = newQuantity;
      }
    },
    setNewProduct: (state, action) => {
      state.products.push(action.payload);
    },
    updateStateFarmLocation: (state, action) => {
      state.location = action.payload;
    },
    updateStateFarmHours: (state, action) => {
      state.hours = action.payload;
    },
    updateStateFarmDescription: (state, action) => {
      state.description = action.payload;
    },
    updateStateFarmNotifications: (state, action) => {
      state.notifications = action.payload;
    },
    updateStateFarmPaymentMethods: (state, action) => {
      state.payment_methods = action.payload;
    },
    updateStateFarmPhone: (state, action) => {
      state.phone = action.payload;
    },
    updateStateFarmPaymentCode: (state, action) => {
      console.debug(
        "updateStateFarmPaymentCode action payload",
        action.payload
      );
      state.payment_code = action.payload;
    },
    deleteProduct: (state, action) => {
      state.products = state.products.filter(
        (product: FarmProductClientType) =>
          product.product_name !== action.payload
      );
    },
    signOut: (state) => {
      state.id = initialState.id;
      state.name = initialState.name;
      state.farm_type = initialState.farm_type;
      state.products = initialState.products;
      state.location = initialState.location;
      state.hours = initialState.hours;
      state.description = initialState.description;
      state.notifications = initialState.notifications;
      state.payment_methods = initialState.payment_methods;
      state.phone = initialState.phone;
      // state.imageURLs = initialState.imageURLs;
      state.discounts = initialState.discounts;
      state.payment_code = initialState.payment_code;
      state.messages = initialState.messages;
    },
  },
});

export const {
  setFarm,
  setStateFarmName,
  setStateFarmType,
  setNewProduct,
  deleteProduct,
  updateProductQuantity,
  updateStateFarmLocation,
  updateStateFarmDescription,
  updateStateFarmHours,
  updateStateFarmNotifications,
  updateStateFarmPaymentMethods,
  updateStateFarmPhone,
  updateStateFarmPaymentCode,
  signOut,
} = farmSlice.actions;

export default farmSlice.reducer;
