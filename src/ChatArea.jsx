import React from "react";

export const ChatArea = ({ messages, currentAgentMessage, loading, chatEndRef }) => {
  return (
    <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6">
      {messages.map((msg, index) => (
        <div
          key={index}
          className={`${
            msg.role === "user"
              ? "text-right"
              : "text-left"
          }`}
        >
          {msg.role === "user" ? (
            <div className="inline-block bg-blue-600 text-white px-4 py-2 rounded-2xl shadow">
              {msg.content}
            </div>
          ) : msg.type === "text" ? (
            <div className="bg-white shadow-md rounded-xl p-4 text-gray-800 leading-relaxed">
              {msg.content}
            </div>
          ) : msg.type === "weather" ? (
            <div className="bg-white shadow-md rounded-xl p-4 text-gray-800 leading-relaxed">
              <h3 className="font-semibold text-lg mb-2">🌤 Weather Update</h3>
              <p>Temperature: {msg.content.temperature}°C</p>
              <p>Condition: {msg.content.condition}</p>
              <p>Humidity: {msg.content.humidity}%</p>
            </div>
          ) : null}
        </div>
      ))}

      {currentAgentMessage && (
        <div className="bg-white shadow-md rounded-xl p-4 text-gray-800 leading-relaxed animate-pulse">
          {currentAgentMessage}
        </div>
      )}

      {loading && !currentAgentMessage && (
        <div className="text-gray-500 italic">Thinking...</div>
      )}

      <div ref={chatEndRef} />
    </div>
  );
};
