import { useForm } from "react-hook-form";
import { farmTypeSchema } from "../schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import {
  FormField,
  Form,
  FormControl,
  FormDescription,
  FormItem,
  FormMessage,
} from "@/ui/components/form/Form";
import { cn } from "@/ui/lib/utils";
import { Button } from "@/ui/components/button/Button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/ui/components/select/Select";
import AppAlertDialog from "../../AppAlertDialog";
import { Label } from "@/ui/components/label/Label";
import { useAppDispatch, useAppSelector } from "@/state/hooks";
import useAppToast from "@/app/utils/hooks/useAppToast";
import { useNavigate } from "react-router-dom";
import { FarmProfileTypeFarmView } from "@/shared/types";
import { verifyUserSession } from "@/app/api/util/util";
import paths from "@/app/router/paths";
import { setStateFarmType } from "@/state/services/farmSlice";
import { setFarmType } from "@/app/api/controller/farmApi";

export default function FarmTypeForm({
  className,
  handleParentSubmit,
  preventDefault = false,
}: {
  className?: string;
  handleParentSubmit: (type: number) => void;
  preventDefault?: boolean;
}) {
  const farm = useAppSelector((state) => state.farm);
  const appToast = useAppToast();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const form = useForm<z.output<typeof farmTypeSchema>>({
    resolver: zodResolver(farmTypeSchema),
    defaultValues: {
      type:
        farm.farm_type === 2
          ? "Stand"
          : farm.farm_type === 1
          ? "Store"
          : farm.farm_type === 0
          ? "Inactive"
          : "None",
    },
  });
  const [alertDialogOpen, setConfirmDialogOpen] = useState<boolean>(false);

  const updateFarmType = async (
    newFarmType: FarmProfileTypeFarmView["farm_type"]
  ) => {
    const sessionResponse = await verifyUserSession();
    if (!sessionResponse || "error" in sessionResponse) {
      return navigate(paths.auth.root, { replace: true });
    }

    const authToken = sessionResponse.authToken;

    const addProductResponse = await setFarmType({
      authToken: authToken,
      farm_type: newFarmType,
    });

    if (!addProductResponse.ok) {
      appToast("error Error updating farm type");
      console.error("Error updating farm type:", addProductResponse.error);
      return;
    }

    appToast("success Farm type updated successfully");
    dispatch(setStateFarmType(newFarmType));
  };

  const handleSubmit = async (
    data: z.output<typeof farmTypeSchema>
  ): Promise<void> => {
    const farmType = data.type;
    let farmTypeValue: FarmProfileTypeFarmView["farm_type"] = -1;
    switch (farmType.toLowerCase()) {
      case "stand":
        farmTypeValue = 2;
        // Validate the farm to make sure name, location and hours are set
        if (
          (!farm.name ||
            farm.name === "" ||
            !farm.location?.address ||
            farm.location?.address === "" ||
            !farm.hours?.monday?.open ||
            farm.hours?.monday?.open === "",
          !farm.payment_methods ||
            farm.payment_methods.length === 0 ||
            !farm.payment_code ||
            farm.payment_code === "")
        ) {
          appToast(
            "error Farm name, location, hours, payment methods, and a payment code need to be set before creating a stand."
          );
          return;
        }
        break;
      case "store":
        farmTypeValue = 1;
        // Validate the farm to make sure name, location and hours are set
        if (
          !farm.name ||
          farm.name === "" ||
          !farm.location?.address ||
          farm.location?.address === "" ||
          !farm.hours?.monday?.open ||
          farm.hours?.monday?.open === ""
        ) {
          appToast(
            "error Farm name, location, and hours need to be set before creating a store."
          );
          return;
        }
        break;
      case "inactive":
        farmTypeValue = 0;
        break;
      default:
        farmTypeValue = -1;
        break;
    }

    if (typeof handleParentSubmit === "function")
      handleParentSubmit(farmTypeValue);
    if (!preventDefault) updateFarmType(farmTypeValue);
  };

  return (
    <div className={cn("flex flex-col gap-6 w-full min-w-300 mt-8", className)}>
      <AppAlertDialog
        title="Stand vs Store"
        open={alertDialogOpen}
        setOpen={setConfirmDialogOpen}
        content={
          <span>
            <p>
              DillFresh lets you create a stand or a store. While a stand is more
              feature rich, both options allow you to promote your farm,
              communicate with customers, and share your products with your
              local farming community.
            </p>
            <br />
            <p>
              A store is a place where you can showcase your products and
              optionally show the inventory you have in stock. Farm stores are
              designed for farms with a physical presence and payment system at
              their location.
            </p>
            <br />
            <p>
              A stand is the option for self-service shops. The stand features
              of DillFresh allow you to create transactions with your customers
              without having to be at the shop. This is useful for farmers who
              sell their products on the honor system. When a customer completes
              a purchase, DillFresh will update your inventory and keep track of
              all of your transactions. With a farm stand, a shop can track
              their live sales and update their inventory as needed.
            </p>
            <br />
            <p>
              Setting your shop to Inactive will hide your shop from being
              publicly viewable.
            </p>
          </span>
        }
        cancelText="Gotcha!"
        continueText={null}
      />
      <Label className="text-xl font-bold">Farm Type</Label>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="type"
            render={({ field }) => (
              <FormItem>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Shop Type" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectGroup>
                    <SelectContent>
                      <SelectItem className="cursor-pointer" value="Inactive">
                        Inactive
                      </SelectItem>
                      <SelectItem className="cursor-pointer" value="Stand">
                        Stand
                      </SelectItem>
                      <SelectItem className="cursor-pointer" value="Store">
                        Store
                      </SelectItem>
                      {/* <SelectItem className="cursor-pointer" value="Hidden">Hidden</SelectItem> */}
                    </SelectContent>
                  </SelectGroup>
                </Select>
                <FormDescription>
                  <Button
                    variant="link"
                    className="whitespace-normal text-left"
                    type="button"
                    disabled={alertDialogOpen}
                    onClick={(e) => {
                      e.preventDefault();
                      setConfirmDialogOpen(true);
                    }}
                  >
                    <span>
                      What is the difference between a stand and a store?
                    </span>
                  </Button>
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="w-full flex justify-center">
            <Button type="submit">Set Farm Type</Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
