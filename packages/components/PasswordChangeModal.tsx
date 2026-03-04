"use client";

import React, { useState } from "react";
import { Modal, Input, Form, message, Button } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";
import { changePasswordTrader, handleLogoutAPI } from "@/services/auth";
import { toast } from "sonner";
import { RootState } from "@/store";
import { closeModalChangePass, logout } from "@/store/layoutSlice";

interface FormValues {
  oldPassword: string;
  newPassword: string;
  confirmNewPassword: string;
}

const PasswordChangeModal = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm<FormValues>();

  const { isOpen } = useSelector((state: RootState) => state.layout.isModalChangePass);

  const raw = localStorage.getItem("userInfo");
  const userFromStorage = raw ? JSON.parse(raw) : null;

  const userId = userFromStorage?.id;

  const handleClose = () => {
    form.resetFields();
  };

  const handleSubmit = async () => {
    if (!userId) {
      return;
    }

    try {
      const values = await form.validateFields();
      if (values.newPassword !== values.confirmNewPassword) {
        toast.error("Thông báo", {
          description: "Mật khẩu mới không khớp"
        });
        return;
      }
      setLoading(true);
      const resData = await changePasswordTrader(userId, {
        oldPassword: values.oldPassword,
        newPassword: values.newPassword,
      });

      if (resData && (resData.status === 200 || resData.status === 1)) {
        toast.success("Thông báo", {
          description: "Đổi mật khẩu thành công! Vui lòng đăng nhập lại."
        });
        handleClose();
        dispatch(closeModalChangePass());
        dispatch(logout());
        localStorage.clear();
        router.push("/login");
        handleLogoutAPI();
      } else {
        toast.error(resData?.message || "Đổi mật khẩu thất bại. Vui lòng thử lại.");
      }
    } catch (err: any) {
      const errorMessage = err?.response?.data?.message || "Đổi mật khẩu thất bại. Vui lòng thử lại.";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal 
      open={isOpen || userFromStorage?.changePassword} 
      closable={!userFromStorage?.changePassword}
      onCancel={() => {
        if (!userFromStorage?.changePassword) {
          handleClose();
          dispatch(closeModalChangePass());
        }
      }}
      footer={null} 
      centered 
      className="ant-modal-custom" 
      width={480}
    >
      <div className="flex flex-col items-center text-center space-y-3">
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 text-blue-600">
          <Lock size={28} />
        </div>
        <h2 className="text-lg font-semibold text-foreground">Thay đổi mật khẩu</h2>
      </div>

      <div className="mt-6 space-y-4">
        <Form form={form} layout="vertical">
          <Form.Item className="!mb-2" label={<span className="text-sm text-muted-foreground">Mật khẩu hiện tại</span>} name="oldPassword" rules={[{ required: true, message: "Vui lòng nhập mật khẩu hiện tại" }]}>
            <Input.Password size="large" placeholder="Nhập mật khẩu hiện tại" />
          </Form.Item>

          <Form.Item
            className="!mb-2"
            label={<span className="text-sm text-muted-foreground">Mật khẩu mới</span>}
            name="newPassword"
            rules={[
              { required: true, message: "Vui lòng nhập mật khẩu mới" },
              { min: 8, message: "Mật khẩu phải ít nhất 8 ký tự" },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value) {
                    return Promise.resolve();
                  }
                  if (!/[A-Z]/.test(value)) {
                    return Promise.reject(new Error("Mật khẩu phải chứa ít nhất một chữ cái viết hoa!"));
                  }
                  if (!/[!@#$%^&*()\-=_+]/.test(value)) {
                    return Promise.reject(new Error("Mật khẩu phải chứa ít nhất một ký tự đặc biệt (!@#$%^&*()-=_+)"));
                  }
                  return Promise.resolve();
                },
              }),
            ]}
          >
            <Input.Password size="large" placeholder="Nhập mật khẩu mới" />
          </Form.Item>

          <Form.Item
            className="!mb-2"
            label={<span className="text-sm text-muted-foreground">Xác nhận mật khẩu mới</span>}
            name="confirmNewPassword"
            rules={[
              { required: true, message: "Vui lòng xác nhận mật khẩu mới" },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("newPassword") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error("Mật khẩu xác nhận không khớp!"));
                },
              }),
            ]}
          >
            <Input.Password size="large" placeholder="Nhập lại mật khẩu mới" />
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

export default PasswordChangeModal;
