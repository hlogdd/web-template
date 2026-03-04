import React from "react";
import { Form, Radio } from "antd";
import type { RadioGroupProps } from "antd/es/radio";
import type { FormItemProps } from "antd";

interface BaseFormRadioGroupProps extends RadioGroupProps {
  name: string;
  label?: React.ReactNode;
  rules?: FormItemProps["rules"];
  formItemProps?: Omit<FormItemProps, "label" | "name" | "rules">;
}

const BaseFormRadioGroup: React.FC<BaseFormRadioGroupProps> = ({
  name,
  label,
  rules,
  formItemProps,
  ...radioGroupProps
}) => {
  return (
    <Form.Item name={name} label={label} rules={rules} {...formItemProps}>
      <Radio.Group {...radioGroupProps} />
    </Form.Item>
  );
};

export default BaseFormRadioGroup;

// Cách sử dụng
{/* <BaseFormRadioGroup
  name="gender"
  label="Giới tính"
  options={[
    { label: "Nam", value: "male" },
    { label: "Nữ", value: "female" },
  ]}
  rules={[{ required: true, message: "Vui lòng chọn giới tính" }]}
/> */}
