import { ModalFuncProps } from "antd";
import i18next from "i18next";
import React from "react";

// modalService.ts
type ModalInstance = {
    destroy?: () => void;
};

type ModalFunc = (options: any) => ModalInstance | void;

let confirmFn: ModalFunc | null = null;
let infoFn: ModalFunc | null = null;
let successFn: ModalFunc | null = null;
let errorFn: ModalFunc | null = null;
let warningFn: ModalFunc | null = null;
let formFn: ModalFunc | null = null;

let isModalOpen = false;

export function setModalHandlers(handlers: {
    confirm: ModalFunc;
    info: ModalFunc;
    success: ModalFunc;
    error: ModalFunc;
    warning: ModalFunc;
    form?: ModalFunc; // 👈 thêm handler cho form modal
}) {
    confirmFn = handlers.confirm;
    infoFn = handlers.info;
    successFn = handlers.success;
    errorFn = handlers.error;
    warningFn = handlers.warning;
    formFn = handlers.form ?? null;
}

type ShowWithAutoCloseOptions = ModalFuncProps & {
    duration?: number;
};

//
// Hàm helper tự động đóng
function showWithAutoClose(fn: ModalFunc | null, options: ShowWithAutoCloseOptions) {
    if (!fn) {
        console.warn("Modal function not set");
        return;
    }

    // Nếu modal đang mở, bỏ qua
    if (isModalOpen) return;

    isModalOpen = true;

    const modalInstance = fn({
        ...options,
        onOk: () => {
            isModalOpen = false;
            options.onOk?.();
        },
        onCancel: () => {
            isModalOpen = false;
            options.onCancel?.();
        },
    });

    if (options.duration && modalInstance?.destroy) {
        setTimeout(() => {
            modalInstance.destroy?.();
            isModalOpen = false;
        }, options.duration);
    }

    return modalInstance;
}

export function showModalConfirm(options: any) {
    return showWithAutoClose(confirmFn, options);
}

export function showModalInfo(options: any) {
    return showWithAutoClose(infoFn, options);
}

export function showModalSuccess(options: any) {
    return showWithAutoClose(successFn, options);
}

export function showModalError(options: any) {
    return showWithAutoClose(errorFn, options);
}

export function showModalWarning(options: any) {
    return showWithAutoClose(warningFn, options);
}

//
export function showModalNotificationToAPI(options: any) {
    if (!infoFn) return console.warn("Info modal function not set");

    const { duration = 0, showCountdown = false, content, ...rest } = options;

    let secondsToGo = Math.ceil(duration / 1000);

    const getContent = () =>
        React.createElement(
            "div",
            { style: { whiteSpace: "pre-line" } },
            React.createElement("div", {}, `${i18next.t("MoTa")}: ${content}`),
            showCountdown
                ? React.createElement(
                    "div",
                    { style: { marginTop: "2px", color: "red", fontStyle: "italic" } },
                    `${i18next.t("TuDongDongThongBaoSau")} (${secondsToGo}s)`
                )
                : ""
        );

    const instance = infoFn({
        ...rest,
        content: showCountdown ? getContent() : content,
    }) as { update?: (opts: any) => void; destroy: () => void };

    if (duration > 0 && instance?.destroy) {
        if (showCountdown && instance.update) {
            const timer = setInterval(() => {
                secondsToGo -= 1;
                instance.update!({ content: getContent() });
            }, 1000);

            setTimeout(() => {
                clearInterval(timer);
                instance.destroy();
            }, duration);
        } else {
            setTimeout(() => {
                instance.destroy();
            }, duration);
        }
    }
}

export function showModalForm(options: {
  title: string;
  content: React.ReactNode;   // 👈 form do bạn truyền từ ngoài
  onSubmit: () => Promise<any> | void; // 👈 bạn tự handle submit
  onCancel?: () => void;
  okText?: string;
  cancelText?: string;
}) {
  if (!formFn) {
    console.warn("Form modal function not set");
    return;
  }

  return formFn({
    title: options.title,
    content: options.content,   // 👈 bạn truyền component form vào đây
    okText: options.okText ?? "Xác nhận",
    cancelText: options.cancelText ?? "Hủy",
    centered: true,
    onOk: async () => {
      try {
        await options.onSubmit?.();   // 👈 bạn tự xử lý lấy data từ form
      } catch (err) {
        console.error("Submit error:", err);
        throw err; // giữ modal không đóng nếu validate fail
      }
    },
    onCancel: options.onCancel,
  });
}

// --- helpers ---
export const notify = (type: "success" | "error", t: any, msg: string) => {
  const fn = type === "success" ? showModalSuccess : showModalError;
  fn({ title: type === "success" ? t("ThongBao") : t("Loi"), content: t(msg), okText: t("Thoat"), centered: true });
};