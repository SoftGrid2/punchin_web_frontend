"use client";

import { motion, MotionValue, useScroll, useTransform } from "framer-motion";
import {
	ComponentPropsWithoutRef,
	FC,
	ReactNode,
	useRef,
	Children,
} from "react";
import { cn } from "@/lib/utils";

export interface TextRevealProps extends ComponentPropsWithoutRef<"div"> {
	children: ReactNode;
}

export const TextReveal: FC<TextRevealProps> = ({ children, className }) => {
	const targetRef = useRef<HTMLDivElement | null>(null);
	const { scrollYProgress } = useScroll({
		target: targetRef,
		offset: ["start end", "end start"],
	});

	const childArray = Children.toArray(children);
	const total = childArray.length;

	return (
		<div ref={targetRef} className={cn("relative z-0 h-[200vh]", className)}>
			<div className="sticky top-0 mx-auto flex flex-col items-center justify-center h-screen px-4">
				{childArray.map((child, i) => {
					const start = i / total;
					const end = (i + 1) / total;
					return (
						<AnimatedBlock
							key={i}
							progress={scrollYProgress}
							range={[start, end]}>
							{child}
						</AnimatedBlock>
					);
				})}
			</div>
		</div>
	);
};

interface AnimatedBlockProps {
	children: ReactNode;
	progress: MotionValue<number>;
	range: [number, number];
}

const AnimatedBlock: FC<AnimatedBlockProps> = ({
	children,
	progress,
	range,
}) => {
	const opacity = useTransform(progress, range, [0, 1]);
	const translateY = useTransform(progress, range, [40, 0]);

	return (
		<motion.div style={{ opacity, y: translateY }} className="mb-6">
			{children}
		</motion.div>
	);
};
