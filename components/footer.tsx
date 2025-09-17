import Mark from "./mark";
import { FacebookIcon, InstagramIcon } from "lucide-react";

export default function Footer() {
	return (
		<footer className="bg-base text-foreground py-20 flex flex-col items-center gap-5">
			<Mark className="w-90 mx-auto mb-2" />
			<div className="flex gap-5 text-accent">
				<FacebookIcon className="w-5 h-5 cursor-pointer" />
				<InstagramIcon className="w-5 h-5 cursor-pointer" />
			</div>
		</footer>
	);
}
