import { useForm } from "react-hook-form";
import { farmCodeSchema } from "../schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  FormField,
  Form,
  FormControl,
  FormDescription,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/ui/components/form/Form";
import { cn } from "@/ui/lib/utils";
import { Label } from "@/ui/components/label/Label";
import { Input } from "@/ui/components/input/Input";
import { Button } from "@/ui/components/button/Button";
import { useAppDispatch, useAppSelector } from "@/state/hooks";
import useAppToast from "@/app/utils/hooks/useAppToast";
import { useNavigate } from "react-router-dom";
import { FarmProfileTypeFarmView } from "@/shared/types";
import { verifyUserSession } from "@/app/api/util/util";
import paths from "@/app/router/paths";
import { updateStateFarmPaymentCode } from "@/state/services/farmSlice";
import { updateFarmPaymentCode } from "@/app/api/controller/farmApi";

export default function FarmPaymentCodeForm({
  className,
  handleParentSubmit,
  preventDefault = false,
}: {
  className?: string;
  handleParentSubmit: (type: string) => void;
  preventDefault?: boolean;
}) {
  const farm = useAppSelector((state) => state.farm);
  const appToast = useAppToast();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const form = useForm<z.output<typeof farmCodeSchema>>({
    resolver: zodResolver(farmCodeSchema),
    defaultValues: {
      paymentCode: farm.payment_code,
    },
  });

  const updatePaymentCode = async (
    newPaymentCode: FarmProfileTypeFarmView["payment_code"]
  ) => {
    const sessionResponse = await verifyUserSession();
    if (!sessionResponse || "error" in sessionResponse) {
      return navigate(paths.auth.root, { replace: true });
    }

    const authToken = sessionResponse.authToken;

    const addProductResponse = await updateFarmPaymentCode({
      authToken: authToken,
      payment_code: newPaymentCode,
    });

    if (!addProductResponse.ok) {
      appToast("error Error updating payment code");
      console.error("Error updating payment code:", addProductResponse.error);
      return;
    }

    appToast("success Payment code updated successfully");
    dispatch(updateStateFarmPaymentCode(newPaymentCode));
  };

  const handleSubmit = async (
    data: z.output<typeof farmCodeSchema>
  ): Promise<void> => {
    const paymentCode = data.paymentCode || "";
    handleParentSubmit(paymentCode);
    if (typeof handleParentSubmit === "function")
      handleParentSubmit(paymentCode);
    if (!preventDefault) updatePaymentCode(paymentCode);
    // form.reset({ description: "" });
  };

  return (
    <div className={cn("flex flex-col gap-6 w-full mt-8", className)}>
      <Label className="text-xl font-bold">Farm Payment Code</Label>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="paymentCode"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Code</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter a 3-20 character code for your farm"
                    {...field}
                    type="text"
                  />
                </FormControl>
                <FormDescription>
                  A code is required to verify a customer's payment
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="w-full flex justify-center">
            <Button type="submit">Continue</Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
