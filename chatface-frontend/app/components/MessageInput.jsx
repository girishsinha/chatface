"use client";
import React from "react";
import { useState } from "react";

// importing Icons
import { FaPlus } from "react-icons/fa6";
import { MdOutlineMicNone } from "react-icons/md";
import { PiStickerDuotone } from "react-icons/pi";
import { IoSend } from "react-icons/io5";
import { useHistory } from "../context/ChatHistory";

const MessageInput = ({ loading, setLoading, contactName }) => {
  const [message, setMessage] = useState("");
  const chat = useHistory();

  const fetchData = async (data) => {
    setLoading(true);
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_serverURL}/api/chat/${contactName}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      if (!response.ok) {
        setLoading(false);
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const result = await response.json();
      console.log(result);
      chat.setChatHistory({
        role: "assistant",
        content: result.reply,
      });
      setLoading(false);
      return result.reply;
    } catch (error) {
      setLoading(false);
      console.error("Error in postJSON:", error);
      return { error: error.message };
    }
  };
  const sendMessage = async () => {
    if (message) {
      await chat.setChatHistory({ role: "user", content: message });
      fetchData(chat.history);
      setMessage("");
    }
  };

  return (
    <div className="flex items-center p-2 mb-3 bg-[#fff] border-t-1 border-[#E5E5E5] fixed bottom-0 min-h-15 rounded-full w-3/5 shadow-md">
      <span className="flex justify-center">
        <div className="hover:bg-[#F6F5F4] text-xl p-2 rounded-full cursor-pointer">
          <FaPlus />
        </div>
        <div className="hover:bg-[#F6F5F4] text-xl p-2 rounded-full cursor-pointer">
          <PiStickerDuotone />
        </div>
      </span>
      <textarea
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="flex-1 p-2 max-h-25 h-10 outline-none "
        placeholder="Type a message"
      />
      <button onClick={sendMessage} disabled={loading} className="ml-2">
        <div className="bg-[#1DAA61] text-white text-xl p-3 rounded-full cursor-pointer">
          <IoSend />
        </div>
      </button>
    </div>
  );
};

export default MessageInput;
