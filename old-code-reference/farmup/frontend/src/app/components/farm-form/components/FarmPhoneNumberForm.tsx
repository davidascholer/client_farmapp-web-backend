import { useForm } from "react-hook-form";
import { farmPhoneNumberSchema } from "../schemas";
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
import { updateStateFarmPhone } from "@/state/services/farmSlice";
import { updateFarmPhone } from "@/app/api/controller/farmApi";

export default function FarmPhoneNumberForm({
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

  const form = useForm<z.output<typeof farmPhoneNumberSchema>>({
    resolver: zodResolver(farmPhoneNumberSchema),
    defaultValues: {
      phone: farm.phone
    },
  });

  const updatePhoneNumber = async (
    newPhoneNumber: FarmProfileTypeFarmView["phone"]
  ) => {
    const sessionResponse = await verifyUserSession();
    if (!sessionResponse || "error" in sessionResponse) {
      return navigate(paths.auth.root, { replace: true });
    }

    const authToken = sessionResponse.authToken;

    const addProductResponse = await updateFarmPhone({
      authToken: authToken,
      phone: newPhoneNumber,
    });

    if (!addProductResponse.ok) {
      appToast("error Error updating phone number");
      console.error("Error updating phone number:", addProductResponse.error);
      return;
    }

    appToast("success Phone number updated successfully");
    dispatch(updateStateFarmPhone(newPhoneNumber));
  };

  const handleSubmit = async (
    data: z.output<typeof farmPhoneNumberSchema>
  ): Promise<void> => {
    const farmPhoneNumber = data.phone || "";
    if (typeof handleParentSubmit === "function")
      handleParentSubmit(farmPhoneNumber);
    if (!preventDefault) updatePhoneNumber(farmPhoneNumber);

    // form.reset({ phone: "" });
  };

  return (
    <div className={cn("flex flex-col gap-6 w-full mt-8", className)}>
      <Label className="text-xl font-bold">Farm Phone Number</Label>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Phone Number</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter the phone number for your farm"
                    {...field}
                    type="text"
                  />
                </FormControl>
                <FormDescription>
                  {/* enter a message for the user to see or keep blank to allocate space for an error */}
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
