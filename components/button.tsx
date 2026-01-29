import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";
import type React from "react";

type ButtonSize = "sm" | "md" | "lg" | "xl";

const buttonSizeMap: Record<ButtonSize, string> = {
	sm: "py-2 px-4 text-sm",
	md: "py-2.5 px-5",
	lg: "py-3 px-6 text-lg",
	xl: "py-4 px-8 text-xl",
};

const squareSizeMap: Record<ButtonSize, string> = {
	sm: "w-8 h-8",
	md: "w-10 h-10",
	lg: "w-14 h-14",
	xl: "w-20 h-20",
};

const iconSizeMap: Record<ButtonSize, string> = {
	sm: "w-4 h-4",
	md: "w-5 h-5",
	lg: "w-7 h-7",
	xl: "w-10 h-10",
};

interface ButtonProps {
	to: string;
	children?: React.ReactNode;
	size?: ButtonSize;
	// Define any props if needed
}

export default function Button({
	to,
	children,
	size = "md",
	...props
}: ButtonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
	const { className, ...rest } = props;

	return (
		<Link href={to}>
			<button
				className={`${className} overflow-hidden group relative ${buttonSizeMap[size]} flex items-center uppercase justify-center text-foreground hover:text-accent-foreground cursor-pointer transition-colors duration-300`}
				{...rest}
			>
				<div className="absolute top-0 left-0 h-full w-0 inset-0 bg-accent transition-width duration-300 group-hover:w-full" />
				<div className="flex items-center gap-2.5 relative">
					<ArrowRight
						className={`${iconSizeMap[size]} absolute left-0 -translate-x-7.5 opacity-0 transition-all duration-400 group-hover:opacity-100 group-hover:translate-x-0`}
					/>
					<span className="flex-grow group-hover:translate-x-7.5 transition-all duration-300">
						{children}
					</span>
					<ArrowRight
						className={`${iconSizeMap[size]} group-hover:translate-x-7.5 group-hover:opacity-0 transition-all duration-400`}
					/>
				</div>
			</button>
		</Link>
	);
}

export function IconButton({
	to,
	icon: Icon,
	ariaLabel,
	size = "md",
	...props
}: {
	to: string;
	icon: LucideIcon;
	ariaLabel?: string;
	size?: ButtonSize;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
	const { className = "", ...rest } = props;

	return (
		<Link href={to}>
			<button
				aria-label={ariaLabel}
				className={`${className} overflow-hidden group relative ${squareSizeMap[size]} flex items-center justify-center text-foreground hover:text-accent-foreground cursor-pointer transition-colors duration-300`}
				{...rest}
			>
				<div className="absolute top-0 left-0 h-full w-0 inset-0 bg-accent transition-width duration-300 group-hover:w-full" />
				<div className="relative flex items-center justify-center w-full h-full">
					<Icon
						className={`${iconSizeMap[size]} absolute left-1/2 top-1/2 -translate-x-[150%] -translate-y-1/2 opacity-0 transition-all duration-400 group-hover:opacity-100 group-hover:-translate-x-1/2`}
					/>
					<Icon
						className={`${iconSizeMap[size]} transition-all duration-400 group-hover:translate-x-[150%] group-hover:opacity-0`}
					/>
				</div>
			</button>
		</Link>
	);
}
