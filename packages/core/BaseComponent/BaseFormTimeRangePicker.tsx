import React from "react";
import { Form, TimePicker } from "antd";
import type { FormItemProps } from "antd";
import dayjs from "dayjs";
import { useTranslation } from "react-i18next";

const { RangePicker } = TimePicker;

interface BaseFormTimeRangePickerProps {
  name: string;
  label?: React.ReactNode;
  rules?: FormItemProps["rules"];
  formItemProps?: Omit<FormItemProps, "label" | "name" | "rules">;
  classForm?: string;
}

/**
 * ⏱ BaseFormTimeRangePicker — hiển thị & lưu dạng "HH:mm – HH:mm"
 */
const BaseFormTimeRangePicker: React.FC<BaseFormTimeRangePickerProps> = ({
  name,
  label,
  rules,
  formItemProps,
  classForm,
  ...rest
}) => {
  const { t } = useTranslation();
  
  return (
    <Form.Item
      name={name}
      label={label}
      rules={rules}
      className={classForm}
      {...formItemProps}
      // convert từ TimePicker -> string HH:mm – HH:mm
      getValueFromEvent={(value) =>
        value && Array.isArray(value)
          ? `${value[0].format("HH:mm")} – ${value[1].format("HH:mm")}`
          : ""
      }
      // convert từ string -> dayjs để hiển thị lại
      getValueProps={(value) => {
        if (!value) return { value: [] };
        const [start, end] = value.split("–").map((v: any) => v.trim());
        return {
          value: [
            dayjs(start, "HH:mm"),
            dayjs(end, "HH:mm"),
          ],
        };
      }}
    >
      <RangePicker
        format="HH:mm"
        placeholder={[t("Common.BatDau"), t("Common.KetThuc")]}
        style={{ width: "100%" }}
        {...rest}
      />
    </Form.Item>
  );
};

export default BaseFormTimeRangePicker;
