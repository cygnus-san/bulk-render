import React, { useState } from "react";
import type { AIAssistPanelProps, AIAction, Block } from "../../types";

const AIAssistPanel: React.FC<AIAssistPanelProps> = ({
  blockId,
  blocks,
  onApply,
  onClose,
}) => {
  const [loading, setLoading] = useState(false);
  const [suggestion, setSuggestion] = useState("");
  const block = blocks[blockId];

  const getBlockContent = (block: Block): string => {
    if (block.type === "heading" || block.type === "paragraph") {
      return block.content;
    }
    return "";
  };

  const generateSuggestion = (action: AIAction) => {
    setLoading(true);
    setTimeout(() => {
      const original = getBlockContent(block);
      let result = original;

      if (action === "improve") {
        result =
          original.replace(/must/g, "shall").replace(/should/g, "must") +
          " This has been enhanced for clarity and compliance.";
      } else if (action === "formal") {
        result = `In accordance with regulatory requirements, ${original.toLowerCase()} Furthermore, all stakeholders must ensure strict adherence to established protocols.`;
      } else if (action === "summarize") {
        result = original.split(".")[0] + ". (Summarized)";
      } else if (action === "expand") {
        result = `${original} Additionally, comprehensive documentation must be maintained throughout the process. All activities shall be subject to periodic review and audit by authorized personnel.`;
      }

      setSuggestion(result);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="fixed right-0 top-0 h-full w-96 bg-white border-l border-gray-300 shadow-lg overflow-y-auto z-50">
      <div className="sticky top-0 bg-purple-600 text-white p-4 flex justify-between items-center">
        <h3 className="font-bold text-lg">✨ AI Assist</h3>
        <button
          onClick={onClose}
          className="text-white hover:text-gray-200 text-2xl leading-none"
        >
          ×
        </button>
      </div>

      <div className="p-4 bg-gray-50 border-b border-gray-200">
        <p className="text-sm text-gray-600 font-medium">Current content:</p>
        <p className="text-sm mt-1 text-gray-800">{getBlockContent(block)}</p>
      </div>

      <div className="p-4 space-y-3">
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => generateSuggestion("improve")}
            disabled={loading}
            className="bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-600 disabled:bg-gray-300 text-sm"
          >
            Improve Wording
          </button>
          <button
            onClick={() => generateSuggestion("formal")}
            disabled={loading}
            className="bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-600 disabled:bg-gray-300 text-sm"
          >
            Make Formal
          </button>
          <button
            onClick={() => generateSuggestion("summarize")}
            disabled={loading}
            className="bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-600 disabled:bg-gray-300 text-sm"
          >
            Summarize
          </button>
          <button
            onClick={() => generateSuggestion("expand")}
            disabled={loading}
            className="bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-600 disabled:bg-gray-300 text-sm"
          >
            Expand
          </button>
        </div>

        {loading && (
          <div className="text-center py-8">
            <div className="animate-spin inline-block w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full"></div>
            <p className="mt-2 text-sm text-gray-600">
              Generating suggestion...
            </p>
          </div>
        )}

        {suggestion && !loading && (
          <div className="mt-4">
            <p className="text-sm text-gray-600 font-medium mb-2">
              Suggestion:
            </p>
            <div className="bg-gray-50 border border-gray-300 rounded p-3 text-sm">
              {suggestion}
            </div>
            <div className="flex gap-2 mt-3">
              <button
                onClick={() => {
                  onApply(blockId, suggestion);
                  onClose();
                }}
                className="flex-1 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 text-sm"
              >
                Apply
              </button>
              <button
                onClick={() => setSuggestion("")}
                className="flex-1 bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400 text-sm"
              >
                Regenerate
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIAssistPanel;
