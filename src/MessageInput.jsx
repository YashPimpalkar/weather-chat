// MessageInput.jsx
export function MessageInput({ 
  input, 
  setInput, 
  onSendMessage, 
  loading, 
  onKeyDown 
}) {
  return (
    <div className="p-4 border-t bg-white">
      <div className="flex items-end gap-2 max-w-4xl mx-auto">
        <div className="flex-1 bg-gray-100 rounded-2xl p-1 pl-4 border border-gray-200 focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100 transition-colors">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Ask about the weather in your location..."
            className="w-full bg-transparent border-none outline-none resize-none py-2 text-gray-800 placeholder-gray-500"
            rows="1"
            disabled={loading}
          />
        </div>
        <button
          onClick={onSendMessage}
          disabled={loading || !input.trim()}
          className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white p-3 rounded-xl hover:from-blue-700 hover:to-cyan-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>
      <div className="text-xs text-center text-gray-500 mt-2">
        Ask about weather conditions in any city worldwide
      </div>
    </div>
  );
}