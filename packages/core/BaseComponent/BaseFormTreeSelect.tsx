import React from "react";
import { Form, TreeSelect, TreeSelectProps, FormItemProps } from "antd";

interface BaseFormTreeSelectProps extends TreeSelectProps {
  name: string;
  label?: React.ReactNode;
  rules?: FormItemProps["rules"];
  formItemProps?: Omit<FormItemProps, "label" | "name" | "rules">;
  classForm?: string;
}

const BaseFormTreeSelect: React.FC<BaseFormTreeSelectProps> = ({ 
  name, 
  label, 
  rules, 
  formItemProps, 
  classForm, 
  ...treeSelectProps 
}) => {
  return (
    <Form.Item 
      name={name} 
      label={label} 
      rules={rules} 
      className={classForm} 
      {...formItemProps}
    >
      <TreeSelect 
        style={{ width: "100%" }}
        getPopupContainer={(triggerNode) => triggerNode.parentElement}
        {...treeSelectProps} 
      />
    </Form.Item>
  );
};

export default BaseFormTreeSelect;

// Cách sử dụng
{/* <BaseFormTreeSelect
  name="category"
  label="Danh mục"
  placeholder="Chọn danh mục"
  treeData={[
    {
      title: "Danh mục 1",
      value: "category1",
      children: [
        {
          title: "Danh mục con 1.1",
          value: "category1.1",
        },
        {
          title: "Danh mục con 1.2",
          value: "category1.2",
        },
      ],
    },
    {
      title: "Danh mục 2",
      value: "category2",
    },
  ]}
  rules={[{ required: true, message: "Vui lòng chọn danh mục" }]}
  onChange={(value) => console.log("Selected:", value)}
  treeDefaultExpandAll
/> */}
