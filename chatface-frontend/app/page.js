"use client";
import Image from "next/image";
import ChatWindow from "./components/ChatWindow";
import { use } from "react";


export default function Home() {

  return (

    // < ChatWindow />
    <div className="bg-[#F7F5F3] flex flex-col items-center justify-center min-h-screen flex-1">
      <h1 className="text-[#1DAA61] text-4xl font-bold">Welcome to ChatFace</h1>

      <p>Experience intelligent, engaging chats with AI personas you already love.</p>
    </div>

  );
}
