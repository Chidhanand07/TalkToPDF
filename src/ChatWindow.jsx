import React from "react";

const ChatWindow = ({ chatHistory }) => {
  console.log('chatHistory: ', chatHistory)
  return (
    <div
      style={{
        height: "50vh",
        overflowY: "auto",
        marginBottom: "10px",
        padding: "10px",
        backgroundColor:"rgba(255, 255, 255, 0.5)",
        borderRadius: "10px",
      }}
    >
      {chatHistory.map((msg, index) => (
        <div
          key={index}
          style={{
            textAlign: msg.isUser ? "right" : "left",
            marginBottom: "10px",
            padding: "10px",
            borderRadius: "10px",
            maxWidth: "60%",
            margin: msg.isUser ? "0 10px 0 auto" : "0 auto 0 10px",
            backgroundColor: msg.isUser ? "#d1ffd1" : "#f1f1f1",
            color:"#000"
          }}
        >
          <p>
            <strong>{msg.isUser ? "You" : "Bot"}:</strong> {msg.text}
          </p>
        </div>
      ))}
    </div>
  );
};

export default ChatWindow;
