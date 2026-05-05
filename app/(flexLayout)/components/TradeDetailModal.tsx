"use client";

import { Descriptions, Modal, Tag } from "antd";
import type { MockTradeRow } from "../mock/tradingMock";

const fmt = (n: number, d = 0) =>
  n.toLocaleString("vi-VN", { minimumFractionDigits: d, maximumFractionDigits: d });

type TradeDetailModalProps = {
  open: boolean;
  trade: MockTradeRow | null;
  onClose: () => void;
};

export default function TradeDetailModal({ open, trade, onClose }: TradeDetailModalProps) {
  return (
    <Modal
      title="Chi tiết giao dịch"
      open={open && !!trade}
      onCancel={onClose}
      footer={null}
      width={560}
      destroyOnHidden
      className="[&_.ant-modal-content]:rounded-xl"
    >
      {trade ? (
        <Descriptions bordered size="small" column={{ xs: 1, sm: 2 }} className="mt-2">
          <Descriptions.Item label="Mã GD" span={2}>
            <span className="font-mono font-medium">{trade.id}</span>
          </Descriptions.Item>
          <Descriptions.Item label="Hợp đồng">{trade.symbol}</Descriptions.Item>
          <Descriptions.Item label="Tên HĐ" span={2}>
            {trade.contractName}
          </Descriptions.Item>
          <Descriptions.Item label="Chiều">
            <Tag color={trade.side === "Mua" ? "green" : "red"}>{trade.side}</Tag>
          </Descriptions.Item>
          <Descriptions.Item label="Phiên">{trade.session}</Descriptions.Item>
          <Descriptions.Item label="Khối lượng">{fmt(trade.qty, 0)}</Descriptions.Item>
          <Descriptions.Item label="Giá khớp">{fmt(trade.price, 2)}</Descriptions.Item>
          <Descriptions.Item label="Giá trị gộp (VNĐ)">{fmt(trade.valueGross, 0)}</Descriptions.Item>
          <Descriptions.Item label="Thuế / phí (VNĐ)">{fmt(trade.tax + trade.fee, 0)}</Descriptions.Item>
          <Descriptions.Item label="Thực thu / chi (VNĐ)">{fmt(trade.valueNet, 0)}</Descriptions.Item>
          <Descriptions.Item label="Mã lệnh liên quan">
            <span className="font-mono text-sm">{trade.linkedOrderId}</span>
          </Descriptions.Item>
          <Descriptions.Item label="Kênh">{trade.channel}</Descriptions.Item>
          <Descriptions.Item label="Thời gian khớp" span={2}>
            {trade.executedAt}
          </Descriptions.Item>
        </Descriptions>
      ) : null}
    </Modal>
  );
}
