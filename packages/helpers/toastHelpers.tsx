import { ReactNode } from "react";
import { toast } from "sonner";

export function showErrorToast(status?: string, message?: string) {
  const content: ReactNode = (
    <div className="flex flex-col">
      <span className="font-bold text-base">Thông báo</span>
      <span>
         {message}
      </span>
    </div>
  );

  toast.error(content, {
    className: "bg-red-700 text-white border border-red-500",
  });
}

export function showInfoToast(title: string, message?: string) {
  const content: ReactNode = (
    <div className="flex flex-col">
      <span className="font-bold text-base">{title}</span>
      {message && <span>{message}</span>}
    </div>
  );

  toast.info(content, {
    className: "bg-blue-700 text-white border border-blue-500",
  });
}
