import { useForm } from "react-hook-form";
import { addProductSchema } from "../schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { startTransition, useState } from "react";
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
import { Input } from "@/ui/components/input/Input";
import { Button } from "@/ui/components/button/Button";
import { FarmProductClientType } from "@/shared/types";
import { Label } from "@/ui/components/label/Label";
import { Minus, Plus } from "lucide-react";
import { Separator } from "@/ui/components/separator/Separator";
import { verifyUserSession } from "@/app/api/util/util";
import { useNavigate } from "react-router-dom";
import paths from "@/app/router/paths";
import { updateProductFromFarm } from "@/app/api/controller/farmApi";
import useAppToast from "@/app/utils/hooks/useAppToast";
import { useAppDispatch } from "@/state/hooks";
import { updateProductQuantity } from "@/state/services/farmSlice";

function AddSubtractProductRow({
  product,
}: {
  product: FarmProductClientType;
}) {
  const navigate = useNavigate();
  const appToast = useAppToast();
  const dispatch = useAppDispatch();
  const [orderQuantity, setOrderQuantity] = useState(
    product.quantity_in_stock || 0
  );
  const handleAddButtonClicked = () => {
    const newQuantity = orderQuantity + 1;
    setOrderQuantity(newQuantity);
  };
  const handleSubtractButtonClicked = () => {
    if (orderQuantity > 0) {
      const newQuantity = orderQuantity - 1;
      setOrderQuantity(newQuantity);
    }
  };

  const updateInventory = async (
    product_name: FarmProductClientType["product_name"],
    new_quantity: FarmProductClientType["quantity_in_stock"]
  ) => {
    const sessionResponse = await verifyUserSession();
    if (!sessionResponse || "error" in sessionResponse) {
      return navigate(paths.auth.root, { replace: true });
    }

    const authToken = sessionResponse.authToken;

    const addProductResponse = await updateProductFromFarm({
      authToken: authToken,
      product_name: product_name,
      quantity_in_stock: new_quantity,
    });

    if (!addProductResponse.ok) {
      appToast("error Error creating product");
      console.error("Error creating product:", addProductResponse.error);
      return;
    }

    appToast("success Product created successfully");
    dispatch(
      updateProductQuantity({
        productName: product_name,
        newQuantity: new_quantity,
      })
    );
  };

  return (
    <div>
      <div className="flex justify-evenly items-center mt-8">
        <Button
          disabled={orderQuantity === 0}
          variant="default"
          onClick={handleSubtractButtonClicked}
          className="rounded-full size-12 border-4 disabled:border-0 border-primary bg-transparent hover:bg-primary transition-all duration-500"
        >
          <Minus />
        </Button>
        <span className="flex justify-center items-center m-1">
          <span className="mx-3 select-none text-xs sm:text-sm">
            New Quantity
          </span>
          <Input
            value={orderQuantity}
            type="string"
            onChange={(e) => {
              e.preventDefault();
              const newValue = Number(e.target.value);
              if (newValue && newValue >= 0) setOrderQuantity(newValue);
              else if (newValue < 0) setOrderQuantity(0);
              else setOrderQuantity(0);
            }}
            className="w-16 text-center"
          />
        </span>
        <Button
          variant="default"
          onClick={handleAddButtonClicked}
          className="rounded-full size-12 border-4 disabled:border-0 border-primary bg-transparent hover:bg-primary transition-all duration-500"
        >
          <Plus />
        </Button>
      </div>
      <Button
        variant="ghost"
        disabled={orderQuantity === product.quantity_in_stock}
        onClick={()=>updateInventory(product.product_name, orderQuantity)}
        className="w-full border-4 mt-8 disabled:border-0 border-primary bg-transparent hover:bg-primary transition-all duration-500"
      >
        Save Changes
      </Button>
      <Separator className="my-8" />
    </div>
  );
}

export default function FarmProductForm({
  className,
  farmProducts,
  handleParentAddSubmit,
  handleParentRemoveSubmit,
}: {
  className?: string;
  farmProducts: FarmProductClientType[];
  handleParentAddSubmit: (product: FarmProductClientType) => void;
  handleParentRemoveSubmit: (
    product: FarmProductClientType
  ) => void;
}) {
  const form = useForm<z.output<typeof addProductSchema>>({
    resolver: zodResolver(addProductSchema),
    defaultValues: {},
  });

  const handleSubmit = async (
    data: z.output<typeof addProductSchema>
  ): Promise<void> => {
    // Call the server action
    startTransition(() => {
      // Convert form data to a product
      const product: FarmProductClientType = {
        product_name: data.name,
        price_per_unit: data.price,
        unit: data.unit,
        quantity_in_stock: data.quantity,
      };

      handleParentAddSubmit(product);
      form.reset({ name: "", price: 0, unit: "", quantity: 0 });
    });
  };

  return (
    <div>
      <Label className="text-xl font-bold">My Products</Label>
      <div className={cn("flex flex-col gap-6 w-full mt-8", className)}>
        {farmProducts.length > 0 ? (
          farmProducts.map((product: FarmProductClientType, index: number) => (
            <div>
              <div
                key={index}
                className="flex justify-between items-center px-2 my-4 text-xs sm:text-sm"
              >
                <Label className="mx-2 text-xl">{product.product_name}</Label>
                <Label className="mx-2">
                  ${product.price_per_unit} per {product.unit}
                </Label>
                <Label className="mx-2">
                  Quantity In Stock: {product.quantity_in_stock}
                </Label>
                <Button
                  className="rounded-full size-12 border-4 disabled:border-0 border-red-500 bg-transparent hover:bg-red-500 transition-all duration-500"
                  // disabled={product.quantity_in_stock > 0}
                  onClick={() => {
                    handleParentRemoveSubmit(product);
                  }}
                >
                  <Minus />
                </Button>
              </div>
              <AddSubtractProductRow product={product} key={index} />
            </div>
          ))
        ) : (
          <span className="mb-8">Your farm doesn't have any products.</span>
        )}
      </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)}>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label className="text-lg font-bold w-full text-center">
                Add Product
              </Label>
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. Apples" {...field} type="text" />
                    </FormControl>
                    <FormDescription>
                      {/* enter a message for the user to see or keep blank to allocate space for an error */}
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Price Per Unit</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g. 1.99"
                        {...field}
                        type="number"
                        step="0.01"
                        onChange={(e) => {
                          e.preventDefault();
                          const newValue = Number(e.target.value);
                          if (newValue && newValue >= 0)
                            field.onChange(newValue);
                          else field.onChange();
                        }}
                      />
                    </FormControl>
                    <FormDescription>
                      {/* enter a message for the user to see or keep blank to allocate space for an error */}
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="unit"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Unit</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g. lbs, each, bundle, etc."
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
              <FormField
                control={form.control}
                name="quantity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Initial Quantity</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        // value={0}
                        defaultValue={0}
                        type="number"
                        onChange={(e) => {
                          e.preventDefault();
                          const newValue = Number(e.target.value);
                          if (newValue && newValue >= 0)
                            field.onChange(Math.round(newValue));
                          else if (newValue < 0) field.onChange(0);
                          else field.onChange();
                        }}
                      />
                    </FormControl>
                    <FormDescription>
                      {/* enter a message for the user to see or keep blank to allocate space for an error */}
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <Button type="submit" className="mx-auto">
              Add Product
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
