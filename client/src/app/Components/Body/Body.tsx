"use client";

import { useTapStore } from "@/Store/store";
import styles from "./Body.module.css";
import Chat from "./Chatting/Chatting";
import { Socket } from "socket.io-client";
interface BodyProps {
  socket: Socket | null;
}

export default function Body({ socket }: BodyProps) {
  const selectedTab = useTapStore((state) => state.selectedTab);

  return (
    <div className={styles.container}>
      <div className={styles.bodyWrapper}>
        <div className={styles.chat}>
          <Chat socket={socket} />
        </div>
        <div className={styles.content}>
          <div className={styles.article}></div>
        </div>
      </div>
    </div>
  );
}
