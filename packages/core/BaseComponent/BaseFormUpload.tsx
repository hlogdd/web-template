import React from "react";
import { Form, Upload, UploadProps, } from "antd";
import type { FormItemProps } from "antd";
import { PlusIcon } from "lucide-react";
import { upload } from "../../lib/axios";

type FileType = "image" | "video" | "file";

interface BaseFormUploadProps extends UploadProps {
  name: string;
  label?: React.ReactNode;
  rules?: FormItemProps["rules"];
  formItemProps?: Omit<FormItemProps, "label" | "name" | "rules">;
  uploadButton?: React.ReactNode;
  form: any;
  classForm?: string;
  fileType?: FileType;
}

const BaseFormUpload: React.FC<BaseFormUploadProps> = ({ 
  name, 
  label, 
  rules, 
  formItemProps, 
  uploadButton, 
  action, 
  data, 
  form, 
  classForm, 
  fileType = "file", 
  ...uploadProps 
}) => {
  const customRequest = async (options: any) => {
    const { file, onSuccess, onError, onProgress } = options;

    const formData = new FormData();
    formData.append("file", file as File);

    if (data && typeof data === "object") {
      Object.entries(data).forEach(([key, value]) => {
        formData.append(key, String(value));
      });
    }

    try {
      const res = await upload(action as string, formData, (progressEvent: any) => {
        if (onProgress && progressEvent.total) {
          onProgress({ percent: Math.round((progressEvent.loaded / progressEvent.total) * 100) });
        }
      });

      const responseData = res.data;

      // Assuming your API returns { status_code: 200, data: {...} } or simply { upload_id: ... }
      if (responseData) {
        const uploadId = responseData.upload_id || responseData.data?.upload_id;
        const fileList = [
          {
            uid: String(uploadId || Date.now()),
            name: (file as File).name,
            status: "done",
            url: `${process.env.NEXT_PUBLIC_API_DOMAIN || ''}/upload/file?upload_id=${uploadId}`,
            response: responseData,
          },
        ];
        form.setFieldsValue({ [name]: fileList });
      }

      if (onSuccess) onSuccess(responseData);
    } catch (err) {
      if (onError) onError(err as any);
    }
  };

  // Determine accepted file types
  const accept = fileType === "image" ? "image/*" : fileType === "video" ? "video/*" : "*/*";

  // Preview handler
  const handlePreview = (file: any) => {
    if (file.type?.startsWith("video")) {
      const url = file.url || (file.originFileObj ? URL.createObjectURL(file.originFileObj as Blob) : "");
      if (url) {
        const win = window.open("");
        win!.document.write(`<video src="${url}" controls autoplay style="width:100%"/>`);
      }
    } else if (file.type?.startsWith("image")) {
      const url = file.url || (file.originFileObj ? URL.createObjectURL(file.originFileObj as Blob) : "");
      if (url) window.open(url);
    } else {
      if (file.url) window.open(file.url);
    }
  };

  return (
    <Form.Item 
      name={name} 
      label={label} 
      rules={rules} 
      valuePropName="fileList" 
      getValueFromEvent={normFile} 
      {...formItemProps} 
      className={classForm}
    >
      <Upload 
        {...uploadProps} 
        accept={accept} 
        customRequest={customRequest} 
        showUploadList={{ showPreviewIcon: true }} 
        onPreview={handlePreview}
      >
        {uploadButton || (
          <div className="flex items-center justify-start gap-2">
            <PlusIcon className="w-4 h-4" />
            <div>Tải lên</div>
          </div>
        )}
      </Upload>
    </Form.Item>
  );
};

// Normalize fileList for Form
const normFile = (e: any) => {
  if (Array.isArray(e)) return e;
  return e?.fileList || [];
};

export default BaseFormUpload;

export const parseFileUpload = (data: any, name: string) => {
  return {
    ...data,
    [name]: (data[name] || []).filter((x: any) => x?.response || x?.response?.upload_id).map((x: any) => x.response.upload_id),
  };
};

export const formatFileUpload = (data: any) => {
  return (
    data &&
    data.map((x: any) => {
      return {
        uid: String(x || Date.now()),
        name: x,
        status: "done",
        url: `${process.env.NEXT_PUBLIC_API_DOMAIN || ''}/upload/file?upload_id=${x}`,
        response: { upload_id: x },
      };
    })
  );
};
