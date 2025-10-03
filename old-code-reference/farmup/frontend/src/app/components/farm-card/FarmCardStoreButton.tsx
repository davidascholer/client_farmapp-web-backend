import { FarmonUserType } from "@/shared/types";
import { Button } from "@/ui/components/button/Button";
import { cn } from "@/ui/lib/utils";
import { Link } from "react-router-dom";

const FarmCardStoreButton = ({
  farmID,
  className,
}: {
  farmID: FarmonUserType["id"];
  className?: string;
}) => {
  return (
    <Button asChild className="flex justify-center">
      <Link
        className={cn("text-mg font-medium",
          className
        )}
        to={"/farm/" + farmID}
        viewTransition
      >
        View Store
      </Link>
    </Button>
  );
};

export default FarmCardStoreButton;
