import { io } from "socket.io-client";

const SOCKET_URL = "http://localhost:5000"; // Change this to your backend URL if deployed

const socket = io(SOCKET_URL, {
	withCredentials: true,
});

export default socket;
