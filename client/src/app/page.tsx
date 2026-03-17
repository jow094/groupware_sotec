"use client";

import { io, Socket } from "socket.io-client";
import { useEffect, useState } from "react";
import { useConnectionStore } from "@/Store/store";
import mockData from "../Data/mockData";
import Sidebar from "./Components/Sidebar";
import Header from "./Components/Header";
import { StatCards } from "./Components/StatCards";
import NoticeBoard from "./Components/NoticeBoard";
import ApprovalBox from "./Components/ApprovalBox";
import { Schedule } from "./Components/Schedule";
import { Messages } from "./Components/Messages";

export default function Home() {
  const [socket, setSocket] = useState<Socket | null>(null);
  const { setIsConnected } = useConnectionStore();
  const [activeNav, setActiveNav] = useState(0);
  const { notices, initialApprovals, messages, schedule, stats } = mockData;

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
    <div className="app-layout">
      <Sidebar active={activeNav} onSelect={setActiveNav} />

      <main className="app-main">
        <Header
          name="햄이다 ㅎ2ㅎ2"
          scheduleCount={schedule.length}
          notifCount={5}
        />

        <StatCards stats={stats} />

        <div className="grid-2col" style={{ marginBottom: 16 }}>
          <NoticeBoard notices={notices} />
          <ApprovalBox initialData={initialApprovals} />
        </div>

        <div className="grid-2col">
          <Schedule schedule={schedule} />
          <Messages messages={messages} />
        </div>
      </main>
    </div>
  );
}
