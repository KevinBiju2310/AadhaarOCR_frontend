import React, { useState } from "react";
import {
  User,
  CreditCard,
  Calendar,
  MapPin,
  Users,
  Copy,
  CheckCircle,
  BarChart3,
  Clock,
} from "lucide-react";
import type { ResultDisplayProps, AadhaarData } from "../types";

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result }) => {
  const [activeTab, setActiveTab] = useState<"combined" | "front" | "back">(
    "combined"
  );
  const [copiedField, setCopiedField] = useState<string>("");

  const copyToClipboard = async (text: string, fieldName: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(fieldName);
      setTimeout(() => setCopiedField(""), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  const InfoField: React.FC<{
    icon: React.ReactNode;
    label: string;
    value?: string;
    fieldKey: string;
  }> = ({ icon, label, value, fieldKey }) => {
    if (!value) return null;

    return (
      <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
        <div className="flex-shrink-0 mt-0.5">{icon}</div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-700">{label}</p>
          <p className="text-sm text-gray-900 break-words">{value}</p>
        </div>
        <button
          onClick={() => copyToClipboard(value, fieldKey)}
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

  const renderAadhaarInfo = (info: AadhaarData) => {
    const fields = [
      {
        icon: <User className="h-4 w-4 text-blue-600" />,
        label: "Name",
        value: info.name,
        key: "name",
      },
      {
        icon: <CreditCard className="h-4 w-4 text-green-600" />,
        label: "Aadhaar Number",
        value: info.aadhaarNumber,
        key: "aadhaar",
      },
      {
        icon: <Calendar className="h-4 w-4 text-purple-600" />,
        label: "Date of Birth",
        value: info.dateOfBirth,
        key: "dob",
      },
      {
        icon: <Users className="h-4 w-4 text-orange-600" />,
        label: "Gender",
        value: info.gender,
        key: "gender",
      },
      {
        icon: <User className="h-4 w-4 text-indigo-600" />,
        label: "Father's Name",
        value: info.fatherName,
        key: "father",
      },
      {
        icon: <MapPin className="h-4 w-4 text-red-600" />,
        label: "Address",
        value: info.address,
        key: "address",
      },
      {
        icon: <MapPin className="h-4 w-4 text-red-500" />,
        label: "Pincode",
        value: info.pincode,
        key: "pincode",
      },
    ];

    const visibleFields = fields.filter((field) => field.value);

    if (visibleFields.length === 0) {
      return (
        <div className="text-center py-8 text-gray-500">
          <p>No information extracted from this side</p>
        </div>
      );
    }

    return (
      <div className="space-y-3">
        {visibleFields.map((field) => (
          <InfoField
            key={field.key}
            icon={field.icon}
            label={field.label}
            value={field.value}
            fieldKey={`${activeTab}-${field.key}`}
          />
        ))}
      </div>
    );
  };

  const getActiveData = () => {
    switch (activeTab) {
      case "front":
        return result.frontSide;
      case "back":
        return result.backSide;
      default:
        return result.combined;
    }
  };

  const tabs = [
    {
      id: "combined" as const,
      label: "Combined Results",
      count: Object.keys(result.combined).filter(
        (key) => result.combined[key as keyof AadhaarData]
      ).length,
    },
    {
      id: "front" as const,
      label: "Front Side",
      count: Object.keys(result.frontSide).filter(
        (key) => result.frontSide[key as keyof AadhaarData]
      ).length,
    },
    {
      id: "back" as const,
      label: "Back Side",
      count: Object.keys(result.backSide).filter(
        (key) => result.backSide[key as keyof AadhaarData]
      ).length,
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-6 text-white">
        <h2 className="text-xl font-semibold mb-4">Extraction Results</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/10 rounded-lg p-3">
            <div className="flex items-center space-x-2">
              <BarChart3 className="h-5 w-5" />
              <span className="text-sm font-medium">Confidence</span>
            </div>
            <p className="text-2xl font-bold mt-1">
              {Math.round(result.confidence)}%
            </p>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5" />
              <span className="text-sm font-medium">Processing Time</span>
            </div>
            <p className="text-2xl font-bold mt-1">{result.processingTime}ms</p>
          </div>
        </div>
      </div>

      <div className="border-b border-gray-200">
        <nav className="flex space-x-8 px-6" aria-label="Tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab.id
                  ? "border-indigo-500 text-indigo-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              {tab.label}
              {tab.count > 0 && (
                <span
                  className={`ml-2 py-0.5 px-2 rounded-full text-xs ${
                    activeTab === tab.id
                      ? "bg-indigo-100 text-indigo-600"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>

      <div className="p-6">{renderAadhaarInfo(getActiveData())}</div>

      <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
        <p className="text-xs text-gray-500 text-center">
          Extracted information may not be 100% accurate. Please verify the
          details manually.
        </p>
      </div>
    </div>
  );
};

export default ResultDisplay;
