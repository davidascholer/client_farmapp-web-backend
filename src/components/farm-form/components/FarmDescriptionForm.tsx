import { useForm } from "react-hook-form";
import { farmDescriptionSchema } from "../schemas";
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
import { FarmProfileTypeFarmView } from "@/lib/types";
import { updateStateFarmDescription } from "@/state/services/farmSlice";
import useAppToast from "@/utils/hooks/useAppToast";
import { useRouter } from "next/navigation";
import { verifyUserSession } from "@/api/util/util";
import paths from "@/lib/paths";
import { updateFarmDescription } from "@/api/controller/farmApi";

export default function FarmDescriptionForm({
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
  const router = useRouter();

  const form = useForm<z.output<typeof farmDescriptionSchema>>({
    resolver: zodResolver(farmDescriptionSchema),
    defaultValues: {
      description: farm.description,
    },
  });

  const updateDescription = async (
    newDescription: FarmProfileTypeFarmView["description"]
  ) => {
    const sessionResponse = await verifyUserSession();
    if (!sessionResponse || "error" in sessionResponse) {
      return router.replace(paths.auth.root);
    }

    const authToken = sessionResponse.authToken;

    const addProductResponse = await updateFarmDescription({
      authToken: authToken,
      description: newDescription,
    });

    if (!addProductResponse.ok) {
      appToast("error Error updating description");
      console.error("Error updating description:", addProductResponse.error);
      return;
    }

    appToast("success Description updated successfully");
    dispatch(updateStateFarmDescription(newDescription));
  };

  const handleSubmit = async (
    data: z.output<typeof farmDescriptionSchema>
  ): Promise<void> => {
    const farmDescription = data.description || "";

    handleParentSubmit(farmDescription);
    if (typeof handleParentSubmit === "function")
      handleParentSubmit(farmDescription);
    if (!preventDefault) updateDescription(farmDescription);

    // form.reset({ description: "" });
  };

  return (
    <div className={cn("flex flex-col gap-6 w-full mt-8", className)}>
      <Label className="text-xl font-bold">Farm Description</Label>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter a description for your farm"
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
