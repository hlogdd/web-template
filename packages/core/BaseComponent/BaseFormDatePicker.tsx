import React from "react";
import { DatePicker, Form } from "antd";
import type { DatePickerProps, FormItemProps } from "antd";
import dayjs from "dayjs";
import { useTranslation } from "react-i18next";

interface BaseFormDatePickerProps extends DatePickerProps {
  name: string;
  label?: React.ReactNode;
  rules?: FormItemProps["rules"];
  formItemProps?: Omit<FormItemProps, "label" | "name" | "rules">;
  classForm?: string;
}

/**
 * 📅 BaseFormDatePicker — nhận/ghi value dạng number (timestamp)
 *   Hiển thị định dạng dd/MM/yyyy
 */
const BaseFormDatePicker: React.FC<BaseFormDatePickerProps> = ({
  name,
  label,
  rules,
  formItemProps,
  classForm,
  ...datePickerProps
}) => {
  const { t } = useTranslation();
  return (
    <Form.Item
      name={name}
      label={label}
      rules={rules}
      className={classForm}
      {...formItemProps}
      // Convert từ DatePicker event -> number (timestamp)
      getValueFromEvent={(value) => (value ? value.valueOf() : null)}
      // Convert từ number -> dayjs để hiển thị lại
      getValueProps={(value) => ({
        value: value ? dayjs(value) : null,
      })}
    >
      <DatePicker
        style={{ width: "100%" }}
        format="DD/MM/YYYY"
        placeholder={t("Common.ChonNgay")}
        {...datePickerProps}
      />
    </Form.Item>
  );
};

export default BaseFormDatePicker;
