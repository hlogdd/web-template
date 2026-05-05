import { heightMap } from "@/packages/store/layoutSlice";
import { Drawer } from "antd";

type AntdThemeProps = {
  isDarkMode: boolean;
  fontSize: "small" | "medium" | "large";
};

export const AntdConfigTheme = ({ isDarkMode, fontSize }: AntdThemeProps) => {
  return {
    token: {
      fontFamily: 'var(--font-geist-sans)',
      borderRadius: 5,
      colorPrimary: 'var(--primary)',
      colorPrimaryHover: 'var(--primary)',
      colorPrimaryActive: 'var(--primary)',
      colorText: 'var(--foreground)',
      colorTextDisabled: 'var(--foreground)',
      colorTextPlaceholder: 'var(--muted-foreground)',
      colorBgBase: 'var(--background)',
      colorBgContainer: 'var(--card)',
      colorBgContainerDisabled: 'var(--disabled)',
      colorBgElevated: 'var(--popover)',
      colorBorder: 'var(--border)',
      colorBorderSecondary: 'var(--border)',
      colorFillSecondary: 'var(--muted)',
      colorFillTertiary: 'var(--muted)',
      boxShadow: 'none',
      controlOutline: 'var(--ring)',
      controlHeight: heightMap[fontSize] || 36,
      paddingXS: 4,
      padding: 8,
      paddingLG: 16
    },
    components: {
      Button: {
        borderRadius: 5,
        colorPrimary: 'var(--primary)',
        colorPrimaryHover: 'var(--primary)',
        colorPrimaryActive: 'var(--primary)',
        colorTextLightSolid: 'var(--primary-foreground)',
        defaultShadow: 'none',
        primaryShadow: 'none',
        defaultBorderColor: 'none',
      },
      Input: {
        borderRadius: 5,
        colorBorder: 'var(--border)',
        colorBorderHover: 'var(--ring)',
        colorText: 'var(--foreground)',
        colorTextPlaceholder: 'var(--muted-foreground)',
      },
      Select: {
        borderRadius: 5,
        optionActiveBg: 'var(--input)',
        optionSelectedBg: 'var(--input)',
        colorBorder: 'var(--border)',
        colorBorderHover: 'var(--ring)',
        colorText: 'var(--foreground)',
      },
      Card: {
        borderRadius: 5,
        colorBgContainer: 'var(--card)',
        boxShadow: 'none',
      },
      Table: {
        headerBg: "var(--bg-table-thead)",
        headerColor: "var(--primary)",
        rowHoverBg: "var(--bg-table-thead)",
        cellPaddingInline: 8,
        cellPaddingBlock: 8
      },
      Modal: {
        borderRadius: 5,
        colorBgElevated: 'var(--popover)',
      },
      Tooltip: {
        colorBgDefault: 'var(--popover)',
        colorText: 'var(--foreground)',
      },
      Form: {
        itemMarginBottom: 16,
        verticalLabelPadding: '0 0 4px',
        labelFontSize: 14,
        labelHeight: 30,
      },
      Drawer: {

      },
    },
  }
};