import { Button } from "@/ui/components/button/Button";
import { cn } from "@/ui/lib/utils";
import { useRef, useState } from "react";
import AppAlertDialog from "./AppAlertDialog";
// import { postMessageToServer } from "@/app/api/controller/api";
import { MessageType } from "@/shared/types";
// import useAppToast from "@/app/utils/hooks/useAppToast";
// import { createUserProfileMessage } from "../api/controller/farmApi";
// import { verifyUserSession } from "../api/util/util";
// import { useNavigate } from "react-router-dom";
// import paths from "../router/paths";

export default function MessageForm({
  className,
  messageLabel,
  confirm,
  submitBtnText = "Send Message",
}: // farmId,
// userId,
// toFarm,
{
  className?: string;
  messageLabel?: string;
  confirm?: boolean;
  submitBtnText?: string;
  farmId: MessageType["farmId"];
  userId: MessageType["userId"];
  toFarm: boolean;
}) {
  const [confirmDialogOpen, setConfirmDialogOpen] = useState<boolean>(false);
  const formButtonRef = useRef<HTMLButtonElement>(null);
  // const appToast = useAppToast();
  // const navigate = useNavigate();

  // const sendMessage = async (farmId: number, message: string) => {
  //   const sessionResponse = await verifyUserSession();
  //   if (!sessionResponse || "error" in sessionResponse) {
  //     return navigate(paths.auth.root, { replace: true });
  //   }

  //   const authToken = sessionResponse.authToken;

  //   const sendMessageResponse = await createUserProfileMessage({
  //     authToken: authToken,
  //     farm_id: 123, // Replace with the actual farm ID
  //     message,
  //   });

  //   if (!sendMessageResponse.ok) {
  //     appToast("error Error sending message");
  //     console.error("Error sending message:", sendMessageResponse.error);
  //     return;
  //   }

  //   appToast("success Message sent successfully");
  // };

  const handleSubmit = async (): Promise<void> => {
  };

  // const [, formAction, isPending] = useActionState(
  //   handleSubmit,
  //   "initialState"
  // );

  return (
    <form
      onSubmit={handleSubmit}
      // onSubmit={form.handleSubmit(handleSubmit)}
      className={cn("flex flex-col gap-4 w-full", className)}
    >
      {messageLabel && messageLabel !== "" ? (
        <label>{messageLabel}</label>
      ) : null}
      <textarea
        name="message"
        placeholder="Type your message..."
        className="min-h-36 p-4 rounded-lg outline-none"
      />
      {confirm ? (
        <AppAlertDialog
          title="Send Message"
          open={confirmDialogOpen}
          setOpen={setConfirmDialogOpen}
          content=""
          continueAction={() => formButtonRef?.current?.click()}
        >
          <div className="w-full flex justify-center">
            <Button type="button">
            {/* <Button type="button" disabled={isPending}> */}
              {submitBtnText}
            </Button>
            <button
              type="submit"
              className={"hidden"}
              ref={formButtonRef}
            ></button>
          </div>
        </AppAlertDialog>
      ) : (
        <Button type="submit" >
        {/* <Button type="submit" disabled={isPending}> */}
          {submitBtnText}
        </Button>
      )}
    </form>
  );
}
