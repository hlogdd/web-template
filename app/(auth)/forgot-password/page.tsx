"use client";

import { useState } from "react";
import { Form, Card } from "antd";
import { MailOutlined } from "@ant-design/icons";
import { useTranslation } from "react-i18next";
import { authService } from "@/packages/services/authService";
import Link from "next/link";
import BaseFormInput from "@/packages/core/BaseComponent/BaseFormInput";
import { Button } from "antd";
import { showSuccessToast, showErrorToast } from "@/packages/helpers/toastHelpers";

export default function ForgotPasswordPage() {
  const [form] = Form.useForm();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values: { email: string }) => {
    try {
      setLoading(true);

      await authService.forgotPassword(values.email);
      
      showSuccessToast(t("Auth.KiemTraEmail"));
      form.resetFields();
    } catch (err: any) {
      showErrorToast(err?.message || t("Common.DaXayRaLoi"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-4">
      <Card className="w-full max-w-md shadow-xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary mb-2">{t("Auth.QuenMatKhau")}</h1>
          <p className="text-muted-foreground">
            {t("Auth.NhapEmailDeLayLaiMatKhau")}
          </p>
        </div>

        <Form
          form={form}
          name="forgot-password"
          onFinish={handleSubmit}
          autoComplete="off"
          layout="vertical"
          size="large"
        >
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

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              block
              size="large"
            >
              {t("Auth.GuiEmail")}
            </Button>
          </Form.Item>

          <div className="text-center text-sm text-muted-foreground">
            <Link href="/login" className="text-primary hover:underline">
              {t("Auth.QuayLaiDangNhap")}
            </Link>
          </div>
        </Form>
      </Card>
    </div>
  );
}
