import { useForm } from "react-hook-form";
import { farmPaymentMethodsSchema } from "../schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  FormField,
  Form,
  FormDescription,
  FormItem,
  FormControl,
  FormLabel,
  FormMessage,
} from "@/ui/components/form/Form";
import { cn } from "@/ui/lib/utils";
import { Button } from "@/ui/components/button/Button";
import { Label } from "@/ui/components/label/Label";
import { FarmProfileTypeFarmView, PaymentTypes } from "@/shared/types";
import useAppToast from "@/app/utils/hooks/useAppToast";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/state/hooks";
import { verifyUserSession } from "@/app/api/util/util";
import paths from "@/app/router/paths";
import { updateStateFarmPaymentMethods } from "@/state/services/farmSlice";
import { setFarmPaymentMethods } from "@/app/api/controller/farmApi";
import { Switch } from "@/ui/components/switch/Switch";

export default function FarmPaymentMethodsForm({
  className,
  handleParentSubmit,
  preventDefault = false,
}: {
  className?: string;
  handleParentSubmit: (payment_methods: PaymentTypes[]) => void;
  preventDefault?: boolean;
}) {
  const appToast = useAppToast();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const farmPaymentMethods: FarmProfileTypeFarmView["payment_methods"] =
    useAppSelector((state) => state.farm.payment_methods);
  // const [cashInput, setCashInput] = useState<PaymentTypes | "">("");
  // const [venmoInput, setVenmoInput] = useState<PaymentTypes | "">("");
  // const [zelleInput, setZelleInput] = useState<PaymentTypes | "">("");

  const form = useForm<z.infer<typeof farmPaymentMethodsSchema>>({
    resolver: zodResolver(farmPaymentMethodsSchema),
    defaultValues: {
      paymentMethods: farmPaymentMethods,
    },
  });

  const updatePaymentMethods = async (
    newPaymentMethods: FarmProfileTypeFarmView["payment_methods"]
  ) => {
    const sessionResponse = await verifyUserSession();
    if (!sessionResponse || "error" in sessionResponse) {
      return navigate(paths.auth.root, { replace: true });
    }

    const authToken = sessionResponse.authToken;

    const addProductResponse = await setFarmPaymentMethods({
      authToken: authToken,
      payment_methods: newPaymentMethods,
    });

    if (!addProductResponse.ok) {
      appToast("error Error updating payment methods");
      console.error("Error updating payment methods", addProductResponse.error);
      return;
    }

    appToast("success Payment methods updated successfully");
    console.debug("newPaymentMethods", newPaymentMethods);
    dispatch(updateStateFarmPaymentMethods(newPaymentMethods));
  };

  const handleSubmit = async (
    data: z.infer<typeof farmPaymentMethodsSchema>
  ) => {
    if (typeof handleParentSubmit === "function")
      handleParentSubmit(data.paymentMethods as PaymentTypes[]);
    if (!preventDefault)
      updatePaymentMethods(data.paymentMethods as PaymentTypes[]);
    // form.reset({ paymentMethods: [] });
  };

  return (
    <div className={cn("flex flex-col gap-6 w-full mt-8", className)}>
      <Label className="text-xl font-bold">Payment Methods</Label>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="paymentMethods"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Payment Methods</FormLabel>
                <FormControl>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between bg-green-800 rounded-md p-2">
                      <Label htmlFor="airplane-mode">CASH</Label>
                      <Switch
                        id="airplane-mode"
                        checked={field.value.includes("CASH")}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            field.onChange([...field.value, "CASH"]);
                          } else {
                            field.onChange(
                              field.value.filter((method) => method !== "CASH")
                            );
                          }
                        }}
                      />
                    </div>
                    <div className="flex items-center justify-between bg-green-800 rounded-md p-2">
                      <Label htmlFor="airplane-mode">Venmo</Label>
                      <Switch
                        id="airplane-mode"
                        checked={field.value.includes("VENMO")}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            field.onChange([...field.value, "VENMO"]);
                          } else {
                            field.onChange(
                              field.value.filter((method) => method !== "VENMO")
                            );
                          }
                        }}
                      />
                    </div>
                    <div className="flex items-center justify-between bg-green-800 rounded-md p-2">
                      <Label htmlFor="airplane-mode">Zelle</Label>
                      <Switch
                        id="airplane-mode"
                        checked={field.value.includes("ZELLE")}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            field.onChange([...field.value, "ZELLE"]);
                          } else {
                            field.onChange(
                              field.value.filter((method) => method !== "ZELLE")
                            );
                          }
                        }}
                      />
                    </div>
                  </div>
                </FormControl>

                <FormDescription></FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="w-full flex justify-center">
            <Button type="submit">Set Payment Methods</Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
