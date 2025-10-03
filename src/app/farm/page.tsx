"use client";
import { Button } from "@/ui/components/button/Button";
import {
  ErrorResponseType,
  FarmProfileClientViewType,
  FarmProductClientType,
  TransactionProductType,
} from "@/lib/types";
import { useEffect, useRef, useState } from "react";
import FarmBasket from "./farm-page/FarmBasket";
// import MessageForm from "@/app/components/MessageForm";
// import {
//   Accordion,
//   AccordionContent,
//   AccordionTrigger,
//   AccordionItem,
// } from "@/ui/components/accordion/Accordion";
import { useAppSelector } from "@/state/hooks";
import useAppToast from "@/utils/hooks/useAppToast";
import { getFarmById } from "@/api/controller/farmApi";
import PageContainer from "@/components/PageContainer";
import { SignInMessage } from "@/components/SignInMessage";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { formatObjectListToUrlParams, formatParamsObj } from "@/lib/utils";

export default function FarmPage() {
  const params = useParams();
  const farmId: number = parseInt(
    Array.isArray(params.id) ? params.id[0] : params.id || "-1"
  );
  const searchParams = useSearchParams();
  const paramsObject = useRef(Object.fromEntries(searchParams.entries()));
  interface UserState {
    id: number;
    signedIn: boolean;
    // Add other user properties as needed
    [key: string]: unknown;
  }

  const user: UserState = useAppSelector(
    (state: { user: UserState }) => state.user
  );
  const appToast = useAppToast();
  const router = useRouter();
  const [farm, setFarm] = useState<FarmProfileClientViewType | null>(null);
  const [currentOrder, setCurrentOrder] = useState<TransactionProductType[]>(
    []
  );
  const [error, setError] = useState<string | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const farmType =
    farm?.farm_type === 2
      ? "stand"
      : farm?.farm_type === 1
      ? "stand"
      : farm?.farm_type === 0
      ? "unlisted"
      : "none";

  // Fetch the farm data
  useEffect(() => {
    if (!farmId || farmId == -1) return;
    const fetchFarm = async () => {
      const response = await getFarmById({
        farm_id: farmId,
      });

      if (!response.ok) {
        setError((response as ErrorResponseType).error + "");
        return;
      }

      const farmData = response.data as FarmProfileClientViewType;
      if (!farmData) {
        setError("Unexpected response format");
      }
      setFarm(farmData);
      populateCurrentOrderWithParams(farmData);
    };
    fetchFarm();
  }, []);

  /**
   * Extract the products from the URL, then set an order object based on the farm products
   */
  const populateCurrentOrderWithParams = (farm: FarmProfileClientViewType) => {
    if (!farm) return;
    // Get the params from the URL
    const paramsArray = Object.entries(paramsObject.current).map(
      ([key, value]) => ({ key, value })
    );
    if (paramsArray && paramsArray.length > 0) setCheckoutOpen(true);

    // Format the params into an object
    const orderObjFromParams: TransactionProductType[] =
      formatParamsObj(paramsArray);

    // Create the orderProducts list based on the farm products while adding the quantity from the URL params
    farm.products.map((product: FarmProductClientType) => {
      const paramItem = orderObjFromParams.find(
        (item) => item.product_name === product.product_name
      );
      if (paramItem) {
        const farmProduct = farm.products.find(
          (item) => item.product_name === paramItem.product_name
        );
        if (!farmProduct) return;
        updateCurrentOrder(farmProduct, paramItem.quantity);
      }
    });
  };

  // Update the orderProducts list when the user updates the quantity of a product
  const updateCurrentOrder = (
    product: FarmProductClientType,
    quantityToUpdate: number
  ) => {
    setCurrentOrder((prevOrder) => {
      const existingProduct = prevOrder.find(
        (item) => item.product_name === product.product_name
      );

      // If the new product quantity is greater than the existing product quantity, set the new product quantity to the existing product quantity
      const maxQuantity = product.quantity_in_stock;
      const newQuantity =
        existingProduct?.quantity && quantityToUpdate > maxQuantity
          ? maxQuantity
          : quantityToUpdate;

      // console.debug("existingProduct", existingProduct);
      // console.debug("quantityToUpdate", quantityToUpdate);
      // const newQuantity =
      //   existingProduct?.quantity && quantityToUpdate > existingProduct.quantity
      //     ? existingProduct.quantity
      //     : quantityToUpdate;

      if (existingProduct) {
        if (quantityToUpdate <= 0) {
          return prevOrder.filter(
            (item) => item.product_name !== product.product_name
          );
        }

        return prevOrder.map((item) =>
          item.product_name === product.product_name
            ? { ...item, quantity: newQuantity }
            : item
        );
      } else {
        return [
          ...prevOrder,
          { product_name: product.product_name, quantity: newQuantity },
        ];
      }
    });
  };

  const handleCheckout = () => {
    // Check if the orderProducts list count properties are all greater than 0
    const basketOrderNotEmpty = currentOrder.some(
      (product) => product.quantity > 0
    );
    if (!basketOrderNotEmpty) {
      appToast("error You cannot checkout with an empty basket");
      return;
    }
    if (farm) {
      const objListToUrlParam = formatObjectListToUrlParams(currentOrder);
      const params = `/${farm.id}?${objListToUrlParam}`;
      const url = "/checkout" + params;
      window.history.replaceState(null, "", "/farm" + params);
      router.push(url);
    }
  };

  return (
    <PageContainer>
      <div className="max-w-xl mx-auto p-t-4 p-b-1 px-4 w-full">
        {farm ? (
          <>
            <FarmBasket
              farm={farm}
              visible={farmType === "stand" && checkoutOpen}
              updateCurrentOrder={updateCurrentOrder}
              currentOrder={currentOrder}
            />
            {farmType === "stand" ? (
              <>
                {checkoutOpen ? (
                  <Button
                    className="w-full mt-4 hover-highlight"
                    disabled={currentOrder.length <= 0}
                    onClick={handleCheckout}
                  >
                    <span className="select-none">Checkout</span>
                  </Button>
                ) : (
                  <Button
                    className="w-full mt-4 hover-highlight"
                    onClick={() =>
                      !(farm?.products?.length > 0) || !user.signedIn
                        ? console.warn("Shop button should be disabled")
                        : setCheckoutOpen(true)
                    }
                    disabled={!(farm?.products?.length > 0) || !user.signedIn}
                  >
                    <span className="select-none">Shop</span>
                  </Button>
                )}
              </>
            ) : null}
          </>
        ) : (
          <div className="flex justify-center items-center">{error}</div>
        )}
        {user.signedIn ? (
          // <Accordion className="mt-4" type="single" collapsible>
          //   <AccordionItem value="item-1">
          //     <AccordionTrigger>
          //       <p className="text-lg">send this farm a message</p>
          //     </AccordionTrigger>
          //     <AccordionContent>
          //       <MessageForm
          //         confirm
          //         farmId={farmId}
          //         userId={user.id}
          //         toFarm={true}
          //       />
          //     </AccordionContent>
          //   </AccordionItem>
          // </Accordion>
          <span></span>
        ) : (
          <SignInMessage message={"Sign in to order from " + farm?.name} />
        )}
      </div>
    </PageContainer>
  );
}
