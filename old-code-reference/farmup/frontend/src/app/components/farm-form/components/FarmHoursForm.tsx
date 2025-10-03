import { useForm } from "react-hook-form";
import { farmHoursSchema } from "../schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  FormField,
  Form,
  FormControl,
  FormDescription,
  FormItem,
  FormMessage,
  FormLabel,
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
import { Label } from "@/ui/components/label/Label";
import {
  FarmProfileClientViewType,
  FarmProfileTypeFarmView,
} from "@/shared/types";

function DayFormSelection() {
  return (
    <SelectGroup>
      <SelectContent>
        <SelectItem className="cursor-pointer" value="24 hours">
          24 hours
        </SelectItem>
        <SelectItem className="cursor-pointer" value="closed">
          closed
        </SelectItem>
        <SelectItem className="cursor-pointer" value="12:00 AM">
          12:00 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="12:15 AM">
          12:15 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="12:30 AM">
          12:30 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="12:45 AM">
          12:45 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="1:00 AM">
          1:00 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="1:15 AM">
          1:15 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="1:30 AM">
          1:30 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="1:45 AM">
          1:45 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="2:00 AM">
          2:00 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="2:15 AM">
          2:15 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="2:30 AM">
          2:30 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="2:45 AM">
          2:45 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="3:00 AM">
          3:00 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="3:15 AM">
          3:15 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="3:30 AM">
          3:30 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="3:45 AM">
          3:45 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="4:00 AM">
          4:00 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="4:15 AM">
          4:15 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="4:30 AM">
          4:30 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="4:45 AM">
          4:45 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="5:00 AM">
          5:00 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="5:15 AM">
          5:15 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="5:30 AM">
          5:30 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="5:45 AM">
          5:45 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="6:00 AM">
          6:00 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="6:15 AM">
          6:15 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="6:30 AM">
          6:30 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="6:45 AM">
          6:45 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="7:00 AM">
          7:00 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="7:15 AM">
          7:15 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="7:30 AM">
          7:30 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="7:45 AM">
          7:45 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="8:00 AM">
          8:00 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="8:15 AM">
          8:15 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="8:30 AM">
          8:30 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="8:45 AM">
          8:45 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="9:00 AM">
          9:00 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="9:15 AM">
          9:15 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="9:30 AM">
          9:30 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="9:45 AM">
          9:45 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="10:00 AM">
          10:00 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="10:15 AM">
          10:15 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="10:30 AM">
          10:30 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="10:45 AM">
          10:45 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="11:00 AM">
          11:00 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="11:15 AM">
          11:15 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="11:30 AM">
          11:30 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="11:45 AM">
          11:45 AM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="12:00 PM">
          12:00 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="12:15 PM">
          12:15 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="12:30 PM">
          12:30 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="12:45 PM">
          12:45 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="1:00 PM">
          1:00 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="1:15 PM">
          1:15 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="1:30 PM">
          1:30 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="1:45 PM">
          1:45 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="2:00 PM">
          2:00 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="2:15 PM">
          2:15 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="2:30 PM">
          2:30 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="2:45 PM">
          2:45 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="3:00 PM">
          3:00 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="3:15 PM">
          3:15 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="3:30 PM">
          3:30 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="3:45 PM">
          3:45 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="4:00 PM">
          4:00 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="4:15 PM">
          4:15 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="4:30 PM">
          4:30 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="4:45 PM">
          4:45 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="5:00 PM">
          5:00 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="5:15 PM">
          5:15 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="5:30 PM">
          5:30 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="5:45 PM">
          5:45 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="6:00 PM">
          6:00 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="6:15 PM">
          6:15 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="6:30 PM">
          6:30 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="6:45 PM">
          6:45 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="7:00 PM">
          7:00 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="7:15 PM">
          7:15 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="7:30 PM">
          7:30 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="7:45 PM">
          7:45 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="8:00 PM">
          8:00 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="8:15 PM">
          8:15 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="8:30 PM">
          8:30 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="8:45 PM">
          8:45 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="9:00 PM">
          9:00 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="9:15 PM">
          9:15 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="9:30 PM">
          9:30 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="9:45 PM">
          9:45 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="10:00 PM">
          10:00 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="10:15 PM">
          10:15 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="10:30 PM">
          10:30 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="10:45 PM">
          10:45 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="11:00 PM">
          11:00 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="11:15 PM">
          11:15 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="11:30 PM">
          11:30 PM
        </SelectItem>
        <SelectItem className="cursor-pointer" value="11:45 PM">
          11:45 PM
        </SelectItem>
      </SelectContent>
    </SelectGroup>
  );
}

