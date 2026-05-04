import { t } from "i18next";
import { ReactNode } from "react";
import { toast } from "sonner";

export function showErrorToast(status: string, message?: string) {
  const content: ReactNode = (
    <div className="flex flex-col">
      <span className="font-bold text-base">{status || "Lỗi"}: {t("ThongBao")}</span>
      <span>{message}</span>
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

export function showSuccessToast(title: string, message?: string) {
  const content: ReactNode = (
    <div className="flex flex-col">
      <span className="font-bold text-base">{title}</span>
      {message && <span>{message}</span>}
    </div>
  );

  toast.success(content, {
    className: "bg-green-700 text-white border border-green-500",
  });
}

export function showWarningToast(title: string, message?: string) {
  const content: ReactNode = (
    <div className="flex flex-col">
      <span className="font-bold text-base">{title}</span>
      {message && <span>{message}</span>}
    </div>
  );

  toast.warning(content, {
    className: "bg-yellow-600 text-white border border-yellow-500",
  });
}
