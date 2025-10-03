import { Button } from "@/ui/components/button/Button";
import TransactionDetail from "../../components/TransactionDetail";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function PostPurchasePage() {
  const { transactionId } = useParams<{ transactionId: string }>();
  const [transaction, setTransaction] = useState(null);
  const params = useParams<{ id: string; slug: string }>();

  // Todo: Fetch transaction details using transactionId
  // example implementation below
  // useEffect(() => {
  //   const fetchTransaction = async () => {
  //     const response = await fetch(`/api/transactions/${transactionId}`);
  //     const data = await response.json();
  //     setTransaction(data);
  //   };

  //   fetchTransaction();
  // }, [transactionId]);

  return (
    <div>
      <div className="p-4 max-w-xl mx-auto">
        <h1 className="text-center text-lg font-semibold">
          Order Created Successfully
        </h1>
        {transaction ? (
          <TransactionDetail
            transaction={transaction}
            header={"Order: " + transactionId}
          />
        ) : null}
        <div className="w-full flex justify-center">
          <Button className="mt-4 w-7/12" onClick={() => window.history.go(-2)}>
            Exit
          </Button>
        </div>
      </div>
    </div>
  );
}
