import React, { useMemo } from "react";
import { Select } from "antd";
import type { SelectProps } from "antd";
import { t } from "i18next";

interface SelectWithSelectAllOptionProps extends SelectProps<any> {
  children: React.ReactElement<typeof Select.Option>[];
}

// ĐỊNH NGHĨA GIÁ TRỊ TƯỢNG TRƯNG CHO TẤT CẢ
const ALL_VALUE_PLACEHOLDER = "__ALL_SENTINEL__";

const BaseFormSelectAllOption: React.FC<SelectWithSelectAllOptionProps> = (props) => {
  const { children, value: externalValue, onChange, showSearch, maxTagCount: _maxTagCount, ...restProps } = props;

  // 1. LẤY TẤT CẢ CÁC GIÁ TRỊ OPTION
  const allOptionValues = useMemo(() => {
    return React.Children.map(children, (child) => {
      if (!React.isValidElement(child)) return undefined;
      const option = child as unknown as React.ReactElement<{ value: string | number }>;
      return option.props.value;
    })?.filter(Boolean) as (string | number)[];
  }, [children]);

  // 2. TẠO INTERNAL VALUE (Dùng cho UI: Select.Option)
  // const internalValue = useMemo(() => {
  //   // Nếu API Value gửi vào là giá trị tượng trưng (hoặc là mảng rỗng như bạn muốn gửi đi)
  //   if (externalValue === ALL_VALUE_PLACEHOLDER) {
  //     // Trả về tất cả các option để UI đánh dấu 'check'
  //     return allOptionValues;
  //   }
  //   // Trường hợp mặc định: giá trị gửi vào là mảng các option đã chọn
  //   return Array.isArray(externalValue) ? externalValue : [];
  // }, [externalValue, allOptionValues]);

  const internalValue = useMemo(() => {
  return Array.isArray(externalValue) ? externalValue : [];
}, [externalValue]);

  // 3. XÁC ĐỊNH TRẠNG THÁI "CHỌN TẤT CẢ" (DÙNG CHO UI CHECKBOX)
  const isCheckAll = useMemo(() => {
    if (internalValue.length === 0 || allOptionValues.length === 0) return false;
    // Kiểm tra UI Value có bằng tất cả các Options không
    return internalValue.length === allOptionValues.length;
  }, [internalValue, allOptionValues]);

  // 4. HANDLER KHI NGƯỜI DÙNG BẤM CHỌN TẤT CẢ
  const toggleSelectAll = () => {
    if (!onChange) return;

    if (isCheckAll) {
      onChange?.([], undefined as any);
    } else {
      // onChange?.(ALL_VALUE_PLACEHOLDER, undefined as any);
      onChange?.(allOptionValues, undefined as any);
    }
  };

  // 5. HANDLER KHI NGƯỜI DÙNG CHỌN TỪNG OPTION (Cần xử lý giá trị tượng trưng)
  // const handleOptionChange = (newInternalValues: (string | number)[], option: any) => {
  //   if (!onChange) return;

  //   if (newInternalValues.length === 0) {
  //     // Nếu không chọn gì, gửi mảng rỗng
  //     onChange?.([], option);
  //     return;
  //   }

  //   // Kiểm tra xem việc chọn mới có làm cho tất cả được chọn không
  //   if (newInternalValues.length === allOptionValues.length) {
  //     // Nếu tất cả được chọn, gửi giá trị tượng trưng đi
  //     // onChange?.(ALL_VALUE_PLACEHOLDER, option);
  //     onChange?.(allOptionValues, option);
  //   } else {
  //     // Nếu chọn từng phần, gửi mảng các giá trị được chọn đi
  //     onChange?.(newInternalValues, option);
  //   }
  // };

  const handleOptionChange = (newInternalValues: (string | number)[], option: any) => {
  if (!onChange) return;

  // AntD đã đảm bảo newInternalValues là đúng
  onChange(newInternalValues, option);
};


  // === placeholder khi tag bị collapse
  const maxTagPlaceholder = () => (
    <a
      className="flex items-center gap-2 cursor-pointer !text-foreground"
      onClick={(e) => {
        e.preventDefault();
        // Nếu đang là ALL, bấm vào placeholder thì bỏ ALL (gửi [] đi)
        if (isCheckAll) {
          onChange?.([], undefined as any);
        } else {
          // Logic mặc định khi chưa là ALL
          return undefined;
        }
      }}
    >
      <span>
        {t("OrderForm.TatCa")}
      </span>
    </a>
  );

  // 6. RENDER
  return (
    <Select
      {...restProps}
      mode="multiple"
      // DÙNG INTERNAL VALUE CHO UI
      value={internalValue}
      // DÙNG HANDLER MỚI ĐỂ CHUYỂN ĐỔI GIÁ TRỊ GỬI ĐI
      onChange={handleOptionChange}
      maxTagCount={isCheckAll ? 0 : typeof _maxTagCount !== "undefined" ? _maxTagCount : 2}
      maxTagPlaceholder={isCheckAll ? maxTagPlaceholder : undefined}
      allowClear
      showSearch={showSearch}
    >
      <Select.Option key="__select_all__" value="__select_all__" disabled>
        <a
          className="flex justify-between items-center text-foreground!"
          onClick={(e) => {
            e.preventDefault();
            // DÙNG TOGGLE HANDLER MỚI
            toggleSelectAll();
          }}
        >
          <span>{t("OrderForm.TatCa")}</span>
          {isCheckAll && (
            <span role="img" aria-label="check" className="anticon anticon-check">
              {/* SVG Check Icon */}
              <svg viewBox="64 64 896 896" width="1em" height="1em" fill="currentColor" aria-hidden="true">
                <path d="M912 190h-69.9c-9.8 0-19.1 4.5-25.1 12.2L404.7 724.5 207 474a32 32 0 00-25.1-12.2H112c-6.7 0-10.4 7.7-6.3 12.9l273.9 347c12.8 16.2 37.4 16.2 50.3 0l488.4-618.9c4.1-5.1.4-12.8-6.3-12.8z" />
              </svg>
            </span>
          )}
        </a>
      </Select.Option>

      {/* giữ nguyên children */}
      {children}
    </Select>
  );
};

export default BaseFormSelectAllOption;
