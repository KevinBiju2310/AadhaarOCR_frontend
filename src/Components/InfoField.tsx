import React from "react";
import { Copy, CheckCircle } from "lucide-react";
import type { InfoFieldProps } from "../types";

const InfoField: React.FC<InfoFieldProps> = ({
  icon,
  label,
  value,
  fieldKey,
  copiedField,
  onCopy,
}) => {
  if (!value) return null;

  return (
    <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
      <div className="flex-shrink-0 mt-0.5">{icon}</div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-700">{label}</p>
        <p className="text-sm text-gray-900 break-words">{value}</p>
      </div>
      <button
        onClick={() => onCopy(value, fieldKey)}
        className="flex-shrink-0 p-1 text-gray-400 hover:text-gray-600 transition-colors"
        title="Copy to clipboard"
      >
        {copiedField === fieldKey ? (
          <CheckCircle className="h-4 w-4 text-green-500" />
        ) : (
          <Copy className="h-4 w-4" />
        )}
      </button>
    </div>
  );
};

export default InfoField;
