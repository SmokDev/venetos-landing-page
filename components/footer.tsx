import Mark from "./mark";
import { FacebookIcon, InstagramIcon } from "lucide-react";

export default function Footer() {
	return (
		<div className="position-relative h-100">
			<footer className="bg-base text-foreground py-20 flex flex-col items-center fixed bottom-[var(--header-height)] left-0 h-100 w-full -z-1">
				<Mark className="w-90 mx-auto mb-2" />
				<div className="flex gap-5 text-accent">
					<FacebookIcon className="w-5 h-5 cursor-pointer" />
					<InstagramIcon className="w-5 h-5 cursor-pointer" />
				</div>
			</footer>
		</div>
	);
}
