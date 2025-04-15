// store/socketStore.ts
import { create } from "zustand";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000", {
	withCredentials: true,
	transports: ["websocket"],
});

interface SocketState {
	socket: typeof socket;
}

export const useSocketStore = create<SocketState>(() => ({
	socket,
}));
