import React from "react";
import { Form, InputNumber } from "antd";
import type { InputNumberProps } from "antd";
import type { FormItemProps } from "antd";

interface BaseFormInputNumberProps extends InputNumberProps {
  name: string;
  label?: React.ReactNode;
  rules?: FormItemProps["rules"];
  formItemProps?: Omit<FormItemProps, "label" | "name" | "rules">;
  classForm?: string;
}

const BaseFormInputNumber: React.FC<BaseFormInputNumberProps> = ({ name, label, rules, formItemProps, classForm, ...inputNumberProps }) => {
  return (
    <Form.Item name={name} label={label} rules={rules} className={classForm} {...formItemProps}>
      <InputNumber style={{ width: "100%" }} {...inputNumberProps} />
    </Form.Item>
  );
};

export default BaseFormInputNumber;

// Cách sử dụng
{
  /* <BaseFormInputNumber
  name="quantity"
  label="Số lượng"
  min={1}
  max={100}
  rules={[{ required: true, message: "Vui lòng nhập số lượng" }]}
/> */
}
