import React from "react";
import { DatePicker, Form } from "antd";
import type { RangePickerProps } from "antd/es/date-picker";
import type { FormItemProps } from "antd";
import dayjs, { Dayjs } from "dayjs";

const { RangePicker } = DatePicker;

interface BaseFormRangePickerProps extends RangePickerProps {
  name: string;
  label?: React.ReactNode;
  rules?: FormItemProps["rules"];
  formItemProps?: Omit<FormItemProps, "label" | "name" | "rules">;
}

type DateValue = string | Dayjs;

const BaseFormRangePicker: React.FC<BaseFormRangePickerProps> = ({
  name,
  label,
  rules,
  formItemProps,
  ...rangePickerProps
}) => {
  return (
    <Form.Item
      name={name}
      label={label}
      rules={rules}
      // convert value từ form → dayjs cho RangePicker
      getValueProps={(value?: DateValue[]) => ({
        value: value?.length
          ? [
              dayjs.isDayjs(value[0]) ? value[0] : dayjs(value[0]),
              dayjs.isDayjs(value[1]) ? value[1] : dayjs(value[1]),
            ]
          : value,
      })}
      // convert value từ RangePicker → string để lưu form
      getValueFromEvent={(value?: Dayjs[]) =>
        value?.length
          ? [value[0].format("YYYY-MM-DD"), value[1].format("YYYY-MM-DD")]
          : value
      }
      {...formItemProps}
    >
      <RangePicker style={{ width: "100%" }} {...rangePickerProps} />
    </Form.Item>
  );
};

export default BaseFormRangePicker;
