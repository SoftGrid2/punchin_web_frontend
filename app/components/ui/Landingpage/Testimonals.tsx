import React from "react";
import { motion } from "framer-motion";
import { Marquee } from "@/components/ui/magicui/marquee"; // Import MagicUI's Marquee component
import Image from "next/image";

interface TestimonialCardProps {
	testimonial: string;
	name: string;
	position: string;
	image: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
	testimonial,
	name,
	position,
	image,
}) => {
	return (
		<motion.div
			className="bg-black/60 w-80 h-42 bg-opacity-30 backdrop-blur-lg p-6 shadow-lg rounded-lg mx-4"
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			exit={{ opacity: 0 }}
			transition={{ duration: 0.6 }}>
			<div className="flex flex-col items-center">
				<Image src={image} alt={name} className="w-6 h-6 rounded-full mb-4" />
				<h3 className="text-md font-semibold text-white">{name}</h3>
				<p className="text-white text-sm">{position}</p>
			</div>
			<p className="mt-4 text-white italic text-xs">"{testimonial}"</p>
		</motion.div>
	);
};

const testimonials = [
	{
		name: "John Doe",
		position: "CEO, Company A",
		testimonial: "This product has completely transformed our workflow!",
		image: "/images/john.jpg",
	},
	{
		name: "Jane Smith",
		position: "Manager, Company B",
		testimonial:
			"A must-have tool for any business looking to improve productivity.",
		image: "/images/jane.jpg",
	},
	{
		name: "Mark Johnson",
		position: "Lead Developer, Company C",
		testimonial: "Incredible features, excellent support, and easy to use.",
		image: "/images/mark.jpg",
	},
];

const InfiniteTestimonialSlider = () => {
	return (
		<div className="overflow-hidden p-12  relative w-full mx-auto backdrop-blur-3xl">
			{/* Use MagicUI's Marquee component */}
			<Marquee>
				<div className="flex space-x-4">
					{testimonials.map((testimonial, index) => (
						<TestimonialCard
							key={index}
							name={testimonial.name}
							position={testimonial.position}
							testimonial={testimonial.testimonial}
							image={testimonial.image}
						/>
					))}
				</div>
			</Marquee>
		</div>
	);
};

export default InfiniteTestimonialSlider;
