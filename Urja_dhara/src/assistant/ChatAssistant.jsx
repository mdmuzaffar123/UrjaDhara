import React, { useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = "AIzaSyDrvfxH_UzkAvdPs4TpKAq2MannpOBWJzo";

const genAI = new GoogleGenerativeAI(API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

const ChatAssistant = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = async () => {
    if (!input) return;

    const userMessage = { role: "user", text: input };
    setMessages([...messages, userMessage]);

    setInput("");

    try {
      const result = await model.generateContent(input);
      const response = await result.response.text();

      const botMessage = { role: "bot", text: response };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      {/* Chat Button */}
      <div
        style={styles.circle}
        onClick={() => setOpen(!open)}
      >
        💬
      </div>

      {/* Chat Window */}
      {open && (
        <div style={styles.chatBox}>
          <div style={styles.header}>AI Assistant</div>

          <div style={styles.messages}>
            {messages.map((msg, index) => (
              <div
                key={index}
                style={
                  msg.role === "user"
                    ? styles.userMsg
                    : styles.botMsg
                }
              >
                {msg.text}
              </div>
            ))}
          </div>

          <div style={styles.inputArea}>
            <input
              type="text"
              value={input}
              placeholder="Ask something..."
              onChange={(e) => setInput(e.target.value)}
              style={styles.input}
            />

            <button onClick={sendMessage} style={styles.button}>
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
};

const styles = {
  circle: {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    backgroundColor: "#4f46e5",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "24px",
    cursor: "pointer",
    boxShadow: "0px 4px 10px rgba(0,0,0,0.2)"
  },

  chatBox: {
    position: "fixed",
    bottom: "90px",
    right: "20px",
    width: "320px",
    height: "420px",
    background: "white",
    borderRadius: "10px",
    boxShadow: "0px 4px 15px rgba(0,0,0,0.2)",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden"
  },

  header: {
    background: "#4f46e5",
    color: "white",
    padding: "10px",
    textAlign: "center",
    fontWeight: "bold"
  },

  messages: {
    flex: 1,
    padding: "10px",
    overflowY: "auto",
    background: "#f5f5f5"
  },

  userMsg: {
    background: "#4f46e5",
    color: "white",
    padding: "8px",
    borderRadius: "6px",
    marginBottom: "8px",
    alignSelf: "flex-end",
    maxWidth: "80%"
  },

  botMsg: {
    background: "#e5e7eb",
    padding: "8px",
    borderRadius: "6px",
    marginBottom: "8px",
    alignSelf: "flex-start",
    maxWidth: "80%"
  },

  inputArea: {
    display: "flex",
    padding: "8px",
    borderTop: "1px solid #ddd"
  },

  input: {
    flex: 1,
    padding: "8px",
    borderRadius: "5px",
    border: "1px solid #ccc"
  },

  button: {
    marginLeft: "5px",
    padding: "8px 12px",
    background: "#4f46e5",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  }
};

export default ChatAssistant;