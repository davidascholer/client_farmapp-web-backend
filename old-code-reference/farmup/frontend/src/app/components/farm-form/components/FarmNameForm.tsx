import { useForm } from "react-hook-form";
import { farmNameSchema } from "../schemas";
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
import { verifyUserSession } from "@/app/api/util/util";
import { useNavigate } from "react-router-dom";
import paths from "@/app/router/paths";
import { setFarmName } from "@/app/api/controller/farmApi";
import useAppToast from "@/app/utils/hooks/useAppToast";
import { useAppDispatch } from "@/state/hooks";
import { setStateFarmName } from "@/state/services/farmSlice";

export default function FarmNameForm({
  className,
  handleParentSubmit,
  preventDefault = false,
}: {
  className?: string;
  handleParentSubmit: (name: string) => void;
  preventDefault?: boolean;
}) {
  const form = useForm<z.output<typeof farmNameSchema>>({
    resolver: zodResolver(farmNameSchema),
    defaultValues: {},
  });
  const navigate = useNavigate();
  const appToast = useAppToast();
  const dispatch = useAppDispatch();

  const updateName = async (newName: string) => {
    const sessionResponse = await verifyUserSession();
    if (!sessionResponse || "error" in sessionResponse) {
      return navigate(paths.auth.root, { replace: true });
    }

    const authToken = sessionResponse.authToken;

    const addProductResponse = await setFarmName({
      authToken: authToken,
      name: newName,
    });

    if (!addProductResponse.ok) {
      appToast("error Error creating product");
      console.error("Error creating product:", addProductResponse.error);
      return;
    }

    appToast("success Name updated successfully");
    dispatch(setStateFarmName(newName));
  };

  const handleSubmit = async (
    data: z.output<typeof farmNameSchema>
  ): Promise<void> => {
    const farmName = data.name;
    if (!preventDefault) updateName(farmName);
    if (typeof(handleParentSubmit) === "function") handleParentSubmit(farmName);
    form.reset({ name: "" });
  };

  return (
    <div className={cn("flex flex-col gap-6 w-full mt-8", className)}>
      <Label className="text-xl font-bold">Farm Name</Label>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter the name of your farm"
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
            <Button type="submit">Set Farm Name</Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
