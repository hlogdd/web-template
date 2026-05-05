"use client";

import { Input, Modal } from "antd";
import { useState } from "react";
import type { MockOrderRow } from "../mock/tradingMock";

type OrderCancelModalProps = {
  open: boolean;
  order: MockOrderRow | null;
  onClose: () => void;
  onConfirm: (key: string, reason: string) => void;
};

export default function OrderCancelModal({ open, order, onClose, onConfirm }: OrderCancelModalProps) {
  const [reason, setReason] = useState("");

  const handleClose = () => {
    setReason("");
    onClose();
  };

  const handleOk = () => {
    if (!order) return;
    onConfirm(order.key, reason.trim());
    setReason("");
    onClose();
  };

  return (
    <Modal
      title="Hủy lệnh"
      open={open}
      onCancel={handleClose}
      onOk={handleOk}
      okText="Xác nhận hủy"
      cancelText="Quay lại"
      okButtonProps={{ danger: true }}
      destroyOnHidden
      className="[&_.ant-modal-content]:rounded-xl"
    >
      <p className="text-sm text-muted-foreground">
        Bạn có chắc muốn hủy lệnh{" "}
        <span className="font-mono font-medium text-foreground">{order?.id}</span> trên hợp đồng{" "}
        <span className="font-medium text-foreground">{order?.symbol}</span>? Thao tác này không hoàn tác (demo).
      </p>
      <div className="mt-4">
        <label className="mb-1 block text-xs font-medium text-muted-foreground">Lý do (tuỳ chọn)</label>
        <Input.TextArea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          rows={3}
          placeholder="VD: Điều chỉnh chiến lược…"
        />
      </div>
    </Modal>
  );
}
