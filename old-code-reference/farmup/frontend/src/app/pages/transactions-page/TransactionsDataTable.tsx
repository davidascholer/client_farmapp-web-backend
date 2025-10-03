import { ScrollArea } from "@/ui/components/scroll-area/ScrollArea";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/ui/components/accordion/Accordion";
import { cn } from "@/ui/lib/utils";
import { formatNumberToPrice } from "@/shared/utils";
// import { useEffect, useState } from "react";
// import { ArrowUpDown } from "lucide-react";
import TransactionDetail from "../../components/TransactionDetail";
import { TransactionClientType } from "@/shared/types";

// const filterTransactionByDate = (transactions: ClientTransactionType[]) => {
//   // Insertion sort to sort transactions by date
//   const sortedTransactions: ClientTransactionType[] = transactions.slice();
//   for (let i = 1; i < sortedTransactions.length; i++) {
//     let j = i;
//     while (
//       j > 0 &&
//       sortedTransactions[j].date < sortedTransactions[j - 1].date
//     ) {
//       const temp = sortedTransactions[j];
//       sortedTransactions[j] = sortedTransactions[j - 1];
//       sortedTransactions[j - 1] = temp;
//       j--;
//     }
//   }
//   return sortedTransactions;
// };

const formatTransaction = (transaction: TransactionClientType): string[] => {
  // Convert date to local time
  const date = transaction.date ? new Date(transaction.date).toLocaleDateString("en-US") : "N/A";
  const total = formatNumberToPrice(transaction.total);

  const transactionCells: string[] = [
    date,
    transaction.farmon_client_email,
    transaction.farmon_farm_name,
    transaction.payment_method,
    total,
  ];
  return transactionCells;
};

const TransactionsDataTableHeader = ({
  columnTitles,
  className,
  children,
}: {
  columnTitles: string[];
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "flex w-full justify-start border-b-2 p-2 border-0",
        className
      )}
    >
      {columnTitles.map((title, index) => (
        <div key={index} className="flex-1 flex justify-start">
          <div className="flex flex-col sm:flex-row justify-center text-center items-center flex-1 mx-1">
            {title}
            {title === "Date" || title === "Total" || title === "Payment Type"
              ? children
              : null}
          </div>
        </div>
      ))}
    </div>
  );
};

const TransactionDataTableHeaderRow = ({
  columnTitles,
  className,
}: {
  columnTitles: string[];
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "flex w-full justify-start border-b-2 p-2 border-0",
        className
      )}
    >
      {columnTitles.map((title, index) => (
        <div key={index} className="flex-1 flex justify-start">
          <div className="flex flex-col sm:flex-row justify-center text-center items-center flex-1 mx-1">
            {title}
          </div>
        </div>
      ))}
    </div>
  );
};

const TransactionsDataTable = ({
  transactions,
  headerCells = [],
  className
}: {
  transactions: TransactionClientType[];
  headerCells?: string[];
  className?: string;
}) => {
  // const [filteredTransactions, setFilteredTransactions] = useState<
  //   ClientTransactionType[]
  // >(filterTransactionByDate(transactions));
  // const [filterType, setFilterType] = useState<"date-asc" | "date-desc">(
  //   "date-asc"
  // );

  // useEffect(() => {
  //   setFilteredTransactions(filterTransactionByDate(transactions));

  //   switch (filterType) {
  //     case "date-asc":
  //       setFilteredTransactions(filterTransactionByDate(transactions));
  //       break;
  //     case "date-desc":
  //       setFilteredTransactions(
  //         filterTransactionByDate(transactions).reverse()
  //       );
  //       break;
  //   }
  // }, [filterType, transactions]);

  return (
    <div
    className={cn(
      "rounded-md border min-w-[300px]",
      className
    )}
  >
      <ScrollArea className="flex p-2">
        {headerCells.length > 0 ? (
          <TransactionsDataTableHeader
            columnTitles={headerCells}
            className="font-bold border-b-2 pr-6 min-h-24"
          >
            {/* <button
              onClick={() => {
                if (filterType === "date-asc") {
                  setFilterType("date-desc");
                } else {
                  setFilterType("date-asc");
                }
              }}
            >
              <ArrowUpDown className="size-4 ml-2" />
            </button> */}
          </TransactionsDataTableHeader>
        ) : null}
        {/* Change this it filteredTransactions */}
        {transactions.length > 0 ? (
          <>
            {/* Change this it filteredTransactions */}
            {transactions.map((transaction, index) => (
              <Accordion
                key={index}
                type="single"
                collapsible
                className="w-full"
              >
                <AccordionItem value="item-1">
                  <AccordionTrigger>
                    <>
                      <TransactionDataTableHeaderRow
                        columnTitles={formatTransaction(transaction)}
                        className=""
                      />
                    </>
                  </AccordionTrigger>
                  <AccordionContent>
                    <TransactionDetail
                      transaction={transaction}
                      header={"order id: " + transaction.id}
                    />
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            ))}
          </>
        ) : (
          <div>No Transactions</div>
        )}
      </ScrollArea>
    </div>
  );
};

export default TransactionsDataTable;
