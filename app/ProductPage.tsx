"use client";

import React from "react";
import Header from "./components/ui/Landingpage/Header";
import Hero from "./components/ui/Landingpage/Hero";
import Body from "./components/ui/Landingpage/Body";
import Footer from "./components/ui/Landingpage/Footer";

const ProductPage = () => {
	return (
		<div className="min-h-screen flex flex-col bg-[#030014] text-white">
			<Header />
			<Hero />
			<div className="flex-grow">
				<Body />
			</div>
			<Footer />
		</div>
	);
};

export default ProductPage;
