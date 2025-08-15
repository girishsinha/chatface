"use client";
import React from "react";
import MessageBubble from "./MessageBubble";
import { useHistory } from "../context/ChatHistory";

const MessageList = ({ loading }) => {
  const chat = useHistory();
  const messages = chat.history;
  return (
    <div className="flex flex-col gap-1 overflow-y-scroll px-8 py-4 mb-20">
      {messages.map((msg, i) => (
        <MessageBubble key={i} message={msg.content} role={msg.role} />
      ))}
      {loading && <MessageBubble message={"Typing..."} role={"assistant"} />}
    </div>
  );
};

export default MessageList;
