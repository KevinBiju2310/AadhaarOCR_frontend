import { useState } from "react";
import {
  Upload,
  FileText,
  CheckCircle,
  AlertCircle,
  Camera,
  Info,
} from "lucide-react";
import FileUpload from "./Components/FileUpload";
import ImagePreview from "./Components/ImagePreview";
import LoadingSpinner from "./Components/LoadingSpinner";
import ResultDisplay from "./Components/ResultDisplay";
import type { OCRResult, UploadedImages, ErrorDetails } from "./types/index";
import processImages from "./utils/api";

const App = () => {
  const [uploadedImages, setUploadedImages] = useState<UploadedImages>({
    frontImage: null,
    backImage: null,
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<OCRResult | null>(null);
  const [error, setError] = useState<ErrorDetails | null>(null);

  const handleImageUpload = (type: "front" | "back", file: File) => {
    setUploadedImages((prev) => ({
      ...prev,
      [type === "front" ? "frontImage" : "backImage"]: file,
    }));
    setError(null);
    setResult(null);
  };

  const handleRemoveImage = (type: "front" | "back") => {
    setUploadedImages((prev) => ({
      ...prev,
      [type === "front" ? "frontImage" : "backImage"]: null,
    }));
    setError(null);
    setResult(null);
  };

  const handleProcessImages = async () => {
    if (!uploadedImages.frontImage && !uploadedImages.backImage) {
      setError({
        message: "Please upload at least one image",
        details:
          "You need to upload either the front side, back side, or both sides of the Aadhaar card.",
      });
      return;
    }

    setIsProcessing(true);
    setError(null);
    setResult(null);

    try {
      const response = await processImages(uploadedImages);
      setResult(response.data);
    } catch (err: any) {
      console.error("Processing Error:", err);
      let errorDetails: ErrorDetails = {
        message: "Failed to process images",
      };
      if (err.response?.data) {
        const errorData = err.response.data;
        errorDetails = {
          message:
            errorData.message || errorData.error || "Failed to process images",
          details: errorData.details,
        };
      } else if (err.message) {
        errorDetails.message = err.message;
      }
      setError(errorDetails);
    } finally {
      setIsProcessing(false);
    }
  };
  console.log(error);
  const hasImages = uploadedImages.frontImage || uploadedImages.backImage;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-3">
            <div className="bg-indigo-100 p-2 rounded-lg">
              <FileText className="h-8 w-8 text-indigo-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Aadhaar OCR System
              </h1>
              <p className="text-sm text-gray-600">
                Extract information from Aadhaar cards using AI
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Upload Section */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center space-x-2 mb-6">
                <Camera className="h-6 w-6 text-indigo-600" />
                <h2 className="text-xl font-semibold text-gray-900">
                  Upload Aadhaar Images
                </h2>
              </div>

              {/* Upload Areas */}
              <div className="space-y-4">
                <FileUpload
                  label="Front Side"
                  type="front"
                  onFileUpload={handleImageUpload}
                  file={uploadedImages.frontImage}
                  onRemove={handleRemoveImage}
                />

                <FileUpload
                  label="Back Side"
                  type="back"
                  onFileUpload={handleImageUpload}
                  file={uploadedImages.backImage}
                  onRemove={handleRemoveImage}
                />
              </div>

              {/* Process Button */}
              <div className="mt-6">
                <button
                  onClick={handleProcessImages}
                  disabled={!hasImages || isProcessing}
                  className={`w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
                    hasImages && !isProcessing
                      ? "bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  {isProcessing ? (
                    <>
                      <LoadingSpinner size="sm" />
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <Upload className="h-5 w-5" />
                      <span>Process Images</span>
                    </>
                  )}
                </button>
              </div>

              {/* Error Message */}
              {error && (
                <div className="mt-4 space-y-3">
                  {/* Main Error Message */}
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-start space-x-3">
                      <AlertCircle className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-red-800 mb-1">
                          Processing Failed
                        </h4>
                        <p className="text-sm text-red-700">{error.message}</p>
                      </div>
                    </div>
                  </div>

                  {/* Additional Details - Separate block */}
                  {error.details && (
                    <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                      <div className="flex items-start space-x-3">
                        <Info className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                        <div className="flex-1">
                          <h4 className="text-sm font-medium text-amber-800 mb-1">
                            Suggestion
                          </h4>
                          <p className="text-sm text-amber-700">
                            {error.details}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
              {result && (
                <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="text-sm font-medium text-green-800">
                      Success
                    </h4>
                    <p className="text-sm text-green-700 mt-1">
                      Aadhaar card processed successfully
                    </p>
                  </div>
                </div>
              )}
            </div>

            {hasImages && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Uploaded Images
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {uploadedImages.frontImage && (
                    <ImagePreview
                      file={uploadedImages.frontImage}
                      label="Front Side"
                      onRemove={() => handleRemoveImage("front")}
                    />
                  )}
                  {uploadedImages.backImage && (
                    <ImagePreview
                      file={uploadedImages.backImage}
                      label="Back Side"
                      onRemove={() => handleRemoveImage("back")}
                    />
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Results Section */}
          <div className="space-y-6">
            {isProcessing && (
              <div className="bg-white rounded-xl shadow-lg p-8">
                <div className="text-center">
                  <LoadingSpinner size="lg" />
                  <h3 className="text-lg font-semibold text-gray-900 mt-4">
                    Processing Images
                  </h3>
                  <p className="text-gray-600 mt-2">
                    Extracting information from your Aadhaar card...
                  </p>
                </div>
              </div>
            )}

            {result && !isProcessing && <ResultDisplay result={result} />}

            {!result && !isProcessing && (
              <div className="bg-white rounded-xl shadow-lg p-8">
                <div className="text-center text-gray-500">
                  <FileText className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                  <h3 className="text-lg font-medium mb-2">No Results Yet</h3>
                  <p className="text-sm">
                    Upload Aadhaar images and click "Process Images" to see
                    extracted information here.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
