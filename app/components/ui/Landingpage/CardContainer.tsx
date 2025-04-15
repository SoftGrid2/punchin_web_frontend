// app/components/ui/Landingpage/CheckInCard.tsx

import Image from "next/image";
import {
	CardContainer,
	CardBody,
	CardItem,
} from "../../../../utils/effects/3d-card";

interface CheckInCardProps {
	title: string;
	description: string;
	image: string;
}

export default function CheckInCard({
	title,
	description,
	image,
}: CheckInCardProps) {
	return (
		<CardContainer>
			<CardBody className="bg-black/20 backdrop-blur-4xl h-[500px] rounded-xl text-white p-6 flex flex-col items-center">
				<CardItem translateZ={40} className="mb-4">
					<Image
						src={image}
						alt={title}
						width={150}
						height={150}
						className="rounded-lg mt-4"
					/>
				</CardItem>

				<CardItem
					translateZ={30}
					className="text-2xl  font-bold mb-2 text-center">
					{title}
				</CardItem>

				<CardItem
					translateZ={20}
					className="text-sm text-gray-300 text-center max-w-sm">
					{description}
				</CardItem>
			</CardBody>
		</CardContainer>
	);
}
