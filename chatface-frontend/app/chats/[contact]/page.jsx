"use client";
import ChatWindow from "@/app/components/ChatWindow";
import React, { useState } from "react";
import { useEffect } from "react";
import { useHistory } from "@/app/context/ChatHistory";

const page = ({ params }) => {
  const resolvedParams = React.use(params);
  console.log(resolvedParams);
  // const [contact, setContact] = useState("");
  // useEffect(() => {
  //   const fetchParams = async () => {
  //     const resolvedParams = await params;
  //     setContact(resolvedParams.contact);
  //     console.log(resolvedParams);
  //   };
  //   if (contact) {
  //     return <ChatWindow contactName={contact} />;
  //   }
  //   fetchParams();
  // }, [params, contact]);
  return <ChatWindow contactName={resolvedParams.contact} />;
};

export default page;
