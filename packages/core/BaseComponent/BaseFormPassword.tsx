import React from "react";
import { Form, Input } from "antd";
import type { PasswordProps } from "antd/es/input";
import type { FormItemProps } from "antd";

interface BaseFormPasswordProps extends PasswordProps {
  name: string;
  label?: React.ReactNode;
  rules?: FormItemProps["rules"];
  formItemProps?: Omit<FormItemProps, "label" | "name" | "rules" | "dependencies">;
  dependencies?: FormItemProps["dependencies"]; // thêm dòng này
  classForm?: string;
}

const BaseFormPassword: React.FC<BaseFormPasswordProps> = ({ name, label, rules, formItemProps, classForm, ...passwordProps }) => {
  return (
    <Form.Item name={name} label={label} rules={rules} className={classForm} {...formItemProps}>
      <Input.Password {...passwordProps} />
    </Form.Item>
  );
};

export default BaseFormPassword;

// cách sử dụng
{
  /* <BaseFormPassword
  name="password"
  label="Mật khẩu"
  placeholder="Nhập mật khẩu"
  rules={[
    { required: true, message: "Vui lòng nhập mật khẩu" },
    {
      pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\._\-!@#$%^&*()])[a-zA-Z\d\._\-!@#$%^&*()]{8,}$/,
      message: "Mật khẩu phải có ít nhất 8 ký tự, bao gồm chữ hoa, chữ thường, số và ký tự đặc biệt"
    }
  ]}
/> */
}
