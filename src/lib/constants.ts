export const IS_PRODUCTION = process.env.NODE_ENV === "production";

export const SERVER_URL = IS_PRODUCTION ? "/api" : "/api";

export const DOMAIN = "farmupfresh.com";
