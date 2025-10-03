import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/ui/components/alert-dialog/AlertDialog";
import * as React from "react";

const AppAlertDialog = ({
  open,
  setOpen,
  title,
  children,
  content,
  continueText = "Continue",
  cancelText = "Cancel",
  cancelAction = () => console.log("alert canceled"),
  continueAction = () => console.log("alert continued"),
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
  title: string;
  children?: React.ReactNode;
  content: string | React.ReactNode;
  continueText?: string | null; // Explicitly set to null if you want to hide the continue button
  cancelText?: string;
  cancelAction?: () => void;
  continueAction?: () => void;
}) => {
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>{children}</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{content}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={cancelAction}>
            {cancelText}
          </AlertDialogCancel>
          {continueText && continueText !== null ? (
            <AlertDialogAction onClick={continueAction}>
              {continueText}
            </AlertDialogAction>
          ) : null}
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default AppAlertDialog;
