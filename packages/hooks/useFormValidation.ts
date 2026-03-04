"use client";
import { TFunction } from "i18next";
import { showModalError } from "../helpers/modalHelpers";

/**
 * Custom AntD form validation handler
 * - Hiển thị modal lỗi đầu tiên
 * - Ẩn lỗi trên các field (reset)
 * - Hiển thị tên field + nội dung lỗi
 */
export const useFormValidation = (t?: TFunction) => {
    const showValidationError = (errorInfo: any, form?: any) => {
        if (!errorInfo?.errorFields?.length) return;

        const firstError = errorInfo.errorFields[0];
        const fieldName = firstError.name?.[0];
        const errorMsg = firstError.errors?.[0] ?? "Vui lòng kiểm tra lại thông tin.";

        // Lấy nhãn (label) của field nếu có
        const labelEl = document.querySelector(`label[for="${fieldName}"]`);
        const labelText = labelEl?.textContent?.trim() ?? fieldName ?? "Trường dữ liệu";

        // Hiển thị modal
        showModalError({
            title: t ? t("Common.ThongBaoLoi") : "Thông báo lỗi",
            content: `${labelText}: ${errorMsg}`,
            centered: true,
            onOk: () => {
                // Sau khi user đóng modal, scroll tới field lỗi
                if (form && fieldName) {
                    form.scrollToField(fieldName, {
                        behavior: "smooth",
                        block: "center",
                    });

                    // Force focus sau 300ms (khi scroll xong)
                    setTimeout(() => {
                        try {
                            const inputEl = form.getFieldInstance(fieldName);
                            if (inputEl?.focus) inputEl.focus();
                            // Với Select, DatePicker... focus() có thể không có, nên ta fallback DOM tìm input
                            else {
                                const domEl = document.querySelector(
                                    `[id$='${fieldName}'] input, [id$='${fieldName}'] .ant-select-selector, [id$='${fieldName}']`
                                ) as HTMLElement | null;
                                domEl?.focus();
                                domEl?.click();
                            }
                        } catch {
                            // ignore
                        }
                    }, 300);
                }
            },
            okButtonProps: {
                variant: "solid",
                color: "primary"
            },
        });

        // (optional – nếu bạn không muốn antd hiển thị text lỗi nữa)
        if (form) {
            form.setFields(
                errorInfo.errorFields.map((err: any) => ({
                    name: err.name,
                    errors: [], // clear message
                }))
            );
        }
    };

    return { showValidationError };
};
