import React from "react";
import { AppToolbar } from "./app-toolbar/AppToolbar";
import { cn } from "@/ui/lib/utils";
import LoadingWithToolbar from "./LoadingWithToolbar";
import useForceDelay from "../utils/hooks/useForceDelay";
import ErrorBoundary from "./ErrorBoundary";

interface PageContainerProps {
  children: React.ReactNode;
  showToolbar?: boolean;
  className?: string;
  isLoading?: boolean;
}

const PageContainer: React.FC<PageContainerProps> = ({
  children,
  showToolbar = true,
  className,
  isLoading = false,
}) => {
  const loading = useForceDelay();

  if (loading || isLoading) {
    return (
      <>
        {showToolbar ? <AppToolbar back logo /> : null}
        <LoadingWithToolbar />
      </>
    );
  }

  return (
    <>
      {showToolbar ? <AppToolbar back logo /> : null}

      <div
        className={cn(
          "flex flex-col items-center justify-between w-full h-full mt-8 p-4",
          className
        )}
      >
        <ErrorBoundary>{children}</ErrorBoundary>
      </div>
    </>
  );
};

export default PageContainer;
