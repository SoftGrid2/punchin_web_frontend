// store/socketStore.ts
import { create } from "zustand";
import { io } from "socket.io-client";

const socket = io("https://www.punchin.cloud", {
	withCredentials: true,
	transports: ["websocket"],
});

interface SocketState {
	socket: typeof socket;
}

export const useSocketStore = create<SocketState>(() => ({
	socket,
}));
