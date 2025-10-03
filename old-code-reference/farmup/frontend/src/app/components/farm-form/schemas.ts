import { PaymentTypes } from "@/shared/types";
import { z } from "zod";

function isAMbeforePM(timeString1: string, timeString2: string) {
  const date1 = new Date(`01/01/2025 ${timeString1}`);
  const date2 = new Date(`01/01/2025 ${timeString2}`);
  return date1 < date2;
}
export const farmNameSchema = z.object({
  name: z.string({
    required_error: "Please enter a farm name.",
  }).nonempty(),
});

export const addProductSchema = z.object({
  name: z.string().nonempty(),
  price: z.number().gt(0),
  unit: z.string().nonempty(),
  quantity: z.number().gt(0, "Quantity must be greater than 0"),
});

export const farmTypeSchema = z.object({
  type: z.string({
    required_error: "Please select a farm type.",
  }),
});

export const farmLocationSchema = z.object({
  address: z.object({
    street_address: z.string(),
    city: z.string(),
    state: z.string(),
    zip: z.string().length(5),
  }),
  // coordinates: z.object({
  //   lat: z.number(),
  //   lng: z.number(),
  // }),
});
export const farmHoursSchema = z.object({
  monday: z
    .object({
      open: z.string().nonempty(),
      close: z.string().nonempty(),
    })
    .refine(
      (data) => {
        if (
          data.open === "closed" ||
          data.close === "closed" ||
          data.open === "24 hours" ||
          data.close === "24 hours"
        )
          return true;
        return isAMbeforePM(data.open, data.close);
      },
      {
        path: ["open"],
        message: "Open time must be before close time",
      }
    )
    .refine(
      (data) => {
        if (data.open !== "closed" && data.close !== "closed") return true;
        return data.open === data.close;
      },
      {
        path: ["open"],
        message: "Make sure both open and close are set to closed",
      }
    )
    .refine(
      (data) => {
        if (data.open !== "24 hours" && data.close !== "24 hours") return true;
        return data.open === data.close;
      },
      {
        path: ["open"],
        message: "Make sure both open and close are set to 24 hours",
      }
    ),
  tuesday: z
    .object({
      open: z.string().nonempty(),
      close: z.string().nonempty(),
    })
    .refine(
      (data) => {
        if (
          data.open === "closed" ||
          data.close === "closed" ||
          data.open === "24 hours" ||
          data.close === "24 hours"
        )
          return true;
        return isAMbeforePM(data.open, data.close);
      },
      {
        path: ["open"],
        message: "Open time must be before close time",
      }
    )
    .refine(
      (data) => {
        if (data.open !== "closed" && data.close !== "closed") return true;
        return data.open === data.close;
      },
      {
        path: ["open"],
        message: "Make sure both open and close are set to closed",
      }
    )
    .refine(
      (data) => {
        if (data.open !== "24 hours" && data.close !== "24 hours") return true;
        return data.open === data.close;
      },
      {
        path: ["open"],
        message: "Make sure both open and close are set to 24 hours",
      }
    ),
  wednesday: z
    .object({
      open: z.string().nonempty(),
      close: z.string().nonempty(),
    })
    .refine(
      (data) => {
        if (
          data.open === "closed" ||
          data.close === "closed" ||
          data.open === "24 hours" ||
          data.close === "24 hours"
        )
          return true;
        return isAMbeforePM(data.open, data.close);
      },
      {
        path: ["open"],
        message: "Open time must be before close time",
      }
    )
    .refine(
      (data) => {
        if (data.open !== "closed" && data.close !== "closed") return true;
        return data.open === data.close;
      },
      {
        path: ["open"],
        message: "Make sure both open and close are set to closed",
      }
    )
    .refine(
      (data) => {
        if (data.open !== "24 hours" && data.close !== "24 hours") return true;
        return data.open === data.close;
      },
      {
        path: ["open"],
        message: "Make sure both open and close are set to 24 hours",
      }
    ),
  thursday: z
    .object({
      open: z.string().nonempty(),
      close: z.string().nonempty(),
    })
    .refine(
      (data) => {
        if (
          data.open === "closed" ||
          data.close === "closed" ||
          data.open === "24 hours" ||
          data.close === "24 hours"
        )
          return true;
        return isAMbeforePM(data.open, data.close);
      },
      {
        path: ["open"],
        message: "Open time must be before close time",
      }
    )
    .refine(
      (data) => {
        if (data.open !== "closed" && data.close !== "closed") return true;
        return data.open === data.close;
      },
      {
        path: ["open"],
        message: "Make sure both open and close are set to closed",
      }
    )
    .refine(
      (data) => {
        if (data.open !== "24 hours" && data.close !== "24 hours") return true;
        return data.open === data.close;
      },
      {
        path: ["open"],
        message: "Make sure both open and close are set to 24 hours",
      }
    ),
  friday: z
    .object({
      open: z.string().nonempty(),
      close: z.string().nonempty(),
    })
    .refine(
      (data) => {
        if (
          data.open === "closed" ||
          data.close === "closed" ||
          data.open === "24 hours" ||
          data.close === "24 hours"
        )
          return true;
        return isAMbeforePM(data.open, data.close);
      },
      {
        path: ["open"],
        message: "Open time must be before close time",
      }
    )
    .refine(
      (data) => {
        if (data.open !== "closed" && data.close !== "closed") return true;
        return data.open === data.close;
      },
      {
        path: ["open"],
        message: "Make sure both open and close are set to closed",
      }
    )
    .refine(
      (data) => {
        if (data.open !== "24 hours" && data.close !== "24 hours") return true;
        return data.open === data.close;
      },
      {
        path: ["open"],
        message: "Make sure both open and close are set to 24 hours",
      }
    ),
  saturday: z
    .object({
      open: z.string().nonempty(),
      close: z.string().nonempty(),
    })
    .refine(
      (data) => {
        if (
          data.open === "closed" ||
          data.close === "closed" ||
          data.open === "24 hours" ||
          data.close === "24 hours"
        )
          return true;
        return isAMbeforePM(data.open, data.close);
      },
      {
        path: ["open"],
        message: "Open time must be before close time",
      }
    )
    .refine(
      (data) => {
        if (data.open !== "closed" && data.close !== "closed") return true;
        return data.open === data.close;
      },
      {
        path: ["open"],
        message: "Make sure both open and close are set to closed",
      }
    )
    .refine(
      (data) => {
        if (data.open !== "24 hours" && data.close !== "24 hours") return true;
        return data.open === data.close;
      },
      {
        path: ["open"],
        message: "Make sure both open and close are set to 24 hours",
      }
    ),
  sunday: z
    .object({
      open: z.string().nonempty(),
      close: z.string().nonempty(),
    })
    .refine(
      (data) => {
        if (
          data.open === "closed" ||
          data.close === "closed" ||
          data.open === "24 hours" ||
          data.close === "24 hours"
        )
          return true;
        return isAMbeforePM(data.open, data.close);
      },
      {
        path: ["open"],
        message: "Open time must be before close time",
      }
    )
    .refine(
      (data) => {
        if (data.open !== "closed" && data.close !== "closed") return true;
        return data.open === data.close;
      },
      {
        path: ["open"],
        message: "Make sure both open and close are set to closed",
      }
    )
    .refine(
      (data) => {
        if (data.open !== "24 hours" && data.close !== "24 hours") return true;
        return data.open === data.close;
      },
      {
        path: ["open"],
        message: "Make sure both open and close are set to 24 hours",
      }
    ),
});

