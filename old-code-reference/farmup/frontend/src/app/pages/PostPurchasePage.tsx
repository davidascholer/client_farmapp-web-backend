import { useLocation, useNavigate } from "react-router-dom";
import NotFound from "./NotFound";
import { Button } from "@/ui/components/button/Button";
import TransactionDetail from "../components/TransactionDetail";

export default function PostPurchasePage() {
  const { state } = useLocation();
  const transaction = state?.transaction;
  const navigate = useNavigate();

  /* Begin rendering */
  if (!transaction) return <NotFound />;

  return (
    <div>
      <div className="p-4 max-w-xl mx-auto">
        <h1 className="text-center text-lg font-semibold">Order Created Successfully</h1>
        {transaction ? (
          <TransactionDetail
            transaction={transaction}
            header={"Order: " + transaction.id}
          />
        ) : null}
        <div className="w-full flex justify-center">
          <Button className="mt-4 w-7/12" onClick={() => navigate(-2)}>
            Exit
          </Button>
        </div>
      </div>
    </div>
  );
}
