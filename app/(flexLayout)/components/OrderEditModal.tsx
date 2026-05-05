"use client";

import { Form, InputNumber, Modal, Select } from "antd";
import { useEffect } from "react";
import type { MockOrderRow } from "../mock/tradingMock";

type EditFormValues = {
  type: string;
  qty: number;
  price?: number;
};

type OrderEditModalProps = {
  open: boolean;
  order: MockOrderRow | null;
  onClose: () => void;
  onSave: (key: string, patch: Pick<MockOrderRow, "type" | "qty" | "price">) => void;
};

export default function OrderEditModal({ open, order, onClose, onSave }: OrderEditModalProps) {
  const [form] = Form.useForm<EditFormValues>();

  useEffect(() => {
    if (open && order) {
      form.setFieldsValue({
        type: order.type,
        qty: order.qty,
        price: order.price ?? undefined,
      });
    }
  }, [open, order, form]);

  const handleOk = async () => {
    const v = await form.validateFields();
    if (!order) return;
    onSave(order.key, {
      type: v.type,
      qty: v.qty,
      price: v.type === "LO" ? (v.price ?? null) : null,
    });
    onClose();
  };

  return (
    <Modal
      title="Sửa lệnh"
      open={open}
      onCancel={onClose}
      onOk={handleOk}
      okText="Lưu thay đổi"
      cancelText="Đóng"
      destroyOnHidden
      className="[&_.ant-modal-content]:rounded-xl"
    >
      <p className="mb-4 rounded-lg bg-muted/50 px-3 py-2 text-sm text-muted-foreground">
        Mã lệnh: <span className="font-mono text-foreground">{order?.id}</span>
        <span className="mx-2 text-border">·</span>
        HĐ <span className="font-medium text-foreground">{order?.symbol}</span>
      </p>
      <Form<EditFormValues> form={form} layout="vertical" className="mt-1">
        <Form.Item name="type" label="Loại lệnh" rules={[{ required: true, message: "Chọn loại" }]}>
          <Select
            options={[
              { value: "LO", label: "LO" },
              { value: "ATO", label: "ATO" },
              { value: "ATC", label: "ATC" },
            ]}
          />
        </Form.Item>
        <Form.Item name="qty" label="Khối lượng" rules={[{ required: true, message: "Nhập KL" }]}>
          <InputNumber min={1} className="!w-full" />
        </Form.Item>
        <Form.Item noStyle shouldUpdate={(p, c) => p.type !== c.type}>
          {({ getFieldValue }) =>
            getFieldValue("type") === "LO" ? (
              <Form.Item name="price" label="Giá đặt" rules={[{ required: true, message: "Nhập giá" }]}>
                <InputNumber min={0} className="!w-full" />
              </Form.Item>
            ) : null
          }
        </Form.Item>
      </Form>
    </Modal>
  );
}
