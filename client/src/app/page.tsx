"use client";

import styles from "./page.module.css";
import Body from "./Components/Body/Body";
import NavBar from "./Components/NavBar/NavBar";
import Footer from "./Components/Footer/Footer";
import { io, Socket } from "socket.io-client";
import { useEffect, useState } from "react";
import { useConnectionStore } from "@/store/store";

export default function Home() {
  const [socket, setSocket] = useState<Socket | null>(null);
  const setIsConnected = useConnectionStore((state) => state.setIsConnected);

  useEffect(() => {
    const s = io(process.env.NEXT_PUBLIC_SOCKET_URL!, {
      transports: ["websocket", "polling"],
    });

    setSocket(s);

    const onConnect = () => {
      setIsConnected(true);
    };

    const onDisconnect = () => {
      setIsConnected(false);
    };

    s.on("connect", onConnect);
    s.on("disconnect", onDisconnect);

    return () => {
      s.off("connect", onConnect);
      s.off("disconnect", onDisconnect);
      s.disconnect();
    };
  }, [setIsConnected]);

  return (
    <div className={styles.page}>
      <div className={styles.navBar}>
        <NavBar socket={socket} />
      </div>
      <div className={styles.body}>
        <Body socket={socket} />
      </div>
      <div className={styles.footer}>
        <Footer />
      </div>
    </div>
  );
}
