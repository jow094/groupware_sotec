"use client";

import styles from "./NavBar.module.css";
import { useTapStore } from "@/store/store";
import clsx from "clsx";
import { Socket } from "socket.io-client";
interface NavBarProps {
  socket: Socket | null;
}

export default function NavBar({ socket }: NavBarProps) {
  const selectedTab = useTapStore((state) => state.selectedTab);
  const setSelectedTab = useTapStore((state) => state.setSelectedTab);

  return (
    <div className={styles.container}>
      <div className={styles.logo}>GROUPWARE</div>
      <div className={styles.menus}>
        <div
          className={clsx(
            styles.menu,
            selectedTab === "MENU1" && styles.active,
          )}
          onClick={() => setSelectedTab("MENU1")}
        >
          MENU1
        </div>
        <div
          className={clsx(
            styles.menu,
            selectedTab === "MENU2" && styles.active,
          )}
          onClick={() => setSelectedTab("MENU2")}
        >
          MENU2
        </div>
        <div
          className={clsx(
            styles.menu,
            selectedTab === "MENU3" && styles.active,
          )}
          onClick={() => setSelectedTab("MENU3")}
        >
          MENU3
        </div>
      </div>
      <div className={styles.profile}></div>
    </div>
  );
}
