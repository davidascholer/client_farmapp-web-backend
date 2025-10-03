const paths = {
  home: "",
  auth: {
    root: "auth",
    signIn: "",
    signUp: "sign-up",
    tokenSent: "email-sent",
    resetPassword: "reset-password",
    forgotPassword: "forgot-password",
    verifyToken: "verify-token", // verify-token/:token
    verifyCode: "verify-code", // verify-code/:code
  },
  farmer: {
    root: "farmer",
    createFarm: "create-farm",
    editFarm: "edit-farm",
    farmProducts: "farm-products",
    farmTransactions: "farm-transactions",
    farmProfile: "farm-profile",
  },
  farm: "farm", //farm/:id
  checkout: "checkout", //checkout/:id
  postPurchase: "post-purchase", // post-purchase/:id
  userProfile: "user-profile",
  transactions: "transactions",
  account: "account",
  settings: "settings",
  notifications: "notifications",
  messages: "messages",
  savedFarms: "saved-farms",
  privacyPolicy: "privacy-policy",
  termsOfService: "terms-of-service",
  test: "test",
};

export default paths;
