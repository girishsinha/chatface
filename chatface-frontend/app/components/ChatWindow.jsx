"use client";
import React from "react";
import { useState } from "react";
import MessageInput from "./MessageInput";
import MessageList from "./MessageList";

// importing Icons
import { IoIosSearch } from "react-icons/io";
import { BsThreeDotsVertical } from "react-icons/bs";
import { MdOutlineVideocam } from "react-icons/md";
import { IoIosArrowDown } from "react-icons/io";

import { useHistory } from "../context/ChatHistory";

const ChatWindow = ({ contactName }) => {
  const [loading, setLoading] = useState(false);
  const chat = useHistory();

  return (
    <div className="flex flex-1 bg-[#FFF] flex-col ">
      <div className="flex items-center justify-between p-4 h-16 border-b-1 border-[#E5E5E5] shadow-sm">
        {contactName == "hitesh" ? (
          <h2>Hitesh Chaudary</h2>
        ) : (
          <h2>Piyush Garg</h2>
        )}
        <span className="flex justify-center gap-5 ">
          <div className="hover:bg-[#F6F5F4] text-2xl p-3 rounded-full cursor-pointer">
            <MdOutlineVideocam />
          </div>
          <div className="hover:bg-[#F6F5F4] text-2xl p-3 rounded-full cursor-pointer">
            <IoIosSearch />
          </div>
          <div className="hover:bg-[#F6F5F4] text-2xl p-3 rounded-full cursor-pointer">
            <BsThreeDotsVertical />
          </div>
        </span>
      </div>
      <div className="flex-1 p-4 overflow-y-scroll bg-[#F5F1EB] backgroundImage">
        <MessageList loading={loading} />
        {/* Message bubbles go here */}
        <MessageInput
          contactName={contactName}
          loading={loading}
          setLoading={setLoading}
        />
      </div>
    </div>
  );
};

export default ChatWindow;
