import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
  CardDescription,
} from "@/ui/components/card/Card";
import {
  formatFloat,
  formatNumberToPrice,
  formatUTCDateToLocal,
} from "@/shared/utils";
import { Separator } from "@/ui/components/separator/Separator";
import { TransactionClientType } from "@/shared/types";

const TransactionDetailRow = ({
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

const TransactionDetail = ({
  transaction,
  header,
}: {
  transaction: TransactionClientType;
  header?: string;
}) => {
  return (
    <Card className="rounded-sm p-2 m-4 bg-background">
      {header ? (
        <CardHeader>
          <CardTitle className="text-xl">{header}</CardTitle>
        </CardHeader>
      ) : null}
      <CardContent>{formatUTCDateToLocal(transaction.date)}</CardContent>

      <CardContent className="text-lg">Items:</CardContent>
      {transaction.products.map((product, index) => (
        <CardDescription key={index} className="px-8 py-2">
          <TransactionDetailRow
            name={product.product_name}
            price={formatFloat(product.price_per_unit, 2)}
            quantity={product.quantity_sold}
          />
        </CardDescription>
      ))}

      <Separator className="w-10/12 my-8 mx-auto" />

      <CardDescription className="text-lg mb-8">
        Payment Method:  {transaction.payment_method}
      </CardDescription>
      <div className="flex justify-start gap-1 mb-8">
        <CardDescription className="flex-1 text-lg">
          Farm: {transaction.farmon_farm_name}
        </CardDescription>
        <CardDescription className="flex-1 text-lg">
            Purchaser: {transaction.farmon_client_email}
          </CardDescription>
      </div>

      <>
        {transaction.discount ? (
          <>
            <CardDescription className="text-lg">Discount:</CardDescription>
            <CardDescription className="flex flex-col gap-3 text-sm px-8 py-2">
              <div>Discount applied: {transaction.discount.discount_code}</div>
              {transaction.discount.discount_message ? (
                <div>{transaction.discount.discount_message}</div>
              ) : null}
              <div>
                Total Before Discount: {formatNumberToPrice(transaction.total)}
              </div>
              <div>
                Total Discount:{" "}
                {formatNumberToPrice(transaction.discount.discount_total)}
              </div>
            </CardDescription>
            <CardFooter className="flex justify-center text-xl mt-10">
              <h2>
                Total:{" "}
                {formatNumberToPrice(transaction.discount.total_after_discount)}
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

export default TransactionDetail;
