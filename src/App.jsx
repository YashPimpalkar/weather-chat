// App.jsx (Main Component)
import { useState, useRef, useEffect } from "react";
import { ChatArea } from './ChatArea';
import { MessageInput } from './MessageInput';
import './App.css';
import { ChatHeader } from "./ChatHeader";

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [currentAgentMessage, setCurrentAgentMessage] = useState("");
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, currentAgentMessage]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);
    setCurrentAgentMessage("");

    try {
      const response = await fetch(
        "https://millions-screeching-vultur.mastra.cloud/api/agents/weatherAgent/stream",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-mastra-dev-playground": "true",
          },
          body: JSON.stringify({
            messages: [userMessage],
            runId: "weatherAgent",
            maxRetries: 2,
            maxSteps: 5,
            temperature: 0.5,
            topP: 1,
            runtimeContext: {},
            threadId: "vu1s2223002",
            resourceId: "weatherAgent",
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let accumulatedContent = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const events = chunk.split(/\}(?=[a-z]:)/).filter(Boolean);

        for (const event of events) {
          let formattedEvent = event;
          if (!event.startsWith("{")) {
            formattedEvent = "{" + event;
          }
          if (!formattedEvent.endsWith("}")) {
            formattedEvent += "}";
          }

          try {
            const data = JSON.parse(formattedEvent);

            if (data.finishReason) {
              // completion event, ignore
            } else if (data.toolCallId) {
              setCurrentAgentMessage("Checking weather data...");
            } else if (data.result && data.result.temperature) {
              // Structured weather result
              setMessages((prev) => [
                ...prev,
                { role: "agent", type: "weather", content: data.result },
              ]);
              accumulatedContent = "";
            } else if (typeof data === "string" || data["0"]) {
              // Text streaming event
              const textContent =
                typeof data === "string" ? data : Object.values(data).join("");
              accumulatedContent += textContent;
              setCurrentAgentMessage(accumulatedContent);
            }
          } catch (error) {
            accumulatedContent += formattedEvent;
            setCurrentAgentMessage(accumulatedContent);
            console.error("Error parsing JSON:", error, formattedEvent);
          }
        }
      }

      // Finalize plain text agent message
      if (accumulatedContent) {
        const agentMessage = {
          role: "agent",
          type: "text",
          content: accumulatedContent,
        };
        setMessages((prev) => [...prev, agentMessage]);
      }
    } catch (error) {
      console.error("Error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "agent",
          type: "text",
          content: "⚠️ Error fetching weather data. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
      setCurrentAgentMessage("");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const clearChat = () => {
    setMessages([]);
    setCurrentAgentMessage("");
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-blue-50 to-cyan-50">
      <ChatHeader onClearChat={clearChat} />
      
      <ChatArea 
        messages={messages} 
        currentAgentMessage={currentAgentMessage} 
        loading={loading} 
        chatEndRef={chatEndRef} 
      />
      
      <MessageInput 
        input={input} 
        setInput={setInput} 
        onSendMessage={sendMessage} 
        loading={loading} 
        onKeyDown={handleKeyDown} 
      />
    </div>
  );
}

export default App;