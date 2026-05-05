"use client";

import { Button, Form, InputNumber, message, Modal, Radio, Select, Space, Typography } from "antd";
import { cn } from "@/packages/lib/utils";
import TradingPanelShell from "./TradingPanelShell";
import { mockSymbols } from "../mock/tradingMock";

type OrderFormValues = {
  symbol: string;
  side: "Mua" | "Bán";
  type: string;
  qty: number;
  price?: number;
};

const labelCls = "text-xs font-medium uppercase tracking-wide text-muted-foreground";

export default function PlaceOrderPanel() {
  const [form] = Form.useForm<OrderFormValues>();
  const side = Form.useWatch("side", form);

  const onSubmit = () => {
    form.validateFields().then((values) => {
      const label = mockSymbols.find((s) => s.value === values.symbol)?.label ?? values.symbol;
      const priceLine =
        values.type === "LO" && values.price != null ? (
          <div>
            <span className="text-muted-foreground">Giá đặt: </span>
            <span className="font-semibold tabular-nums text-foreground">{values.price.toLocaleString("vi-VN", { maximumFractionDigits: 2 })}</span>
          </div>
        ) : (
          <div className="text-muted-foreground">Giá: theo loại lệnh {values.type}</div>
        );

      Modal.confirm({
        title: "Xác nhận đặt lệnh",
        width: 440,
        okText: "Xác nhận gửi",
        cancelText: "Quay lại",
        className: "[&_.ant-modal-content]:rounded-xl",
        content: (
          <div className="space-y-3 border-t border-border/60 pt-4 text-sm">
            <div className="rounded-lg bg-muted/40 px-3 py-2">
              <span className="text-muted-foreground">Hợp đồng: </span>
              <span className="font-medium text-foreground">{label}</span>
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="text-muted-foreground">Chiều:</span>
              <span className={cn("font-semibold", values.side === "Mua" ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400")}>{values.side}</span>
              <span className="text-border">|</span>
              <span className="text-muted-foreground">Loại:</span>
              <span className="font-medium text-foreground">{values.type}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Khối lượng: </span>
              <span className="font-semibold tabular-nums text-foreground">{values.qty}</span>
            </div>
            {priceLine}
            <Typography.Paragraph type="secondary" className="mb-0! text-xs leading-relaxed">
              Kiểm tra kỹ trước khi gửi. Luồng demo — không kết nối sàn thật.
            </Typography.Paragraph>
          </div>
        ),
        onOk: () => {
          message.success("Lệnh đã gửi (demo).");
          form.resetFields();
        },
      });
    });
  };

  return (
    <TradingPanelShell title="Đặt lệnh" subtitle="Nhập thông tin phiếu lệnh, xác nhận trước khi gửi">
      <div className={cn("bg-linear-to-b from-background to-muted/20 p-2", "shadow-sm")}>
        <Form<OrderFormValues> form={form} layout="vertical" requiredMark={false} initialValues={{ side: "Mua", type: "LO", symbol: mockSymbols[0]?.value ?? "" }} className="[&_.ant-form-item]:mb-4">
          <Form.Item name="symbol" label={<span className={labelCls}>Hợp đồng</span>} rules={[{ required: true, message: "Chọn hợp đồng" }]}>
            <Select size="large" options={mockSymbols} showSearch optionFilterProp="label" placeholder="Chọn mã" />
          </Form.Item>

          <Form.Item name="side" label={<span className={labelCls}>Chiều</span>}>
            <Radio.Group
              buttonStyle="solid"
              className={cn(
                "flex w-full gap-0 overflow-hidden rounded-lg border border-border p-0.5",
                "[&_.ant-radio-button-wrapper]:m-0 [&_.ant-radio-button-wrapper]:flex-1 [&_.ant-radio-button-wrapper]:border-0",
                "[&_.ant-radio-button-wrapper]:text-center [&_.ant-radio-button-wrapper]:shadow-none",
                "[&_.ant-radio-button-wrapper:first-child]:rounded-md [&_.ant-radio-button-wrapper:last-child]:rounded-md",
              )}
            >
              <Radio.Button value="Mua" className="h-10! leading-9.5!">
                Mua
              </Radio.Button>
              <Radio.Button value="Bán" className="h-10! leading-9.5!">
                Bán
              </Radio.Button>
            </Radio.Group>
          </Form.Item>

          <Form.Item name="type" label={<span className={labelCls}>Loại lệnh</span>}>
            <Select
              size="large"
              options={[
                { value: "LO", label: "LO — Giới hạn" },
                { value: "ATO", label: "ATO" },
                { value: "ATC", label: "ATC" },
              ]}
            />
          </Form.Item>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Form.Item name="qty" label={<span className={labelCls}>Khối lượng</span>} rules={[{ required: true, message: "Nhập KL" }]}>
              <InputNumber min={1} size="large" className="w-full!" placeholder="Số lượng" />
            </Form.Item>
            <Form.Item noStyle shouldUpdate={(p, c) => p.type !== c.type}>
              {({ getFieldValue }) =>
                getFieldValue("type") === "LO" ? (
                  <Form.Item name="price" label={<span className={labelCls}>Giá đặt</span>} rules={[{ required: true, message: "Nhập giá" }]}>
                    <InputNumber min={0} size="large" className="w-full!" placeholder="Giá" />
                  </Form.Item>
                ) : (
                  <div className="hidden min-h-14 sm:block" aria-hidden />
                )
              }
            </Form.Item>
          </div>

          <Form.Item className="mb-0! mt-2!">
            <Space wrap className="w-full" size="middle">
              <Button type="primary" size="large" className="min-w-30 font-semibold shadow-sm" onClick={onSubmit}>
                Gửi lệnh
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </div>
    </TradingPanelShell>
  );
}
