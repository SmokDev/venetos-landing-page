interface SectionProps {
	align?: "left" | "center" | "right";
	size?: "large" | "hero";
}

export default function Container({
	align = "center",
	size,
	...props
}: SectionProps & React.HTMLAttributes<HTMLDivElement>) {
	const { className = "", children, ...rest } = props;

	const itemsAlignMap = {
		left: "items-start",
		center: "items-center",
		right: "items-end",
	};

	const alignMap = {
		left: "text-left",
		center: "text-center",
		right: "text-right",
	};

	return (
		<div
			className={`${className}
			${
				size === "hero"
					? "xl:py-70 lg:py-60 md:py-50 py-40"
					: size === "large"
					? "lg:py-40 md:py-35 py-30"
					: "lg:py-20 md:py-15 py-10"
			}
			w-full lg:px-25 md:px-20 px-10 flex flex-col gap-5 lg:gap-10
			${alignMap[align]} 
			${itemsAlignMap[align]}
			`}
			{...rest}
		>
			{children}
		</div>
	);
}