export const farmCodeSchema = z.object({
  paymentCode: z.string().min(3, "Code must be between 3 and 20 characters long").max(20, "Code must be between 3 and 20 characters long")
});

export const farmDescriptionSchema = z.object({
  description: z.string().optional(),
});

export const farmPaymentMethodsSchema = z.object({
  paymentMethods: z.array(
    z
      .string()
      .refine((val) => (val as PaymentTypes) === "CASH" || (val as PaymentTypes) === "VENMO" || (val as PaymentTypes) === "ZELLE")
  ),
});

// This regex matches US phone numbers in various formats, including optional country code and area code.
// It allows for dashes, dots, spaces, and parentheses as separators.
// It also ensures that the area code and the first three digits of the phone number do not start with 0 or 1.
// The phone number must be 10 digits long, excluding the country code.
// The country code is optional and can be preceded by a + or 1.
// The area code is optional and can be enclosed in parentheses.
const phoneRegex = new RegExp(
  /^$|^(?:\+?1[-.●]?)?(?:\(?([2-9][0-8][0-9])\)?[-.●]?)?([2-9][0-9]{2})[-.●]?([0-9]{4})$/
);
export const farmPhoneNumberSchema = z.object({
  phone: z.string().regex(phoneRegex, "Not A Valid Phone Number!").optional(),
});

export const farmImageURLsSchema = z.object({
  imageURLs: z.array(z.string()).optional(),
});

export const farmProductsSchema = z.object({
  products: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      quantity: z.number(),
    })
  ),
});
