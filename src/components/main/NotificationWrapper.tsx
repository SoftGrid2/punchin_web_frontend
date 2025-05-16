"use client";

import React, { useEffect, useState } from "react";
import NotificationSuccess from "./NotificationSuccess";
import { getUserFromCookie } from "utils/helper/getUserFromCookie";

const NotificationSuccessWrapper = () => {
	const [companyName, setCompanyName] = useState<string>("");

	useEffect(() => {
		const user = getUserFromCookie();
		if (user && user.companyName) {
			setCompanyName(user.companyName);
		}
	}, []);

	if (!companyName) {
		return <div className="text-center mt-20"></div>;
	}

	return <NotificationSuccess companyName={companyName} />;
};

export default NotificationSuccessWrapper;
