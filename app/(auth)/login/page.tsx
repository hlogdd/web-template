"use client";

import { useState, useEffect } from "react";
import { Form, Checkbox, Button } from "antd";
import { UserOutlined, LockOutlined, ArrowRightOutlined } from "@ant-design/icons";
import { useAuth } from "@/packages/hooks/useAuth";
import { useRouter, useSearchParams } from "next/navigation";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import BaseFormInput from "@/packages/core/BaseComponent/BaseFormInput";
import BaseFormPassword from "@/packages/core/BaseComponent/BaseFormPassword";
import { showErrorToast } from "@/packages/helpers/toastHelpers";
import { VerifyPinModal } from "@/packages/components/VerifyPinModal";
import { LoginResponsePayload } from "@/packages/types";

export default function LoginPage() {
  const [form] = Form.useForm();
  const { t } = useTranslation();
  const { login, finalizeLogin, isAuthenticated, loading, clearAuthError } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [rememberMe, setRememberMe] = useState(false);
  
  // 2FA PIN State
  const [isPinModalOpen, setIsPinModalOpen] = useState(false);
  const [loginPayload, setLoginPayload] = useState<LoginResponsePayload | null>(null);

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

  const handleLoginSuccess = (username: string) => {
    if (rememberMe) {
      localStorage.setItem("rememberedUsername", username);
    } else {
      localStorage.removeItem("rememberedUsername");
    }

    const from = searchParams.get("from") || "/iboard";
    router.push(from);
  };

  const handleSubmit = async (values: { username: string; password: string }) => {
    clearAuthError();

    const result = await login(values);

    if (result.success && result.data) {
      // Giữ lại payload và mở form xác thực PIN
      setLoginPayload(result.data.payload);
      setIsPinModalOpen(true);
    } else {
      showErrorToast(result.error || t("Auth.LoiDangNhap"));
    }
  };

  return (
    <div className="min-h-screen w-full flex bg-background">
      {/* Left side: Premium Branding & Imagery */}
      <div className="hidden lg:flex w-1/2 relative overflow-hidden bg-slate-900">
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-linear-to-br from-indigo-900/90 via-slate-900/95 to-slate-950/90 z-10"></div>
        
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-50"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=2070&auto=format&fit=crop')" }}
        ></div>

        {/* Content */}
        <div className="relative z-20 flex flex-col items-start justify-center p-16 xl:p-24 h-full text-white w-full">
          <div className="mb-8 p-4 bg-white/10 rounded-2xl backdrop-blur-md border border-white/20 inline-block shadow-2xl">
            <h1 className="text-4xl font-extrabold tracking-tight text-white drop-shadow-md">
              MXV
            </h1>
          </div>
          
          <h2 className="text-5xl font-bold tracking-tight mb-6 leading-[1.1] text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-indigo-300">
            Pork Trade
            <br />
            Trading Platform
          </h2>
          
          <p className="text-lg text-slate-300 max-w-lg leading-relaxed font-light">
            Nền tảng giao dịch hàng hóa thông minh, cung cấp dữ liệu thị trường theo thời gian thực và công cụ quản lý danh mục chuyên nghiệp nhất.
          </p>
          
          {/* Glassmorphism decoration elements */}
          <div className="absolute bottom-10 right-10 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl"></div>
          <div className="absolute top-20 right-20 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl"></div>
        </div>
      </div>

      {/* Right side: Login form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 lg:p-24 relative bg-white dark:bg-slate-950">
        {/* Mobile background (visible only on small screens) */}
        <div className="absolute inset-0 bg-linear-to-b from-blue-50 to-white dark:from-slate-900 dark:to-slate-950 -z-10 lg:hidden"></div>
        
        <div className="w-full max-w-90 space-y-8">
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">
              Chào mừng trở lại
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Vui lòng đăng nhập để truy cập tài khoản của bạn
            </p>
          </div>

          <Form
            form={form}
            name="login"
            onFinish={handleSubmit}
            autoComplete="off"
            layout="vertical"
            size="large"
            className="mt-8"
            requiredMark={false}
          >
            <BaseFormInput
              name="username"
              label={<span className="font-medium text-slate-700 dark:text-slate-300">{t("Auth.TenDangNhap")}</span>}
              rules={[
                { required: true, message: t("Validate.YeuCauNhapTenDangNhap") },
                { min: 3, message: t("Validate.TenDangNhapToiThieu", { min: 3 }) },
              ]}
              prefix={<UserOutlined className="text-slate-400" />}
              placeholder={t("Auth.TenDangNhap")}
              autoComplete="username"
              classForm="mb-5"
            />

            <BaseFormPassword
              name="password"
              label={<span className="font-medium text-slate-700 dark:text-slate-300">{t("Auth.MatKhau")}</span>}
              rules={[
                { required: true, message: t("Validate.YeuCauNhapMatKhau") },
                { min: 6, message: t("Validate.MatKhauToiThieu", { min: 6 }) },
              ]}
              prefix={<LockOutlined className="text-slate-400" />}
              placeholder={t("Auth.MatKhau")}
              autoComplete="current-password"
            />

            <div className="flex items-center justify-between mb-8 mt-2">
              <Form.Item name="remember" valuePropName="checked" noStyle>
                <Checkbox
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="text-sm text-slate-600 dark:text-slate-400"
                >
                  {t("Auth.GhiNhoDangNhap")}
                </Checkbox>
              </Form.Item>
              <Link href="/forgot-password" className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 transition-colors">
                {t("Auth.QuenMatKhau")}
              </Link>
            </div>

            <Form.Item className="mb-6">
              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                block
                size="large"
                className="h-12 bg-indigo-600 hover:bg-indigo-700 font-semibold text-[15px] rounded-lg shadow-md shadow-indigo-200 dark:shadow-none border-0 group flex items-center justify-center gap-2"
              >
                {t("Auth.DangNhap")}
                {!loading && <ArrowRightOutlined className="transition-transform group-hover:translate-x-1" />}
              </Button>
            </Form.Item>

            <div className="text-center text-sm text-slate-500 dark:text-slate-400">
              {t("Auth.ChuaCoTaiKhoan")}{" "}
              <Link href="/register" className="font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 transition-colors">
                {t("Auth.DangKyNgay")}
              </Link>
            </div>
          </Form>
        </div>
      </div>

      {/* PIN Verification Modal */}
      <VerifyPinModal
        isOpen={isPinModalOpen}
        onClose={() => setIsPinModalOpen(false)}
        userId={loginPayload?.id || ""}
        onSuccess={() => {
          setIsPinModalOpen(false);
          if (loginPayload) {
            finalizeLogin(loginPayload);
            handleLoginSuccess(loginPayload.username);
          }
        }}
      />
    </div>
  );
}
