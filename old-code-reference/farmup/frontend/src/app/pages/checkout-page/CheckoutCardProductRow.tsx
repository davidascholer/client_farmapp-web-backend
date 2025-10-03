import { formatNumberToPrice } from "@/shared/utils";

const CheckoutCardProductRow = ({
    name,
    price,
    quantity,
  }: {
    name: string;
    price: number;
    quantity: number;
  }) => {
    const total = price * quantity;
  
    return (
      <div>
        <span>{name}</span>
        <div className="flex justify-start gap-8">
          <div className="flex gap-2">
            <span>{formatNumberToPrice(price)}</span>
            <span>{"x"}</span>
            <span>{quantity}</span>
          </div>
          <div className="flex gap-2">
            <span>Total:</span>
            <span>{formatNumberToPrice(total)}</span>
          </div>
        </div>
      </div>
    );
  };
  
  export default CheckoutCardProductRow;
