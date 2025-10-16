import { Loader2 } from "lucide-react";

export const Loading = () => {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <Loader2 className="text-primary h-8 w-8 animate-spin" />
    </div>
  );
};
