import React from "react";
import { Checkbox, Form } from "antd";
import type { CheckboxProps } from "antd";
import type { FormItemProps } from "antd";

interface BaseFormCheckboxProps extends CheckboxProps {
  name: string;
  label?: React.ReactNode; // Label cho Form.Item
  rules?: FormItemProps["rules"];
  formItemProps?: Omit<FormItemProps, "label" | "name" | "rules" | "valuePropName">;
}

const BaseFormCheckbox: React.FC<BaseFormCheckboxProps> = ({
  name,
  label,
  rules,
  formItemProps,
  children,
  ...checkboxProps
}) => {
  return (
    <Form.Item
      name={name}
      label={label}
      rules={rules}
      valuePropName="checked"
      {...formItemProps}
    >
      <Checkbox {...checkboxProps}>{children}</Checkbox>
    </Form.Item>
  );
};

export default BaseFormCheckbox;

// Cách sử dụng
{/* <BaseFormCheckbox
  name="acceptTerms"
  rules={[{ required: true, message: "Bạn phải chấp nhận điều khoản" }]}
>
  Tôi đồng ý với điều khoản
</BaseFormCheckbox> */}
