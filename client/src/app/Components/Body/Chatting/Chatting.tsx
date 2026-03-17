"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Chatting.module.css";
import clsx from "clsx";
import { Socket } from "socket.io-client";
import { insertChat } from "../../../../../services/chatServices";
import { parseDateToKoreanArray } from "../../../../../utils/dateTime";
import {
  CaretRightIcon,
  CaretLeftIcon,
  PaperPlaneRightIcon,
} from "@phosphor-icons/react";
import { Chat } from "../../../../../types/Chat";
import { useConnectionStore, useTapStore } from "@/Store/store";
import LoadingSpinner from "../../Util/LoadingSpinner";

interface ChattingProps {
  socket: Socket | null;
}

export default function Chatting({ socket }: ChattingProps) {
  const [isChatBodyExtended, setIsChatBodyExtended] = useState<boolean>(true);
  const [isExtendedCompletely, setIsExtendedCompletely] =
    useState<boolean>(true);
  const [chats, setChats] = useState<Chat[]>([]);
  const [inputValue, setInputValue] = useState<string>("");
  const chatsEndRef = useRef<HTMLDivElement | null>(null);
  const chatsContainerRef = useRef<HTMLDivElement | null>(null);
  const [autoScroll, setAutoScroll] = useState(true);
  const isConnected = useConnectionStore((state) => state.isConnected);

  const toggleChatVisible = () => {
    setIsChatBodyExtended((prev) => {
      const next = !prev;

      if (next) {
        setTimeout(() => {
          setIsExtendedCompletely(true);
        }, 100);
      } else {
        setIsExtendedCompletely(false);
      }

      return next;
    });
  };

  const socketIdToGuestNumber = (socketId: string) => {
    let hash = 0;

    for (let i = 0; i < socketId.length; i++) {
      hash = (hash * 31 + socketId.charCodeAt(i)) >>> 0;
    }

    return ((hash % 90000000) + 10000000).toString();
  };

  const executeSendChat = () => {
    if (!socket || !socket.id) {
      return;
    }
    if (inputValue.trim()) {
      insertChat(
        2,
        "GUEST_" + socketIdToGuestNumber(socket.id),
        "GUEST_" + socketIdToGuestNumber(socket.id),
        inputValue,
      );
    }
    setInputValue("");
  };

  const addChat = (newMsg: Chat) => {
    setChats((prev) => {
      const updated = [...prev, { ...newMsg, showTime: false }];

      const len = updated.length;
      if (len >= 2) {
        const lastDateStr = updated[len - 1].dateTime;
        const secondLastDateStr = updated[len - 2].dateTime;

        if (!lastDateStr || !secondLastDateStr) {
          // dateTime이 없으면 그냥 마지막 메시지 showTime true
          updated[len - 1].showTime = true;
          return updated;
        }

        const last = new Date(lastDateStr);
        const secondLast = new Date(secondLastDateStr);

        const lastStr = `${last.getHours()}:${last.getMinutes()}`;
        const secondLastStr = `${secondLast.getHours()}:${secondLast.getMinutes()}`;

        if (lastStr === secondLastStr) {
          updated[len - 2].showTime = false;
          updated[len - 1].showTime = true;
        } else {
          updated[len - 1].showTime = true;
        }
      } else {
        updated[0].showTime = true; // 첫 메시지는 항상 true
      }

      return updated;
    });
  };

  useEffect(() => {
    const container = chatsContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = container;
      const isAtBottom = scrollHeight - scrollTop - clientHeight < 100;
      setAutoScroll(isAtBottom);
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (autoScroll && chatsEndRef.current) {
      chatsEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chats, autoScroll]);

  useEffect(() => {
    if (!socket) return;

    const handleChat = (msg: Chat) => {
      addChat(msg);
    };

    socket.on("chat", handleChat);

    // 컴포넌트 언마운트 시 이벤트 제거
    return () => {
      socket.off("chat", handleChat);
    };
  }, [socket]);

  return (
    <div className={styles.container}>
      <div className={clsx(styles.body, !isChatBodyExtended && "row-shrunk")}>
        <div
          ref={chatsContainerRef}
          className={clsx(styles.chats, !isExtendedCompletely && "none")}
        >
          {isConnected ? (
            chats.map((chat) => {
              return (
                <div key={chat.chatKey} className={styles.chatBox}>
                  <div className={styles.chat}>
                    <span className={styles.sender}>{chat.userId} :</span>
                    &nbsp;
                    {chat.chatContent}
                  </div>
                  {chat.showTime && (
                    <div className={styles.time}>
                      {parseDateToKoreanArray(chat.dateTime, [3, 4])}
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <LoadingSpinner width={60} />
          )}
          <div ref={chatsEndRef} />
        </div>
        <div className={clsx(styles.input, !isExtendedCompletely && "none")}>
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                executeSendChat();
              }
            }}
            disabled={isConnected ? false : true}
            placeholder={isConnected ? undefined : "서버에 연결 중입니다."}
          />
          <div
            className={clsx(styles.sendButton, "button")}
            onClick={executeSendChat}
          >
            <PaperPlaneRightIcon size={20} weight="bold" color="white" />
          </div>
        </div>
      </div>
      <div
        className={clsx(styles.sideButton, "button")}
        onClick={toggleChatVisible}
      >
        {isChatBodyExtended ? (
          <CaretLeftIcon weight="bold" />
        ) : (
          <CaretRightIcon weight="bold" />
        )}
      </div>
    </div>
  );
}
