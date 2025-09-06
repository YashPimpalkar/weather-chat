// StreamingMessage.jsx
export function StreamingMessage({ content, isLoading }) {
  if (!content && !isLoading) return null;

  return (
    <div className="flex justify-start">
      <div className="max-w-[75%] rounded-2xl p-4 shadow-sm bg-white text-gray-800 rounded-bl-none border border-gray-200">
        <div className="flex items-center mb-1">
          <span className="text-xs font-medium text-blue-600">
            Weather Agent
          </span>
          <span className="ml-2 w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
        </div>
        <div className="text-sm">
          {content || "Thinking..."}
        </div>
      </div>
    </div>
  );
}