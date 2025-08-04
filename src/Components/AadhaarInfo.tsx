import React from "react";
import { User, CreditCard, Calendar, MapPin, Users } from "lucide-react";
import InfoField from "./InfoField";
import type { AadhaarInfoProps } from "../types";

const AadhaarInfo: React.FC<AadhaarInfoProps> = ({
  info,
  activeTab,
  copiedField,
  onCopy,
}) => {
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
          copiedField={copiedField}
          onCopy={onCopy}
        />
      ))}
    </div>
  );
};

export default AadhaarInfo;
