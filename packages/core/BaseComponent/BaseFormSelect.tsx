import React, { ReactNode, useEffect, useState } from "react";
import { Form, Select } from "antd";
import type { FormItemProps } from "antd";
import type { SelectProps } from "antd";
import { ChevronDown } from "lucide-react";

interface OptionType {
  label?: string | ReactNode;
  value: string | number;
  code?: string;
  name?: string;
}

interface BaseFormSelectProps extends SelectProps {
  name: string | string[];
  label?: React.ReactNode;
  rules?: FormItemProps["rules"];
  formItemProps?: Omit<FormItemProps, "label" | "name" | "rules">;
  classForm?: string;
  options?: OptionType[];
  placeholder?: string;
  allowClear?: boolean;
  showSearch?: boolean;
  filterOption?: (input: string, option: any) => boolean;
  mode?: "multiple" | "tags";
  typeDisplay?: "normal" | "special";
  enableSelectAll?: boolean;
}

const iconArrow = <ChevronDown size={16} />;

const BaseFormSelect: React.FC<BaseFormSelectProps> = ({
  name,
  label,
  rules,
  formItemProps,
  classForm,
  options = [],
  placeholder,
  allowClear = true,
  showSearch = true,
  filterOption,
  mode,
  typeDisplay = "normal",
  enableSelectAll = false,
  ...otherProps
}) => {
  const allValues = options.map((opt) => opt.value);
  const [value, setValue] = useState<any[]>([]);

  const renderLabel = (opt: OptionType) =>
    typeDisplay === "special" ? (
      <div className="flex items-center gap-1">
        <span className="text-primary font-medium">{opt.code ?? opt.value}</span>
        <span>-</span>
        <span className="text-muted-foreground font-semibold">{opt.name ?? opt.label}</span>
      </div>
    ) : (
      opt.name ?? opt.label
    );

  const handleChange = (val: any[]) => {
    if (!enableSelectAll || mode !== "multiple") {
      setValue(val);
      otherProps?.onChange?.(val);
      return;
    }

    // Khi chọn “Select All”
    if (val.includes("all")) {
      // Nếu chưa chọn hết → chọn tất cả + "all"
      if (val.length - 1 < allValues.length) {
        const newVal = [...allValues, "all"];
        setValue(newVal);
        otherProps?.onChange?.(newVal);
      } else {
        // Nếu đã chọn hết → bỏ chọn tất cả
        setValue([]);
        otherProps?.onChange?.([]);
      }
      return;
    }

    // Nếu chọn thủ công từng option
    const filtered = val.filter((v) => v !== "all");
    if (filtered.length === allValues.length) {
      const newVal = [...allValues, "all"];
      setValue(newVal);
      otherProps?.onChange?.(newVal);
    } else {
      setValue(filtered);
      otherProps?.onChange?.(filtered);
    }
  };

  // Sync value từ Form ra (khi form set initialValue, resetFields,...)
  const form = Form.useFormInstance?.();
  useEffect(() => {
    if (form) {
      const formValue = form.getFieldValue(name);
      if (formValue && formValue !== value) setValue(formValue);
    }
  }, [form?.getFieldValue(name)]);

  // Hiển thị duy nhất "Select All" nếu tất cả được chọn
  const displayRender = (selectedValues: any[]) => {
    if (enableSelectAll && selectedValues.includes("all")) {
      return "--- Select All ---";
    }
    return undefined;
  };

  return (
    <Form.Item name={name} label={label} rules={rules} className={classForm} {...formItemProps}>
      <Select
        mode={mode}
        placeholder={placeholder}
        allowClear={allowClear}
        showSearch={showSearch}
        suffixIcon={iconArrow}
        optionLabelProp="label"
        value={value}
        getPopupContainer={(triggerNode: any) => triggerNode.parentElement}
        filterOption={
          filterOption ??
          ((input, option) =>
            (option?.label ?? "").toString().toLowerCase().includes(input.toLowerCase()))
        }
        onChange={handleChange}
        maxTagPlaceholder={displayRender}
        {...otherProps}
      >
        {enableSelectAll && mode === "multiple" && (
          <Select.Option key="all" value="all">
            --- Select All ---
          </Select.Option>
        )}
        {options.map((opt) => {
          const labelDisplay = renderLabel(opt);
          return (
            <Select.Option key={opt.value} value={opt.value} label={labelDisplay}>
              {labelDisplay}
            </Select.Option>
          );
        })}
      </Select>
    </Form.Item>
  );
};

export default BaseFormSelect;
