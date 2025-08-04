export interface AadhaarData {
  name?: string;
  aadhaarNumber?: string;
  dateOfBirth?: string;
  gender?: string;
  address?: string;
  pincode?: string;
  fatherName?: string;
}

export interface OCRResult {
  frontSide: AadhaarData;
  backSide: AadhaarData;
  combined: AadhaarData;
}

export interface UploadedImages {
  frontImage: File | null;
  backImage: File | null;
}

export interface APIResponse<T> {
  success: boolean;
  data: T;
  message: string;
  error?: string;
}

export interface ErrorDetails {
  message: string;
  details?: string;
}

export interface FileUploadProps {
  label: string;
  type: "front" | "back";
  onFileUpload: (type: "front" | "back", file: File) => void;
  file: File | null;
  onRemove: (type: "front" | "back") => void;
}

export interface InfoFieldProps {
  icon: React.ReactNode;
  label: string;
  value?: string;
  fieldKey: string;
  copiedField: string;
  onCopy: (text: string, fieldName: string) => void;
}

export interface AadhaarInfoProps {
  info: AadhaarData;
  activeTab: string;
  copiedField: string;
  onCopy: (text: string, fieldName: string) => void;
}

export interface ImagePreviewProps {
  file: File;
  label: string;
  onRemove: () => void;
}

export interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
}

export interface ResultDisplayProps {
  result: OCRResult;
}
