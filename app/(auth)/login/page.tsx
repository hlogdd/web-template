"use client";

import { useState, useEffect } from "react";
import { Form, Card, Checkbox } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import { useAuth } from "@/packages/hooks/useAuth";
import { useRouter, useSearchParams } from "next/navigation";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import BaseFormInput from "@/packages/core/BaseComponent/BaseFormInput";
import BaseFormPassword from "@/packages/core/BaseComponent/BaseFormPassword";
import { Button } from "antd";
import { showErrorToast } from "@/packages/helpers/toastHelpers";

export default function LoginPage() {
  const [form] = Form.useForm();
  const { t } = useTranslation();
  const { login, isAuthenticated, loading, clearAuthError } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [rememberMe, setRememberMe] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      const from = searchParams.get("from") || "/iboard";
      router.push(from);
    }
  }, [isAuthenticated, router, searchParams]);

  useEffect(() => {
    const savedUsername = localStorage.getItem("rememberedUsername");
    if (savedUsername) {
      form.setFieldsValue({ username: savedUsername });
      setRememberMe(true);
    }
  }, [form]);

  const handleSubmit = async (values: { username: string; password: string }) => {
    clearAuthError();

    const result = await login(values);

    if (result.success) {
      if (rememberMe) {
        localStorage.setItem("rememberedUsername", values.username);
      } else {
        localStorage.removeItem("rememberedUsername");
      }

      const from = searchParams.get("from") || "/iboard";
      router.push(from);
    } else {
      // Show error toast
      showErrorToast(result.error || t("Auth.LoiDangNhap"));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-4">
      <Card className="w-full max-w-md shadow-xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary mb-2">⚡ WebTemplate</h1>
          <p className="text-muted-foreground">{t("Auth.DangNhapVaoHeThong")}</p>
        </div>

        <Form
          form={form}
          name="login"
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
            ]}
            prefix={<UserOutlined />}
            placeholder={t("Auth.TenDangNhap")}
            autoComplete="username"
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
            autoComplete="current-password"
          />

          <Form.Item>
            <div className="flex items-center justify-between">
              <Checkbox
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              >
                {t("Auth.GhiNhoDangNhap")}
              </Checkbox>
              <Link href="/forgot-password" className="text-primary hover:underline">
                {t("Auth.QuenMatKhau")}
              </Link>
            </div>
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              block
              size="large"
            >
              {t("Auth.DangNhap")}
            </Button>
          </Form.Item>

          <div className="text-center text-sm text-muted-foreground">
            {t("Auth.ChuaCoTaiKhoan")}{" "}
            <Link href="/register" className="text-primary hover:underline">
              {t("Auth.DangKyNgay")}
            </Link>
          </div>
        </Form>
      </Card>
    </div>
  );
}
