"use client";
import React from "react";
import { useHistory } from "../context/ChatHistory";
// importing Icons
import { LuMessageSquarePlus } from "react-icons/lu";
import { LuMessageSquareText } from "react-icons/lu";
import { LuMessageCircleDashed } from "react-icons/lu";
import { LuUsers } from "react-icons/lu";
import { BsThreeDotsVertical } from "react-icons/bs";
import { IoDocumentOutline } from "react-icons/io5";
import { GoGear } from "react-icons/go";
import { IoIosSearch } from "react-icons/io";
import Link from "next/link";

const Sidebar = () => {
  const chat = useHistory();
  return (
    <>
      <div className="flex flex-col items-center justify-between bg-[#F7F5F3] w-16 border-r-1 border-[#E5E5E5]">
        <span className="flex flex-col justify-center gap-1 ">
          <div className="hover:bg-[#F6F5F4] text-2xl p-3 rounded-full cursor-pointer">
            <LuMessageSquareText />
          </div>
          <div className="hover:bg-[#F6F5F4] text-2xl p-3 rounded-full cursor-pointer">
            <IoDocumentOutline />
          </div>
          <div className="hover:bg-[#F6F5F4] text-2xl p-3 rounded-full cursor-pointer">
            <LuMessageCircleDashed />
          </div>
          <div className="hover:bg-[#F6F5F4] text-2xl p-3 rounded-full cursor-pointer">
            <LuUsers />
          </div>
        </span>
        <span className="flex flex-col justify-center gap-5 ">
          <div className="hover:bg-[#F6F5F4] text-2xl p-3 rounded-full cursor-pointer">
            <GoGear />
          </div>
          <div className="hover:bg-[#F6F5F4] text-2xl p-3 rounded-full cursor-pointer">
            <IoDocumentOutline />
          </div>
        </span>
      </div>
      <div className="w-[30%] bg-[#FFF] p-4 pt-none border-r-1 border-[#E5E5E5]">
        <div className="flex items-center justify-between">
          <h2 className="text-[#1DAA61] text-2xl font-bold cursor-default">
            ChatFace
          </h2>
          <span className="flex justify-center gap-5 ">
            <div className="hover:bg-[#F6F5F4] text-xl p-3 rounded-full cursor-pointer">
              <LuMessageSquarePlus />
            </div>
            <div className="hover:bg-[#F6F5F4] text-xl p-3 rounded-full cursor-pointer">
              <BsThreeDotsVertical />
            </div>
          </span>
        </div>
        <div className="m-2 px-2 flex items-center active:ring-2 ring-[#1DAA61] rounded-full bg-[#F6F5F4] border-[#F6F5F4] border-1 hover:border-[#E5E5E5]">
          <IoIosSearch className=" m-2" />
          <input
            type="text"
            placeholder="Search or start new chat"
            className="flex-1 outline-none p-2"
          />
        </div>
        {/* Add search bar and chat list here */}
        <ul className="flex flex-col gap-3 mt-4 overflow-y-scroll">
          <li>
            <Link
              href="/chats/hitesh"
              className={`flex items-center gap-3 p-2 cursor-pointer hover:bg-[#F6F5F4] focus:bg-[#F6F5F4] rounded-xl
            }`}
            >
              <img
                src="https://avatars.githubusercontent.com/u/11613311"
                alt="profile"
                className="w-11 h-11 border-1 border-[#E5E5E5] rounded-full"
              />
              <div className="flex flex-col justify-around">
                <h3 className="h-8 font-extralight">Hitesh Choudhary</h3>
                {/* <p className="text-[#626262] text-sm">
                  {chat && chat.history[history.length - 1]}
                </p> */}
              </div>
            </Link>
          </li>
          <li>
            <Link
              href="/chats/piyush"
              className={`flex items-center gap-3 p-2 cursor-pointer hover:bg-[#F6F5F4]  focus:bg-[#F6F5F4] rounded-xl
            }`}
            >
              <img
                src="https://avatars.githubusercontent.com/u/44976328?v=4"
                alt="profile"
                className="w-11 h-11 border-1 border-[#E5E5E5] rounded-full"
              />
              <div className="flex flex-col justify-between">
                <h3 className="h-8 font-extralight">Piyush garg </h3>
                {/* <p className="text-[#626262]">16:30</p> */}
              </div>
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Sidebar;
