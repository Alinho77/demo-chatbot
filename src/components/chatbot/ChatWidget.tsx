"use client";

import { useApp } from "@/context/AppContext";
import ChatBubbleButton from "./ChatBubbleButton";
import ChatWindow from "./ChatWindow";
import DemoArrow from "./DemoArrow";

export default function ChatWidget() {
  const { chatState } = useApp();

  return (
    <>
      <DemoArrow />
      <ChatBubbleButton />
      {chatState.isOpen && <ChatWindow />}
    </>
  );
}
