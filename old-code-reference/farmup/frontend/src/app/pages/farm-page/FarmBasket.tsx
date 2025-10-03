import {
  FarmProductClientType,
  FarmProfileClientViewType,
  TransactionProductType,
} from "@/shared/types";
import FarmCard from "../../components/farm-card/FarmCard";
import FarmItem from "./FarmItem";
import { ShoppingBasket, Store } from "lucide-react";

export default function FarmBasket({
  farm,
  visible = true,
  updateCurrentOrder,
  currentOrder,
}: {
  farm: FarmProfileClientViewType;
  visible?: boolean;
  updateCurrentOrder: (
    product: FarmProductClientType,
    quantity: TransactionProductType["quantity"]
  ) => void;
  currentOrder: TransactionProductType[];
}) {
  return (
    <div>
      <FarmCard farm={farm} />
      <div className="m-4">
        <p className="text-center">{farm.description}</p>
      </div>
      {visible ? (
        <div className="flex flex-col justify-center items-center text-2xl font-bold my-8">
          <ShoppingBasket />
          <h1 className="">Basket</h1>
        </div>
      ) : (
        <div className="flex flex-col justify-center items-center text-2xl font-bold my-8">
          <Store />
          <h1 className="">In Store</h1>
        </div>
      )}
      {farm.products.map((product, key) => (
        <div key={key} className="flex">
          {farm.products.length > 0 ? (
            <FarmItem
              product={product}
              isStand={visible}
              updateCurrentOrder={updateCurrentOrder}
              orderQuantity={
                currentOrder.find(
                  (item) => item.product_name === product.product_name
                )?.quantity || 0
              }
              className="flex-1"
            />
          ) : null}
        </div>
      ))}
    </div>
  );
}
