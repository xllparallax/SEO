import React, { useState } from "react";
import { AlertCircle, Loader2 } from "lucide-react";
import { Button } from "../../../../../../components/ui/button";
import { analyzeKeyword } from "../-api";

interface KeywordAndIntentInputProps {
  initialKeyword?: string;
  siteId: string;
  onKeywordChange: (keyword: string) => void;
  onIntentConfirmed: (intent: string) => void;
}

const KeywordAndIntentInput: React.FC<KeywordAndIntentInputProps> = ({
  initialKeyword = "",
  siteId,
  onKeywordChange,
  onIntentConfirmed,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyzeKeyword = async () => {
    if (!initialKeyword.trim()) return;

    setIsLoading(true);
    setError(null);

    try {
      const data = await analyzeKeyword(initialKeyword, siteId);

      if (data.intent) {
        onIntentConfirmed(data.intent);
      }
    } catch (err) {
      setError("Failed to analyze keyword. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 w-4xl mx-auto">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">
        Define Keyword & Intent
      </h2>

      <div className="mb-8">
        <label
          htmlFor="keyword"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Primary Keyword
        </label>
        <div className="relative">
          <input
            type="text"
            id="keyword"
            value={initialKeyword}
            onChange={(e) => onKeywordChange(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            placeholder="Enter your target keyword (e.g., 'content marketing strategies')"
          />
          {isLoading && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <Loader2 className="h-5 w-5 text-blue-500 animate-spin" />
            </div>
          )}
        </div>
        <p className="mt-2 text-sm text-gray-500">
          Choose a specific keyword your audience is searching for
        </p>
      </div>

      {error && (
        <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-md flex items-start">
          <AlertCircle className="h-5 w-5 text-red-500 mt-0.5 mr-2 flex-shrink-0" />
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      <div className="flex justify-end">
        <Button type="button" onClick={handleAnalyzeKeyword}>
          Confirm & Continue
        </Button>
      </div>
    </div>
  );
};

export default KeywordAndIntentInput;
