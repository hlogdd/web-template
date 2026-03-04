"use client";

import React, { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Upload, X, CheckCircle2 } from "lucide-react";
import jsQR from "jsqr";

interface QRImageReaderProps {
  onQRCodeScanned: (qrCode: string) => void;
  onError?: (error: string) => void;
  maxFiles?: number;
  acceptedFileTypes?: string[];
}

interface ScannedQR {
  id: string;
  code: string;
  file: File;
  preview: string;
}

export default function QRImageReader({
  onQRCodeScanned,
  onError,
  maxFiles = 10,
  acceptedFileTypes = ["image/png", "image/jpeg", "image/jpg", "image/gif", "image/webp"],
}: QRImageReaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [scannedQRs, setScannedQRs] = useState<ScannedQR[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const processImage = async (file: File): Promise<string | null> => {
    return new Promise((resolve) => {
      const img = new Image();
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      if (!ctx) {
        resolve(null);
        return;
      }

      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const qrCode = jsQR(imageData.data, imageData.width, imageData.height);

        if (qrCode) {
          resolve(qrCode.data);
        } else {
          resolve(null);
        }
      };

      img.onerror = () => {
        resolve(null);
      };

      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          img.src = e.target.result as string;
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (files.length === 0) return;

    const validFiles = files.filter((file) => acceptedFileTypes.includes(file.type));
    if (validFiles.length === 0) {
      onError?.("Vui lòng chọn file ảnh hợp lệ (PNG, JPG, JPEG, GIF, WEBP)");
      return;
    }

    if (scannedQRs.length + validFiles.length > maxFiles) {
      onError?.(`Chỉ có thể quét tối đa ${maxFiles} ảnh QR`);
      return;
    }

    setIsProcessing(true);

    try {
      const newScannedQRs: ScannedQR[] = [];

      for (const file of validFiles) {
        const qrCode = await processImage(file);

        if (qrCode) {
          // Check if QR code already scanned
          const isDuplicate = scannedQRs.some((sqr) => sqr.code === qrCode);
          if (isDuplicate) {
            onError?.(`Mã QR "${qrCode}" đã được quét trước đó`);
            continue;
          }

          const preview = URL.createObjectURL(file);
          const newQR: ScannedQR = {
            id: `${Date.now()}-${Math.random()}`,
            code: qrCode,
            file,
            preview,
          };

          newScannedQRs.push(newQR);
          onQRCodeScanned(qrCode);
        } else {
          onError?.(`Không thể đọc QR code từ file "${file.name}"`);
        }
      }

      setScannedQRs((prev) => [...prev, ...newScannedQRs]);
    } catch (error) {
      onError?.("Lỗi khi xử lý ảnh. Vui lòng thử lại.");
      console.error("Error processing images:", error);
    } finally {
      setIsProcessing(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const removeQR = (id: string) => {
    setScannedQRs((prev) => {
      const removed = prev.find((sqr) => sqr.id === id);
      if (removed) {
        URL.revokeObjectURL(removed.preview);
      }
      return prev.filter((sqr) => sqr.id !== id);
    });
  };

  const clearAll = () => {
    scannedQRs.forEach((sqr) => URL.revokeObjectURL(sqr.preview));
    setScannedQRs([]);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <Button
          type="button"
          variant="outline"
          onClick={() => fileInputRef.current?.click()}
          disabled={isProcessing || scannedQRs.length >= maxFiles}
          className="flex items-center gap-2"
        >
          <Upload size={16} />
          {isProcessing ? "Đang xử lý..." : "Chọn ảnh QR"}
        </Button>

        {scannedQRs.length > 0 && (
          <Button type="button" variant="ghost" onClick={clearAll} className="text-red-600 hover:text-red-700">
            Xóa tất cả
          </Button>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept={acceptedFileTypes.join(",")}
          multiple
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>

      {scannedQRs.length > 0 && (
        <div className="grid grid-cols-4 gap-3">
          {scannedQRs.map((sqr) => (
            <div key={sqr.id} className="relative group border rounded-lg overflow-hidden bg-muted/30">
              <img src={sqr.preview} alt={sqr.code} className="w-full h-32 object-contain" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => removeQR(sqr.id)}
                  className="text-white hover:text-red-400 hover:bg-transparent"
                >
                  <X size={20} />
                </Button>
              </div>
              <div className="p-2 bg-background border-t">
                <div className="flex items-center gap-1 text-xs">
                  <CheckCircle2 size={12} className="text-green-600" />
                  <span className="truncate font-mono" title={sqr.code}>
                    {sqr.code}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {scannedQRs.length === 0 && !isProcessing && (
        <div className="text-center text-muted-foreground text-sm py-8 border-2 border-dashed rounded-lg">
          Chọn ảnh QR code để quét
        </div>
      )}

      {scannedQRs.length > 0 && (
        <div className="text-sm text-muted-foreground">
          Đã quét: {scannedQRs.length}/{maxFiles} ảnh QR
        </div>
      )}
    </div>
  );
}

