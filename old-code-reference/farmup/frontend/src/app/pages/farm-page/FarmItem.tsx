import { Button } from "@/ui/components/button/Button";
import { cn } from "@/ui/lib/utils";
import { truncatedStrings } from "@/shared/utils";
import { Minus, Plus } from "lucide-react";
import { FarmProductClientType, TransactionProductType } from "@/shared/types";

const FarmItem = ({
  product,
  updateCurrentOrder,
  isStand,
  orderQuantity,
  className,
}: {
  product: FarmProductClientType;
  updateCurrentOrder: (product: FarmProductClientType, quantity:TransactionProductType['quantity']) => void;
  isStand: boolean;
  orderQuantity: number;
  className?: string;
}) => {
  const handleAddButtonClicked = () => {
    if (orderQuantity < product.quantity_in_stock) {
      const newQuantity = orderQuantity + 1;
      updateCurrentOrder(product, newQuantity);
    }
  };

  const handleSubtractButtonClicked = () => {
    if (orderQuantity > 0) {
      const newQuantity = orderQuantity - 1;
      updateCurrentOrder(product, newQuantity);
    }
  };

  return (
    <div
      className={cn(
        "flex flex-col mb-6 xs:flex-row xs:mb-1 justify-between items-start",
        className
      )}
    >
      <div className="flex-1 flex flex-col justify-start text-start mb-4">
        <div className="flex font-extrabold justify-start items-center">
          <div className="flex font-extrabold justify-start items-center">
            <p className="text-ellipsis line-clamp-3">
              {truncatedStrings(product.product_name, 12)}
            </p>
          </div>
          <div className="flex font-extrabold justify-center items-center m-3">
            <p>${product.price_per_unit}</p>
            <p>/{product.unit}</p>
          </div>
        </div>
        <span className="font-medium">
          {product.quantity_in_stock} in stock
        </span>
      </div>
      {isStand ? (
        <div className="flex flex-col justify-center items-center m-1">
          <div
            className="flex 
        font-extrabold items-center justify-center"
          >
            <Button
              disabled={orderQuantity <= 0}
              variant="default"
              onClick={() => handleSubtractButtonClicked()}
              className="rounded-full size-16 border-4 disabled:border-0 border-primary bg-transparent hover:bg-primary transition-all duration-500"
            >
              <Minus />
            </Button>
            <p className="mx-3 select-none">Quantity: {orderQuantity}</p>
            <Button
              disabled={orderQuantity >= product.quantity_in_stock}
              variant="default"
              onClick={() => handleAddButtonClicked()}
              className="rounded-full size-16 border-4 disabled:border-0 border-primary bg-transparent hover:bg-primary transition-all duration-500"
            >
              <Plus />
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default FarmItem;
