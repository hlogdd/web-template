"use client";

import { useState } from "react";
import { Form, Card } from "antd";
import { UserOutlined, LockOutlined, MailOutlined, PhoneOutlined } from "@ant-design/icons";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { authService } from "@/packages/services/authService";
import Link from "next/link";
import BaseFormInput from "@/packages/core/BaseComponent/BaseFormInput";
import BaseFormPassword from "@/packages/core/BaseComponent/BaseFormPassword";
import { Button } from "antd";
import { showSuccessToast, showErrorToast } from "@/packages/helpers/toastHelpers";

export default function RegisterPage() {
  const [form] = Form.useForm();
  const router = useRouter();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values: any) => {
    try {
      setLoading(true);

      const response = await authService.register(values);

      showSuccessToast(t("Auth.DangKyThanhCong"));
      setTimeout(() => {
        router.push("/login");
      }, 1500);
    } catch (err: any) {
      showErrorToast(err?.message || t("Auth.LoiDangKy"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-4">
      <Card className="w-full max-w-md shadow-xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary mb-2">⚡ WebTemplate</h1>
          <p className="text-muted-foreground">{t("Auth.DangKyTaiKhoanMoi")}</p>
        </div>

        <Form
          form={form}
          name="register"
          onFinish={handleSubmit}
          autoComplete="off"
          layout="vertical"
          size="large"
        >
          <BaseFormInput
            name="username"
            label={t("Auth.TenDangNhap")}
            rules={[
              { required: true, message: t("Validate.YeuCauNhapTenDangNhap") },
              { min: 3, message: t("Validate.TenDangNhapToiThieu", { min: 3 }) },
              { pattern: /^[a-zA-Z0-9_]+$/, message: t("Validate.ChiDuocDungChuSoGachDuoi") },
            ]}
            prefix={<UserOutlined />}
            placeholder={t("Auth.TenDangNhap")}
          />

          <BaseFormInput
            name="email"
            label={t("Auth.Email")}
            rules={[
              { required: true, message: t("Validate.YeuCauNhapEmail") },
              { type: "email", message: t("Validate.EmailKhongHopLe") },
            ]}
            prefix={<MailOutlined />}
            placeholder={t("Auth.Email")}
          />

          <BaseFormInput
            name="phone"
            label={t("Auth.SoDienThoai")}
            rules={[
              { pattern: /^[0-9]{10,11}$/, message: t("Validate.SoDienThoaiKhongHopLe") },
            ]}
            prefix={<PhoneOutlined />}
            placeholder={`${t("Auth.SoDienThoai")} (${t("Common.Chon")})`}
          />

          <BaseFormPassword
            name="password"
            label={t("Auth.MatKhau")}
            rules={[
              { required: true, message: t("Validate.YeuCauNhapMatKhau") },
              { min: 6, message: t("Validate.MatKhauToiThieu", { min: 6 }) },
            ]}
            prefix={<LockOutlined />}
            placeholder={t("Auth.MatKhau")}
          />

          <BaseFormPassword
            name="confirmPassword"
            label={t("Auth.XacNhanMatKhau")}
            dependencies={["password"]}
            rules={[
              { required: true, message: t("Validate.YeuCauXacNhanMatKhau") },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("password") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error(t("Validate.MatKhauKhongKhop")));
                },
              }),
            ]}
            prefix={<LockOutlined />}
            placeholder={t("Auth.XacNhanMatKhau")}
          />

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              block
              size="large"
            >
              {loading ? t("Auth.DangDangKy") : t("Auth.DangKy")}
            </Button>
          </Form.Item>

          <div className="text-center text-sm text-muted-foreground">
            {t("Auth.DaCoTaiKhoan")}{" "}
            <Link href="/login" className="text-primary hover:underline">
              {t("Auth.DangNhapNgay")}
            </Link>
          </div>
        </Form>
      </Card>
    </div>
  );
}
