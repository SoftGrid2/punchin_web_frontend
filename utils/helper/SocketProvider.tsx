"use client";

import { useEffect } from "react";
import { useSocketStore } from "../store/useSocketStore";
import { useParams } from "next/navigation";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const SocketProvider = () => {
	const { socket } = useSocketStore();
	const params = useParams();
	const companyId = params?.companyId;

	useEffect(() => {
		if (!companyId) return;

		// ✅ Connect socket
		socket.connect();

		// ✅ Join company room when connected
		socket.emit("joinCompany", companyId);

		// ✅ Listen for WebSocket messages & show toast
		socket.on("newLeaveRequest", (data) => {
			toast.info(data.message, { position: "top-right" });
		});

		socket.on("leaveStatusUpdate", (data) => {
			if (data.message.includes("rejected")) {
				toast.error(data.message, { position: "top-right" });
			} else {
				toast.success(data.message, { position: "top-right" });
			}
		});

		socket.on("leaveCanceled", (data) => {
			toast.warn(data.message, { position: "top-right" });
		});

		socket.on("newNotification", (data) => {
			toast.info(`🔔 ${data.subject}: ${data.body}`, { position: "top-right" });
		});

		// ✅ Handle connection errors
		socket.on("connect_error", (err) => {
			console.error("Socket connection error:", err);
		});

		// ✅ Cleanup on unmount
		return () => {
			socket.emit("leaveCompany", companyId);
			socket.disconnect();
		};
	}, [companyId]);

	return null;
};

export default SocketProvider;
