import { Button, ButtonProps } from "@/ui/components/button/Button";
import { PaymentTypes } from "@/shared/types";
import { cn } from "@/ui/lib/utils";

const CheckoutPaymenetButton = ({
  method,
  className,
  variant = "default",
  formAction,
  form,
}: {
  method: PaymentTypes;
  className?: string;
  variant?: ButtonProps["variant"];
  formAction?:
    | string
    | ((formData: FormData) => void | Promise<void>)
    | undefined;
  form?: string;
}) => {
  let color;
  let imageSrc;
  let height;

  switch (method) {
    case "CASH":
      color = "#1D8E58"
      imageSrc = "/cash.svg";
      height = "h-1/2";
      break;
    case "VENMO":
      color = "#4582c3"
      imageSrc = "/venmo.svg";
      height = "h-1/2";
      break;
    case "ZELLE":
      color = "#664b9e"
      imageSrc = "/zelle.svg";
      height = "h-2/3";
      break;
  }

  return (
    <Button
      className={cn(`bg-[${color}] border border-[${color}]`, className)}
      variant={variant}
      form={form}
      formAction={formAction}
      type="submit"
    >
      <img className={height} src={imageSrc} />
    </Button>
  );
};

export default CheckoutPaymenetButton;
