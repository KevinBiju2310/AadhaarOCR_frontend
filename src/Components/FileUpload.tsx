import React, { useRef, useState } from "react";
import { Upload, X, AlertCircle } from "lucide-react";
import type { FileUploadProps } from "../types/index";

const FileUpload: React.FC<FileUploadProps> = ({
  label,
  type,
  onFileUpload,
  file,
  onRemove,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string>("");

  const handleFileSelect = (selectedFile: File) => {
    setError("");

    // const validation = validateFile(selectedFile);
    // if (!validation.isValid) {
    //   setError(validation.error || "Invalid file");
    //   return;
    // }

    onFileUpload(type, selectedFile);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);

    const droppedFiles = Array.from(e.dataTransfer.files);
    if (droppedFiles.length > 0) {
      handleFileSelect(droppedFiles[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files;
    if (selectedFiles && selectedFiles.length > 0) {
      handleFileSelect(selectedFiles[0]);
    }
  };

  const handleRemove = () => {
    setError("");
    onRemove(type);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">{label}</label>

      {!file ? (
        <div
          className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-all duration-200 ${
            dragOver
              ? "border-indigo-500 bg-indigo-50"
              : "border-gray-300 hover:border-indigo-400 hover:bg-gray-50"
          }`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => fileInputRef.current?.click()}
        >
          <Upload
            className={`h-8 w-8 mx-auto mb-2 ${
              dragOver ? "text-indigo-500" : "text-gray-400"
            }`}
          />
          <p className="text-sm text-gray-600 mb-1">
            Drop your image here or{" "}
            <span className="text-indigo-600 font-medium">browse</span>
          </p>
          <p className="text-xs text-gray-400">JPEG, PNG, WebP up to 10MB</p>
        </div>
      ) : (
        <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-indigo-100 p-2 rounded">
                <Upload className="h-4 w-4 text-indigo-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 truncate max-w-40">
                  {file.name}
                </p>
                {/* <p className="text-xs text-gray-500">
                  {formatFileSize(file.size)}
                </p> */}
              </div>
            </div>
            <button
              onClick={handleRemove}
              className="p-1 hover:bg-gray-200 rounded transition-colors"
              title="Remove file"
            >
              <X className="h-4 w-4 text-gray-500" />
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className="flex items-start space-x-2 text-red-600 text-sm mt-2">
          <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/webp"
        onChange={handleInputChange}
        className="hidden"
      />
    </div>
  );
};

export default FileUpload;