import { FieldValues, FieldPath, ControllerRenderProps } from "react-hook-form";
import { useAppDispatch, useAppSelector } from "@/state/hooks";
import useAppToast from "@/app/utils/hooks/useAppToast";
import { verifyUserSession } from "@/app/api/util/util";
import { useNavigate } from "react-router-dom";
import paths from "@/app/router/paths";
import { updateFarmHours } from "@/app/api/controller/farmApi";
import { updateStateFarmHours } from "@/state/services/farmSlice";

function DayFormItem<TFieldValues extends FieldValues>({
  placeholder,
  field,
  className,
}: {
  placeholder: string;
  field: ControllerRenderProps<TFieldValues, FieldPath<TFieldValues>>;
  className?: string;
}) {
  return (
    <FormItem className={className}>
      <Select onValueChange={field.onChange} defaultValue={field.value}>
        <FormControl>
          <SelectTrigger>
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
        </FormControl>
        <DayFormSelection />
      </Select>
      <FormDescription className="min-h-10">
        <FormMessage className="absolute whitespace-nowrap" />
      </FormDescription>
    </FormItem>
  );
}

export default function FarmHoursForm({
  className,
  handleParentSubmit,
  preventDefault = false,
}: {
  className?: string;
  handleParentSubmit: (hours: FarmProfileClientViewType["hours"]) => void;
  preventDefault?: boolean;
}) {
  const farm = useAppSelector((state) => state.farm);
  const appToast = useAppToast();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const form = useForm<z.output<typeof farmHoursSchema>>({
    resolver: zodResolver(farmHoursSchema),
    defaultValues:
      farm?.hours?.monday?.open && farm.hours.monday.open !== ""
        ? {
            monday: {
              open: farm.hours.monday.open,
              close: farm.hours.monday.close,
            },
            tuesday: {
              open: farm.hours.tuesday.open,
              close: farm.hours.tuesday.close,
            },
            wednesday: {
              open: farm.hours.wednesday.open,
              close: farm.hours.wednesday.close,
            },
            thursday: {
              open: farm.hours.thursday.open,
              close: farm.hours.thursday.close,
            },
            friday: {
              open: farm.hours.friday.open,
              close: farm.hours.friday.close,
            },
            saturday: {
              open: farm.hours.saturday.open,
              close: farm.hours.saturday.close,
            },
            sunday: {
              open: farm.hours.sunday.open,
              close: farm.hours.sunday.close,
            },
          }
        : {},
  });

  const updateHours = async (newHours: FarmProfileTypeFarmView["hours"]) => {
    const sessionResponse = await verifyUserSession();
    if (!sessionResponse || "error" in sessionResponse) {
      return navigate(paths.auth.root, { replace: true });
    }

    const authToken = sessionResponse.authToken;

    const addProductResponse = await updateFarmHours({
      authToken: authToken,
      hours: newHours,
    });

    if (!addProductResponse.ok) {
      appToast("error Error updating hours");
      console.error("Error updating hours:", addProductResponse.error);
      return;
    }

    appToast("success Hours updated successfully");
    dispatch(updateStateFarmHours(newHours));
  };

  const handleSubmit = (data: FarmProfileTypeFarmView["hours"]) => {
    if (typeof handleParentSubmit === "function") handleParentSubmit(data);
    if (!preventDefault) updateHours(data);
  };

  return (
    <div className={cn("flex flex-col gap-6 w-full mt-8", className)}>
      <Label className="text-xl font-bold">Farm Hours</Label>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-2">
          <div className="flex flex-row gap-6 w-full items-baseline">
            <FormLabel className="text-lg min-w-[100px] mr-8">
              Monday:
            </FormLabel>
            <FormField
              control={form.control}
              name="monday.open"
              render={({ field }) => (
                <DayFormItem placeholder="Open" field={field} />
              )}
            />
            <FormField
              control={form.control}
              name="monday.close"
              render={({ field }) => (
                <DayFormItem placeholder="Close" field={field} />
              )}
            />
          </div>
          <div className="flex flex-row gap-6 w-full items-baseline">
            <FormLabel className="text-lg min-w-[100px] mr-8">
              Tuesday:
            </FormLabel>
            <FormField
              control={form.control}
              name="tuesday.open"
              render={({ field }) => (
                <DayFormItem placeholder="Open" field={field} />
              )}
            />
            <FormField
              control={form.control}
              name="tuesday.close"
              render={({ field }) => (
                <DayFormItem placeholder="Close" field={field} />
              )}
            />
          </div>
          <div className="flex flex-row gap-6 w-full items-baseline">
            <FormLabel className="text-lg min-w-[100px] mr-8">
              Wednesday:
            </FormLabel>
            <FormField
              control={form.control}
              name="wednesday.open"
              render={({ field }) => (
                <DayFormItem placeholder="Open" field={field} />
              )}
            />
            <FormField
              control={form.control}
              name="wednesday.close"
              render={({ field }) => (
                <DayFormItem placeholder="Close" field={field} />
              )}
            />
          </div>
          <div className="flex flex-row gap-6 w-full items-baseline">
            <FormLabel className="text-lg min-w-[100px] mr-8">
              Thursday:
            </FormLabel>
            <FormField
              control={form.control}
              name="thursday.open"
              render={({ field }) => (
                <DayFormItem placeholder="Open" field={field} />
              )}
            />
            <FormField
              control={form.control}
              name="thursday.close"
              render={({ field }) => (
                <DayFormItem placeholder="Close" field={field} />
              )}
            />
          </div>
          <div className="flex flex-row gap-6 w-full items-baseline">
            <FormLabel className="text-lg min-w-[100px] mr-8">
              Friday:
            </FormLabel>
            <FormField
              control={form.control}
              name="friday.open"
              render={({ field }) => (
                <DayFormItem placeholder="Open" field={field} />
              )}
            />
            <FormField
              control={form.control}
              name="friday.close"
              render={({ field }) => (
                <DayFormItem placeholder="Close" field={field} />
              )}
            />
          </div>
          <div className="flex flex-row gap-6 w-full items-baseline">
            <FormLabel className="text-lg min-w-[100px] mr-8">
              Saturday:
            </FormLabel>
            <FormField
              control={form.control}
              name="saturday.open"
              render={({ field }) => (
                <DayFormItem placeholder="Open" field={field} />
              )}
            />
            <FormField
              control={form.control}
              name="saturday.close"
              render={({ field }) => (
                <DayFormItem placeholder="Close" field={field} />
              )}
            />
          </div>
          <div className="flex flex-row gap-6 w-full items-baseline">
            <FormLabel className="text-lg min-w-[100px] mr-8">
              Sunday:
            </FormLabel>
            <FormField
              control={form.control}
              name="sunday.open"
              render={({ field }) => (
                <DayFormItem placeholder="Open" field={field} />
              )}
            />
            <FormField
              control={form.control}
              name="sunday.close"
              render={({ field }) => (
                <DayFormItem placeholder="Close" field={field} />
              )}
            />
          </div>
          <div className="w-full flex justify-center">
            <Button type="submit">Set Farm Hours</Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
