import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
  CardDescription,
} from "@/ui/components/card/Card";
import { formatNumberToPrice } from "@/shared/utils";
import { TransactionClientType } from "@/shared/types";

const CheckoutCard = ({
  transaction,
}: {
  transaction: TransactionClientType;
}) => {
  return (
    <Card className="border-none p-4">
      <CardHeader>
        <CardTitle className="text-xl">Basket:</CardTitle>
      </CardHeader>
      <CardContent></CardContent>
      {transaction.products.map((product, index) => (
        <CardContent key={index}>
          <div>
            <span>{product.product_name}</span>
            <div className="flex justify-start gap-8">
              <div className="flex gap-2">
                <span>{formatNumberToPrice(product.price_per_unit)}</span>
                <span>{"x"}</span>
                <span>{product.quantity_sold}</span>
              </div>
              <div className="flex gap-2">
                <span>Total:</span>
                <span>
                  {formatNumberToPrice(
                    product.price_per_unit * product.quantity_sold
                  )}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      ))}
      <>
        {transaction.discount &&
        transaction.discount.discount_total &&
        transaction.discount.discount_total ? (
          <>
            <CardDescription className="flex flex-col gap-3 text-sm">
              <div>
                Discount applied:{" "}
                {transaction.discount.discount_total ? formatNumberToPrice(transaction.discount.discount_total): "$0.00"}
              </div>
              {transaction.discount.discount_message ? (
                <div>{transaction.discount.discount_message}</div>
              ) : null}
              <div>
                Total Before Discount:{" "}
                {transaction.total
                  ? formatNumberToPrice(transaction.total)
                  : "$0.00"}
              </div>
              <div>
                Total Discount:{" "}
                {transaction.discount.discount_total
                  ? formatNumberToPrice(transaction.discount.discount_total)
                  : "$0.00"}
              </div>
            </CardDescription>
            <CardFooter className="flex justify-center text-xl mt-10">
              <h2>
                Total:{" "}
                {transaction.discount.total_after_discount
                  ? formatNumberToPrice(
                      transaction.discount.total_after_discount
                    )
                  : formatNumberToPrice(transaction.total)}
              </h2>
            </CardFooter>
          </>
        ) : (
          <CardFooter className="flex justify-center text-xl mt-10">
            <h2>Total: {formatNumberToPrice(transaction.total)}</h2>
          </CardFooter>
        )}
      </>
    </Card>
  );
};

export default CheckoutCard;
