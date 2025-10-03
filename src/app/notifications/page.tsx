"use client";
// import { getFarmsByIds } from "@/shared/api";
import { Separator } from "@/ui/components/separator/Separator";
import {
  formatUTCDateToLocal,
  // filterNotificationsFromFarms,
} from "@/lib/utils";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/ui/components/accordion/Accordion";
import { useAppSelector } from "@/state/hooks";
import PageContainer from "@/components/PageContainer";
import { SignInMessage } from "@/components/SignInMessage";
// import { set } from "date-fns";

export default function NotificationsPage() {
  const user = useAppSelector((state) => state.user);

  // useEffect(() => {
  //   // Page initialization

  //   // Reset the notifications
  //   const fetchNotifications = async () => {
  //     if (!farmUser?.saved) return;

  //     // Fetch the notifications from the user's saved farms
  //     // const response: FarmsResponseType | ErrorResponseType =
  //     //   await Promise.resolve([]);
  //     // if ((response as ErrorResponseType).ok === false) {
  //     //   console.error("Error fetching notifications", response);
  //     //   return;x
  //     // }
  //     // const farms: FarmClientType[] = (response as FarmsResponseType).data
  //     //   .farms;

  //     // const farmNotifications = filterNotificationsFromFarms(farms);

  //     setFarms(farms);
  //     setNotifications([]); // Use the notifications from the farmUser state
  //   };

  //   // Init
  //   fetchNotifications();
  // }, [user]);

  return (
    <PageContainer>
      {user.signedIn ? (
        <div id="notifications">
          {user.notifications.length === 0 ? (
            <h1 className="h1-4">You have no notifications</h1>
          ) : (
            <>
              {user.notifications.map((notification, index) => (
                <Accordion
                  key={index}
                  type="single"
                  collapsible
                  className="w-full"
                >
                  <AccordionItem value="item-1 w-full">
                    <AccordionTrigger className="p-4">
                      <div className="flex flex-wrap justify-between gap-8 text-xs sm:text-sm md:text-lg w-full">
                        <span className="mr-16">
                          {formatUTCDateToLocal(notification.creation_date)}
                        </span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <>
                        <p className="p-4 text-xl">{notification.message}</p>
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
