import React from "react";
import { Checkbox, Form } from "antd";
import type { CheckboxGroupProps } from "antd/es/checkbox";
import type { FormItemProps } from "antd";

interface BaseFormCheckboxGroupProps extends CheckboxGroupProps {
  name: string;
  label?: React.ReactNode;
  rules?: FormItemProps["rules"];
  formItemProps?: Omit<FormItemProps, "label" | "name" | "rules">;
}

const BaseFormCheckboxGroup: React.FC<BaseFormCheckboxGroupProps> = ({
  name,
  label,
  rules,
  formItemProps,
  ...checkboxGroupProps
}) => {
  return (
    <Form.Item name={name} label={label} rules={rules} {...formItemProps}>
      <Checkbox.Group {...checkboxGroupProps} />
    </Form.Item>
  );
};

export default BaseFormCheckboxGroup;

// Cách sử dụng
{/* <BaseFormCheckboxGroup
  name="hobbies"
  label="Sở thích"
  options={[
    { label: "Đọc sách", value: "reading" },
    { label: "Nghe nhạc", value: "music" },
    { label: "Chơi game", value: "gaming" },
  ]}
  rules={[{ required: true, message: "Vui lòng chọn ít nhất một sở thích" }]}
/> */}
