// import React from "react";
// import { Form, Upload, UploadProps } from "antd";
// import type { UploadRequestOption } from "rc-upload/lib/interface";
// import type { FormItemProps } from "antd";
// import { PlusIcon } from "lucide-react";
// import { StatusCode } from "../enum/statusCode";
// import api from "../helpers/apiHelper";
// import { ApiResponse } from "@/types";
// import { fetchFileById } from "@/store/services/shareAPI";

// type FileType = "image" | "video" | "file";

// interface BaseFormUploadProps extends UploadProps {
//   name: string;
//   label?: React.ReactNode;
//   rules?: FormItemProps["rules"];
//   formItemProps?: Omit<FormItemProps, "label" | "name" | "rules">;
//   uploadButton?: React.ReactNode;
//   form: any;
//   classForm?: string;
//   fileType?: FileType; // 👈 mới thêm
// }

// interface UploadResponse {
//   upload_id: string;
//   name: string;
//   file_name: string;
//   file_size: number;
//   file_type: number;
//   original_name: string;
//   privacy: number;
//   status: number;
// }

// const BaseFormUpload: React.FC<BaseFormUploadProps> = ({ name, label, rules, formItemProps, uploadButton, action, data, form, classForm, fileType = "file", ...uploadProps }) => {
//   const customRequest = async (options: UploadRequestOption) => {
//     const { file, onSuccess, onError, onProgress } = options;

//     const formData = new FormData();
//     formData.append("file", file as File);

//     if (data && typeof data === "object") {
//       Object.entries(data).forEach(([key, value]) => {
//         formData.append(key, String(value));
//       });
//     }

//     try {
//       const res: ApiResponse<UploadResponse> = await api.post(action as string, formData, {
//         headers: {
//           "Content-Type": "multipart/form-data",
//         },
//         onUploadProgress: ({ total, loaded }) => {
//           if (onProgress && total) {
//             onProgress({ percent: Math.round((loaded / total) * 100) });
//           }
//         },
//       });

//       if (res.status_code !== StatusCode.SUCCESS) {
//         if (onError) onError(new Error(res?.msg ?? "Upload failed"));
//         return;
//       }

//       if (res.data && res.status_code === StatusCode.SUCCESS) {
//         const fileList = [
//           {
//             uid: String(res.data.upload_id || Date.now()),
//             name: (file as File).name,
//             status: "done",
//             url: `${process.env.NEXT_PUBLIC_API_BASE_URL}/upload/file?upload_id=${res.data.upload_id}`,
//             response: res.data,
//           },
//         ];
//         form.setFieldsValue({ [name]: fileList });
//       }

//       if (onSuccess) onSuccess(res.data);
//     } catch (err) {
//       if (onError) onError(err as any);
//     }
//   };

//   // Xác định loại file được chọn
//   const accept = fileType === "image" ? "image/*" : fileType === "video" ? "video/*" : "*/*";

//   // Preview file
//   const handlePreview = (file: any) => {
//     if (file.type?.startsWith("video")) {
//       const url = file.url || URL.createObjectURL(file.originFileObj as Blob);
//       const win = window.open("");
//       win!.document.write(`<video src="${url}" controls autoplay style="width:100%"/>`);
//     } else if (file.type?.startsWith("image")) {
//       const url = file.url || URL.createObjectURL(file.originFileObj as Blob);
//       window.open(url);
//     } else {
//       window.open(file.url || "");
//     }
//   };

//   return (
//     <Form.Item name={name} label={label} rules={rules} valuePropName="fileList" getValueFromEvent={normFile} {...formItemProps} className={classForm}>
//       <Upload {...uploadProps} accept={accept} customRequest={customRequest} showUploadList={{ showPreviewIcon: true }} onPreview={handlePreview}>
//         {uploadButton || (
//           <div className="flex items-center justify-start gap-2">
//             <PlusIcon className="w-4 h-4" />
//             <div>Tải lên</div>
//           </div>
//         )}
//       </Upload>
//     </Form.Item>
//   );
// };

// // Chuẩn hóa fileList cho Form
// const normFile = (e: any) => {
//   if (Array.isArray(e)) return e;
//   return e?.fileList || [];
// };

// export default BaseFormUpload;

// export const parseFileUpload = (data: any, name: string) => {
//   return {
//     ...data,
//     [name]: (data[name] || []).filter((x: any) => x?.response || x?.response?.upload_id).map((x: any) => x.response.upload_id),
//   };
// };

// export const formatFileUpload = (data: any) => {
//   return (
//     data &&
//     data.map((x: any) => {
//       return {
//         uid: String(x || Date.now()),
//         name: x,
//         status: "done",
//         url: `${process.env.NEXT_PUBLIC_API_BASE_URL}/upload/file?upload_id=${x}`,
//         response: { upload_id: x },
//       };
//     })
//   );
// };
