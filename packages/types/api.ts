import { AxiosResponse } from "axios";

// Type trả về Blob
export type BlobResponse = AxiosResponse<Blob>;

// Type trả về JSON bình thường
export type ApiResponse<T = any> = AxiosResponse<T>;
