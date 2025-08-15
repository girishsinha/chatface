"use client";
import { createContext, useContext, useState, useEffect } from "react";

const ChatContext = createContext();

export const useHistory = () => useContext(ChatContext);

export const HistoryProvider = ({ children }) => {
  const [history, setHistory] = useState([]);
  useEffect(() => {
    let chatHistrory = localStorage.getItem("history");
    if (!chatHistrory) {
      chatHistrory = "[]";
      localStorage.setItem("history", chatHistrory);
    }
  }, []);
  const setChatHistory = (chat) => {
    history.push(chat);

    if (history.length > 25) {
      history.shift();
    }
    localStorage.setItem("history", JSON.stringify(history));
    setHistory(JSON.parse(localStorage.getItem("history")));
  };

  return (
    <ChatContext.Provider value={{ history, setChatHistory }}>
      {children}
    </ChatContext.Provider>
  );
};
// "use client";
// import { createContext, useContext, useState, useEffect } from "react";

// const ChatContext = createContext();

// export const useHistory = () => useContext(ChatContext);

// export const HistoryProvider = ({ children }) => {
//   const [history, setHistory] = useState([]);

//   useEffect(() => {
//     // This runs only in the browser
//     let chatHistory = localStorage.getItem("history");
//     if (!chatHistory) {
//       chatHistory = "[]";
//       localStorage.setItem("history", chatHistory);
//     }
//     setHistory(JSON.parse(chatHistory));
//   }, []);

//   const setChatHistory = (chat) => {
//     const updatedHistory = [...history, chat];
//     if (updatedHistory.length > 25) {
//       updatedHistory.shift();
//     }
//     localStorage.setItem("history", JSON.stringify(updatedHistory));
//     setHistory(updatedHistory);
//   };

//   return (
//     <ChatContext.Provider value={{ history, setChatHistory }}>
//       {children}
//     </ChatContext.Provider>
//   );
// };
