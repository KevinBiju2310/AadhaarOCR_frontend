import React, { useState, useEffect } from "react";
import { X, Image as ImageIcon } from "lucide-react";
import type { ImagePreviewProps } from "../types/index";
// import { formatFileSize } from '../utils/api';

const ImagePreview: React.FC<ImagePreviewProps> = ({
  file,
  label,
  onRemove,
}) => {
  const [imageUrl, setImageUrl] = useState<string>("");
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const url = URL.createObjectURL(file);
    setImageUrl(url);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [file]);

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = () => {
    setImageLoaded(false);
  };

  return (
    <div className="relative group">
      <div className="bg-gray-100 rounded-lg overflow-hidden aspect-[3/2] relative">
        {!imageLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-200">
            <ImageIcon className="h-8 w-8 text-gray-400" />
          </div>
        )}

        <img
          src={imageUrl}
          alt={label}
          onLoad={handleImageLoad}
          onError={handleImageError}
          className={`w-full h-full object-cover transition-opacity duration-200 ${
            imageLoaded ? "opacity-100" : "opacity-0"
          }`}
        />

        <button
          onClick={onRemove}
          className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white p-1.5 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-200 transform scale-90 hover:scale-100"
          title="Remove image"
        >
          <X className="h-3 w-3" />
        </button>

        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <p className="text-white text-sm font-medium truncate">{label}</p>
          {/* <p className="text-white/80 text-xs">{formatFileSize(file.size)}</p> */}
        </div>
      </div>

      {/* File details */}
      <div className="mt-2">
        <p className="text-sm font-medium text-gray-900 truncate">
          {file.name}
        </p>
        {/* <p className="text-xs text-gray-500">
          {formatFileSize(file.size)} • {file.type}
        </p> */}
      </div>
    </div>
  );
};

export default ImagePreview;
