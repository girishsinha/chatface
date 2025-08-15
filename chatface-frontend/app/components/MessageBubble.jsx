"use client";
// import React from "react";

const MessageBubble = ({ message, role }) => {
  // console.log(message);
  return (
    <div
      className={`flex ${
        role == "user" ? "justify-end" : "justify-start"
      } mb-2 px-4`}
    >
      {role == "assistant" && (
        <svg
          viewBox="0 0 8 13"
          height="13"
          width="8"
          preserveAspectRatio="xMidYMid meet"
          className=""
          version="1.1"
          x="0px"
          y="0px"
          enableBackground="new 0 0 8 13"
        >
          <title>tail-in</title>
          <path
            opacity="0.13"
            fill="#0000000"
            d="M1.533,3.568L8,12.193V1H2.812 C1.042,1,0.474,2.156,1.533,3.568z"
          ></path>
          <path
            fill="#ffffff"
            d="M1.533,2.568L8,11.193V0L2.812,0C1.042,0,0.474,1.156,1.533,2.568z"
          ></path>
        </svg>
      )}
      <div
        className={`max-w-[50%] px-4 py-2 rounded-lg text-sm relative
          ${
            role == "user"
              ? "bg-[#DAFDD3]  rounded-tr-none"
              : " bg-white text-black  rounded-tl-none"
          }
        `}
      >
        <p>{message}</p>
        {/* <span className="absolute bottom-1 right-2 text-xs text-white/70 dark:text-gray-400">
          {message.time}
        </span> */}
      </div>
      {role == "user" && (
        <svg
          viewBox="0 0 8 13"
          height="13"
          width="8"
          preserveAspectRatio="xMidYMid meet"
          className=""
          version="1.1"
          x="0px"
          y="0px"
          enableBackground="new 0 0 8 13"
        >
          <title>tail-out</title>
          <path
            opacity="0.13"
            d="M5.188,1H0v11.193l6.467-8.625 C7.526,2.156,6.958,1,5.188,1z"
          ></path>
          <path
            fill="#DAFDD3"
            d="M5.188,0H0v11.193l6.467-8.625C7.526,1.156,6.958,0,5.188,0z"
          ></path>
        </svg>
      )}
    </div>
  );
};

export default MessageBubble;
