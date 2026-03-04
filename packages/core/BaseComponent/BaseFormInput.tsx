import React from "react";
import { Form, Input, FormItemProps, InputProps } from "antd";

// Gộp props của Form.Item và Input lại
interface BaseFormInputProps extends InputProps {
  name?: string;
  label?: React.ReactNode;
  rules?: FormItemProps["rules"];
  formItemProps?: Omit<FormItemProps, "label" | "name" | "rules">;
  classForm?: string;
}

const BaseFormInput: React.FC<BaseFormInputProps> = ({ name, label, rules, formItemProps, classForm, ...inputProps }) => {
  return (
    <Form.Item
      name={name}
      rules={rules}
      {...formItemProps} // nếu cần thêm props khác như `colon`, `tooltip`, etc.
      {...(label !== undefined ? { label } : {})}
      className={classForm}
    >
      <Input {...inputProps} />
    </Form.Item>
  );
};

export default BaseFormInput;
