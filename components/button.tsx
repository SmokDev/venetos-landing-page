import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ButtonProps {
	to: string;
	children?: React.ReactNode;
	// Define any props if needed
}

export default function Button({
	to,
	children,
	...props
}: ButtonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
	const { className, ...rest } = props;

	return (
		<Link href={to}>
			<button
				className={`${className} overflow-hidden group relative py-2.5 px-5 flex items-center uppercase justify-center text-foreground hover:text-accent-foreground cursor-pointer transition-colors duration-300`}
				{...rest}
			>
				<div className="absolute top-0 left-0 h-full w-0 inset-0 bg-accent transition-width duration-300 group-hover:w-full" />
				<div className="flex items-center gap-2.5 relative">
					<ArrowRight className="w-5 h-5 absolute left-0 -translate-x-7.5 opacity-0 transition-all duration-400 group-hover:opacity-100 group-hover:translate-x-0" />
					<span className="flex-grow group-hover:translate-x-7.5 transition-all duration-300">
						{children}
					</span>
					<ArrowRight className="w-5 h-5 group-hover:translate-x-7.5 group-hover:opacity-0 transition-all duration-400" />
				</div>
			</button>
		</Link>
	);
}
