import React, { useState } from "react";
import AadhaarInfo from "./AadhaarInfo";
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

      <div className="p-6">
        <AadhaarInfo
          info={getActiveData()}
          activeTab={activeTab}
          copiedField={copiedField}
          onCopy={copyToClipboard}
        />
      </div>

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
