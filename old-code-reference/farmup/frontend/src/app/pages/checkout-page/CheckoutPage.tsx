/*
Functionality:
 - Fetch the farm id and order items through params
 - Display the order items and order total with payment options
 - Provide a checkout key and optional discount code
*/

import {
  ErrorResponseType,
  FarmProfileClientViewType,
  PaymentTypes,
  TransactionClientType,
  TransactionProductType,
} from "@/shared/types";
import { ShoppingBasket, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import FarmCard from "../../components/farm-card/FarmCard";
import { Button } from "@/ui/components/button/Button";
import { Input } from "@/ui/components/input/Input";
import CheckoutAccordion from "./CheckoutAccordion";
import CheckoutCard from "./CheckoutCard";
import CheckoutPaymenetButton from "./CheckoutPaymentButton";
import { AppToolbar } from "@/app/components/app-toolbar/AppToolbar";
import useAppToast from "@/app/utils/hooks/useAppToast";
import { formatParamsObj } from "@/shared/utils";
import { getFarmById } from "@/app/api/controller/farmApi";
import PageContainer from "@/app/components/PageContainer";
import { fetchTransaction, postTransaction } from "@/app/api/util/util";
import LoadingWithToolbar from "@/app/components/LoadingWithToolbar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/ui/components/accordion/Accordion";

export default function CheckoutPage() {
  const { id } = useParams();
  const farmId = Number(id);
  const [searchParams] = useSearchParams();
  const paramsObject = useRef(Object.fromEntries(searchParams.entries()));
  const appToast = useAppToast();
  const navigate = useNavigate();
  // Use state and side effects to fetch the farm data.
  const [findFarmByIdPending, startFindFarmByIdTransition] = useTransition();
  const [farm, setFarm] = useState<FarmProfileClientViewType | null>(null);
  const [discountCode, setDiscountCode] = useState<string>("");
  const [transactionInfo, setTransactionInfo] =
    useState<TransactionClientType | null>(null);

  const orderItems: TransactionProductType[] = useMemo(() => {
    const paramsArray = Object.entries(paramsObject.current).map(
      ([key, value]) => ({ key, value })
    );
    const params = formatParamsObj(paramsArray);
    return params;
  }, []);

  const postOrder = async (formData: FormData, paymentMethod: PaymentTypes) => {
    const farmCode = formData.get("farmCode")?.toString() || "";
    const farmMessage = formData.get("farmMessage")?.toString() || "";

    if (!farm) {
      return;
    }

    const response = await postTransaction({
      farm_id: farmId,
      products: orderItems,
      payment_method: paymentMethod,
      discount_code: discountCode,
      payment_code: farmCode,
      message: farmMessage,
    });
    if (!response.ok) {
      appToast("error " + (response as ErrorResponseType).error);
      return;
    }
    if (response.data) {
      const transaction = response.data as TransactionClientType;
      navigate(`/post-purchase/${transaction.id}`, { replace: true, state: { transaction } });
    }
  };

  const fetchTotal = async (discountCode: string) => {
    const response = await fetchTransaction({
      farm_id: farmId,
      products: orderItems,
      payment_method: "CASH",
      discount_code: discountCode,
    });
    if (!response.ok) {
      appToast("error " + (response as ErrorResponseType).error);
      return;
    }
    if (response.data) {
      setDiscountCode(discountCode);
      setTransactionInfo(response.data as TransactionClientType);
    }
  };

  useEffect(() => {
    if (!farmId) return;
    startFindFarmByIdTransition(async () => {
      const response = await getFarmById({
        farm_id: farmId,
      });
      if (!response) appToast("error " + (response as ErrorResponseType).error);
      const farmData = response.data as FarmProfileClientViewType;
      if (farmData) {
        setFarm(farmData);
        fetchTotal("");
      }
    });

    // Do NOT add custom hook dependencies here
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [farmId]);

  return (
    <PageContainer showToolbar={false}>
      {findFarmByIdPending || !farm || !transactionInfo ? (
        <LoadingWithToolbar />
      ) : (
        <>
          <AppToolbar
            customItem={
              <button
                className="flex gap-2 text-sm justify-center items-center"
                onClick={() => navigate(-1)}
              >
                <span>Edit Cart</span>
                <ShoppingBasket />
              </button>
            }
          />
          <div className="max-w-[1000x] min-w-[300px] mx-auto flex flex-col gap-6 p-4">
            {farm && (
              <>
                <div>
                  <h1 className="text-2xl font-bold flex justify-start">
                    {farm.name}
                  </h1>
                  <CheckoutAccordion message="Farm Details">
                    <FarmCard farm={farm} />
                  </CheckoutAccordion>
                </div>
                <CheckoutCard transaction={transactionInfo} />
                <CheckoutAccordion message="Discount Code">
                  <div className="flex justify-between gap-2">
                    <form
                      action={(formData: FormData) => {
                        const discountCode = formData
                          .get("discountCode")
                          ?.toString();
                        if (!discountCode) return;
                        fetchTotal(
                          formData
                            .get("discountCode")
                            ?.toString()
                            .toUpperCase() || ""
                        );
                      }}
                      className="flex flex-1 max-w-sm items-center space-x-2 p-1"
                    >
                      <Input
                        type="text"
                        name="discountCode"
                        placeholder="Discount Code"
                        disabled={discountCode !== ""}
                      />
                      <Button type="submit" disabled={discountCode !== ""}>
                        {"Apply Code"}
                      </Button>
                    </form>
                    {discountCode ? (
                      <Button
                        variant="ghost"
                        onClick={() => {
                          setDiscountCode("");
                          fetchTotal("");
                        }}
                      >
                        {discountCode}
                        <X />
                      </Button>
                    ) : null}
                  </div>
                </CheckoutAccordion>

                <form id="post-order-form" className="flex flex-col gap-4">
                  <h2 className="text-lg mt-5">
                    Enter the checkout code for {farm.name} to complete this
                    purchase:
                  </h2>
                  <Input
                    className="mb-2"
                    type="text"
                    name="farmCode"
                    placeholder="Farm Checkout Code"
                  />
                  <h2 className="text-xl font-bold">Pay With</h2>
                  {farm.payment_methods.map((paymentMethod, index) => (
                    <CheckoutPaymenetButton
                      key={index}
                      formAction={(formData) =>
                        postOrder(formData, paymentMethod)
                      }
                      form="post-order-form"
                      method={paymentMethod}
                      className="rounded-lg w-full min-h-12 p-0 hover:bg-transparent transition-all duration-500"
                    />
                  ))}
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1 w-full">
                      <AccordionTrigger>
                        <div className="text-xs sm:text-sm md:text-lg w-full">
                          <span className="text-md">
                            {"Attach a message to the order"}
                          </span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent>
                        <Input
                          className="mb-4"
                          type="textarea"
                          name="farmMessage"
                          placeholder="Message to the farm"
                          maxLength={500}
                        />
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </form>
              </>
            )}
          </div>
        </>
      )}
    </PageContainer>
  );
}
