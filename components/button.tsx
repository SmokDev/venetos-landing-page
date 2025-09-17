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
				className={`py-2.5 px-5 flex items-center justify-center gap-2.5 text-foreground hover:bg-accent hover:text-accent-foreground cursor-pointer ${className}`}
				{...rest}
			>
				<span className="flex-grow">{children}</span>
				<ArrowRight className="w-5 h-5" />
			</button>
		</Link>
	);
}
