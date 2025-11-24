"use client";
import { useEffect } from "react";

export default function ChatScript() {
  useEffect(() => {
    const loadScript = () => {
      const script = document.createElement("script");
      script.src = "https://chat.housecallpro.com/proChat.js";
      script.id = "housecall-pro-chat-bubble";
      script.type = "text/javascript";
      script.setAttribute("data-color", "#f2541b");
      script.setAttribute(
        "data-organization",
        "a976beae-f8e2-4b8f-911b-49c196f6c7c7"
      );
      script.async = true;
      script.style.zIndex = "9999999999999";
      document.body.appendChild(script);
    };

    setTimeout(loadScript, 3000); // Delay loading by 3 seconds
  }, []);

  return null;
}
