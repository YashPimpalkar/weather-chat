// MessageBubble.jsx
import { WeatherCard } from './WeatherCard';

export function MessageBubble({ message }) {
  if (message.type === "weather") {
    return <WeatherCard data={message.content} />;
  }

  return (
    <div
      className={`rounded-2xl p-4 shadow-sm ${
        message.role === "user"
          ? "bg-blue-600 text-white rounded-br-none"
          : "bg-white text-gray-800 rounded-bl-none border border-gray-200"
      }`}
    >
      <div className="flex items-center mb-1">
        <span
          className={`text-xs font-medium ${
            message.role === "user" ? "text-blue-100" : "text-blue-600"
          }`}
        >
          {message.role === "user" ? "You" : "Weather Agent"}
        </span>
      </div>
      <div className="text-sm">{message.content}</div>
    </div>
  );
}