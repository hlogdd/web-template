"use client";

import React, { useState, useEffect } from "react";
import { Modal, Spin } from "antd";
import { Key } from "lucide-react";
import { authService } from "@/packages/services/authService";

export interface VerifyPinModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  userId: string;
}

export const VerifyPinModal: React.FC<VerifyPinModalProps> = ({ isOpen, onClose, onSuccess, userId }) => {
  const [pin, setPin] = useState("");
  const [loading, setLoading] = useState(false);

  // Auto submit when 6 digits are reached
  useEffect(() => {
    if (pin.length === 6 && !loading && isOpen) {
      handleVerify(pin);
    }
  }, [pin, loading, isOpen]);

  // Reset state when modal opens/closes
  useEffect(() => {
    if (!isOpen) {
      setPin("");
      setLoading(false);
    }
  }, [isOpen]);

  const handleVerify = async (currentPin: string) => {
    setLoading(true);
    try {
      const res = await authService.verifyTraderPin(userId, { PIN: currentPin, platform: "sat" });
      if (res.status === 1 || res.status === 200) {
        onSuccess();
      } else {
        setPin(""); // reset pin on failure
      }
    } catch (error: any) {
      setPin(""); // reset pin on failure
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (num: number) => {
    if (pin.length < 6 && !loading) {
      setPin(prev => prev + num.toString());
    }
  };

  const handleDelete = () => {
    if (!loading) {
      setPin(prev => prev.slice(0, -1));
    }
  };

  return (
    <Modal
      open={isOpen}
      onCancel={() => {
        if (!loading) onClose();
      }}
      footer={null}
      closable={!loading}
      centered
      width={400}
      maskClosable={false}
      className="verify-pin-modal"
    >
      <div className="flex flex-col items-center justify-center p-4 relative">
        <div className="flex items-center justify-center w-14 h-14 rounded-full bg-indigo-100 text-indigo-600 mb-4 shadow-sm border border-indigo-200">
          <Key size={28} />
        </div>
        <h2 className="text-2xl font-bold mb-2 text-slate-800">Nhập mã PIN</h2>
        <p className="text-slate-500 text-sm mb-8 text-center max-w-70">
          Vui lòng sử dụng bàn phím ảo bên dưới để bảo mật tài khoản.
        </p>

        {/* PIN Display */}
        <div className="flex gap-4 mb-10 h-6 items-center">
          {[...Array(6)].map((_, i) => (
            <div 
              key={i} 
              className={`w-4 h-4 rounded-full transition-all duration-200 ${
                i < pin.length 
                  ? "bg-indigo-600 border-2 border-indigo-600 scale-110 shadow-sm" 
                  : "bg-slate-100 border-2 border-slate-300"
              }`}
            />
          ))}
        </div>

        {/* Loading overlay for the keypad area */}
        {loading && (
            <div className="absolute bottom-0 left-0 right-0 h-65 bg-white/70 z-10 flex flex-col items-center justify-center rounded-lg backdrop-blur-[2px]">
                <Spin size="large" />
                <p className="mt-4 text-indigo-600 font-medium animate-pulse">Đang xác thực...</p>
            </div>
        )}

        {/* Virtual Keyboard */}
        <div className="grid grid-cols-3 gap-3 w-full max-w-70">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <button
              key={num}
              onClick={() => handleKeyPress(num)}
              disabled={loading}
              className="h-14 w-full rounded bg-white hover:bg-indigo-50 active:bg-indigo-100 text-2xl font-semibold flex items-center justify-center transition-all border border-slate-200 shadow-xs hover:border-indigo-200 hover:text-indigo-600"
            >
              {num}
            </button>
          ))}
          <div className="h-14 w-full"></div> {/* Empty space */}
          <button
            onClick={() => handleKeyPress(0)}
            disabled={loading}
            className="h-14 w-full rounded bg-white hover:bg-indigo-50 active:bg-indigo-100 text-2xl font-semibold flex items-center justify-center transition-all border border-slate-200 shadow-xs hover:border-indigo-200 hover:text-indigo-600"
          >
            0
          </button>
          <button
            onClick={handleDelete}
            disabled={loading || pin.length === 0}
            className="h-14 w-full rounded bg-slate-50 hover:bg-slate-100 active:bg-slate-200 text-lg font-medium flex items-center justify-center transition-all border border-slate-200 shadow-xs text-slate-600 disabled:opacity-50 disabled:bg-slate-50"
          >
            Xóa
          </button>
        </div>
      </div>
    </Modal>
  );
};
