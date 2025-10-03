"use client";
import { Separator } from "@/ui/components/separator/Separator";
import { formatUTCDateToLocal } from "@/lib/utils";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/ui/components/accordion/Accordion";
import { useAppSelector } from "@/state/hooks";
import PageContainer from "@/components/PageContainer";
import { SignInMessage } from "@/components/SignInMessage";

export default function MessagesPage() {
  const user = useAppSelector((state) => state.user);

  return (
    <PageContainer>
      <h1 className="text-4xl font-bold">Messages</h1>
      {user.signedIn ? (
        <div className="flex flex-col w-full p-8 max-w-4xl">
          {user.messages.length === 0 ? (
            <p className="p-4 text-start">You have no messages</p>
          ) : (
            <>
              {user.messages.map((message, index) => (
                <Accordion
                  key={index}
                  type="single"
                  collapsible
                  className="w-full"
                >
                  <AccordionItem value="item-1 w-full">
                    <AccordionTrigger className="p-4">
                      <div className="text-xs sm:text-sm md:text-lg w-full">
                        <span className="text-md">
                          {message.from_id ? "To:" : "From:"}
                        </span>
                        <div className="flex flex-wrap justify-between gap-8 mt-4">
                          <span>{message.from_id}</span>
                          <span className="mr-16">
                            {formatUTCDateToLocal(message.creation_date)}
                          </span>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <>
                        <div>
                          <p className="p-4 text-lg">{message.message}</p>
                        </div>
                        <Separator />
                      </>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              ))}
            </>
          )}
        </div>
      ) : (
        <SignInMessage />
      )}
    </PageContainer>
  );
}
