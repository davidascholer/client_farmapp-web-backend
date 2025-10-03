import { ErrorResponseType, TransactionClientType } from "@/shared/types";
import { useEffect, useState } from "react";
import AppDataTable from "@/app/pages/transactions-page/TransactionsDataTable";
import { useAppSelector } from "@/state/hooks";
import { getUserFarmTransactions } from "@/app/api/controller/farmApi";
import { verifyUserSession } from "@/app/api/util/util";
import PageContainer from "@/app/components/PageContainer";

const headerCells = ["Date", "Customer", "Farm", "Payment", "Total"];

export default function FarmTransactionsPage() {
  const user = useAppSelector((state) => state.user);
  const [error, setError] = useState<string | null>(null);
  const [transactions, setTransactions] = useState<TransactionClientType[]>([]);
  // const navigate = useNavigate();
  // const [filteredTransactions, setFilteredTransactions] = useState<
  //   ClientTransactionType[]
  // >([]);

  // useLayoutEffect(() => {
  //   if (!farmUser) navigate("/auth", { replace: true });
  //   setFechedUser(farmUser);
  // }, [navigate]);

  // const handleFilterTransactions = (orderedTransactions:ClientTransactionType[]) => {
  //   setFilteredTransactions(orderedTransactions);
  // };

  useEffect(() => {
    // Fetch the transaction data
    const fetchTransactions = async () => {
      setError(null);
      if (!user) return;

      const authTokenResponse = await verifyUserSession();
      if (!authTokenResponse.ok) {
        console.error("Please login to add farms to your favorites");
      }

      const authToken = (authTokenResponse as { authToken: string }).authToken;
      if (!authToken) {
        console.error("No auth token found");
        return;
      }
      const userTransactionResponse = await getUserFarmTransactions({
        authToken,
      });

      if (!userTransactionResponse.ok) {
        console.error((userTransactionResponse as ErrorResponseType).error);
        return;
      }

      const transactions = userTransactionResponse.data as TransactionClientType[];
      setTransactions(transactions);
    };
    fetchTransactions();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <PageContainer>
      <div className="p-2 sm:p-8 lg:p-16 w-full">
        {error && (
          <p className="w-full text-red-500 text-center p-2">{error}</p>
        )}
        <h1 className="m-8 text-2xl">Order History</h1>
        <AppDataTable
          transactions={transactions}
          headerCells={headerCells}
          className="text-xs sm:text-sm md:text-base lg-text-lg"
        />
      </div>
    </PageContainer>
  );
}
