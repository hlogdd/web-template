"use client";

import React, { useState } from "react";
import { Modal, Input, Form, Button } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { Key } from "lucide-react";
import { changePinAdmin } from "@/services/auth";
import { toast } from "sonner";
import { RootState } from "@/store";
import { closeModalChangePin } from "@/store/layoutSlice";

interface FormValues {
  password: string;
  newPIN: string;
  confirmNewPIN: string;
}

const PinChangeModal = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm<FormValues>();

  const { isOpen } = useSelector((state: RootState) => state.layout.isModalChangePin);

  const raw = localStorage.getItem("userInfo");
  const userFromStorage = raw ? JSON.parse(raw) : null;

  const userId = userFromStorage?.id;

  const handleClose = () => {
    form.resetFields();
  };

  const handleSubmit = async () => {
    if (!userId) {
      toast.error("Không tìm thấy thông tin người dùng");
      return;
    }

    try {
      const values = await form.validateFields();
      
      if (values.newPIN.length !== 6 || !/^\d{6}$/.test(values.newPIN)) {
        toast.error("Mã PIN phải là 6 chữ số");
        return;
      }

      if (values.newPIN !== values.confirmNewPIN) {
        toast.error("Mã PIN mới không khớp");
        return;
      }

      setLoading(true);
      const resData = await changePinAdmin(userId, {
        password: values.password,
        newPIN: values.newPIN,
      });

      if (resData && (resData.status === 200 || resData.status === 1)) {
        toast.success("Đổi mã PIN thành công!");
        handleClose();
        dispatch(closeModalChangePin());
      } else {
        toast.error(resData?.message || "Đổi mã PIN thất bại. Vui lòng thử lại.");
      }
    } catch (err: any) {
      const errorMessage = err?.response?.data?.message || "Đổi mã PIN thất bại. Vui lòng thử lại.";
      // toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal 
      open={isOpen} 
      closable={true}
      onCancel={() => {
        handleClose();
        dispatch(closeModalChangePin());
      }}
      footer={null} 
      centered 
      className="ant-modal-custom" 
      width={480}
    >
      <div className="flex flex-col items-center text-center space-y-3">
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 text-blue-600">
          <Key size={28} />
        </div>
        <h2 className="text-lg font-semibold text-foreground">Thay đổi mã PIN</h2>
      </div>

      <div className="mt-6 space-y-4">
        <Form form={form} layout="vertical">
          <Form.Item 
            className="!mb-2" 
            label={<span className="text-sm text-muted-foreground">Mật khẩu hiện tại</span>} 
            name="password" 
            rules={[{ required: true, message: "Vui lòng nhập mật khẩu hiện tại" }]}
          >
            <Input.Password size="large" placeholder="Nhập mật khẩu hiện tại" />
          </Form.Item>

          <Form.Item
            className="!mb-2"
            label={<span className="text-sm text-muted-foreground">Mã PIN mới</span>}
            name="newPIN"
            rules={[
              { required: true, message: "Vui lòng nhập mã PIN mới" },
              { len: 6, message: "Mã PIN phải có đúng 6 chữ số" },
              { pattern: /^\d{6}$/, message: "Mã PIN chỉ được chứa số" },
            ]}
          >
            <Input 
              size="large" 
              placeholder="Nhập mã PIN mới (6 chữ số)" 
              maxLength={6}
              inputMode="numeric"
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, '');
                form.setFieldsValue({ newPIN: value });
              }}
            />
          </Form.Item>

          <Form.Item
            className="!mb-2"
            label={<span className="text-sm text-muted-foreground">Xác nhận mã PIN mới</span>}
            name="confirmNewPIN"
            rules={[
              { required: true, message: "Vui lòng xác nhận mã PIN mới" },
              { len: 6, message: "Mã PIN phải có đúng 6 chữ số" },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("newPIN") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error("Mã PIN xác nhận không khớp!"));
                },
              }),
            ]}
          >
            <Input 
              size="large" 
              placeholder="Nhập lại mã PIN mới" 
              maxLength={6}
              inputMode="numeric"
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, '');
                form.setFieldsValue({ confirmNewPIN: value });
              }}
            />
          </Form.Item>
        </Form>
      </div>

      <div className="flex justify-end mt-3 border-t pt-2 gap-3">
        <Button
          type="primary"
          onClick={handleSubmit}
          loading={loading}
          disabled={loading || !userId}
        >
          Xác nhận
        </Button>
      </div>
    </Modal>
  );
};

export default PinChangeModal;

