import React from "react";
import { Form, Input } from "antd";
import type { TextAreaProps } from "antd/es/input";
import type { FormItemProps } from "antd";

const { TextArea } = Input;

interface BaseFormTextAreaProps extends TextAreaProps {
  name: string;
  label?: React.ReactNode;
  rules?: FormItemProps["rules"];
  formItemProps?: Omit<FormItemProps, "label" | "name" | "rules">; // loại bỏ các props này của form.item
}

const BaseFormTextArea: React.FC<BaseFormTextAreaProps> = ({ name, label, rules, formItemProps, ...textAreaProps }) => {
  return (
    <Form.Item name={name} label={label} rules={rules} {...formItemProps}>
      <TextArea {...textAreaProps} />
    </Form.Item>
  );
};

export default BaseFormTextArea;

// Cách sử dụng
{
  /* <BaseFormTextArea
  name="note"
  label="Ghi chú"
  placeholder="Nhập ghi chú..."
  rows={4}
/> */
}
