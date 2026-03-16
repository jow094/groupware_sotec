import { create } from "zustand";
import { io, Socket } from "socket.io-client";

export type SocketStore = {
  socket: Socket | null;
  setSocket: (socket: Socket) => void;
}

export type ConnectionState = {
  isConnected: boolean;
  setIsConnected: (isConnected: boolean) => void;
};

export type TapState = {
  selectedTab: string;
  setSelectedTab: (tab: string) => void;
};

export const useSocketStore = create<SocketStore>((set) => ({
  socket: null,
  setSocket: (socket: Socket) => set({ socket: socket }),
}));

export const useConnectionStore = create<ConnectionState>((set) => ({
  isConnected: false,
  setIsConnected: (isConnected: boolean) => set({ isConnected: isConnected }),
}));

export const useTapStore = create<TapState>((set) => ({
  selectedTab: "MENU1",
  setSelectedTab: (tab: string) => set({ selectedTab: tab }),
}));

