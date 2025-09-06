import React from "react";
import { Trash2 } from "lucide-react";

export const ChatHeader = ({ onClearChat }) => {
  return (
    <div className="bg-white shadow flex justify-between items-center px-6 py-3 border-b">
      <h1 className="text-xl font-semibold text-gray-800">AI Assistant</h1>
      <button
        onClick={onClearChat}
        className="flex items-center gap-2 text-gray-600 hover:text-red-600"
      >
        <Trash2 size={18} /> Clear
      </button>
    </div>
  );
};
