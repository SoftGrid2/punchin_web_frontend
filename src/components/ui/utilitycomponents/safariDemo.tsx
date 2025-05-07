import { Safari } from "@/components/ui/magicui/safari";

export function SafariDemo() {
	return (
		<div className="relative w-full px-2 py-24">
			<Safari
				url="magicui.design"
				className="w-full sm:w-[90%] md:w-[100%] lg:w-[100%] xl:w-[100%] mx-auto h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px]"
				videoSrc="/p.mp4"
				
			/>
		</div>
	);
}
