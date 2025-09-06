import React from "react";
import { Send } from "lucide-react";

export const MessageInput = ({ input, setInput, onSendMessage, loading, onKeyDown }) => {
  return (
    <div className="border-t bg-white px-4 py-3 flex items-center gap-2">
      <textarea
        className="flex-1 resize-none border rounded-xl px-3 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Type your message..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={onKeyDown}
        rows={1}
        disabled={loading}
      />
      <button
        onClick={onSendMessage}
        disabled={loading}
        className="bg-blue-600 hover:bg-blue-700 text-white rounded-full p-2 shadow"
      >
        <Send size={20} />
      </button>
    </div>
  );
};
