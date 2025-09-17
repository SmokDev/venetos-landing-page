import Pattern from "./pattern";

export default function Section(props: React.HTMLAttributes<HTMLDivElement>) {
	const { className = "", children, ...rest } = props;
	return (
		<section
			className={`w-full relative flex flex-col bg-base text-foreground ${className}`}
			{...rest}
		>
			{children}
		</section>
	);
}

export function SectionDivider({
	align = "center",
}: {
	align: "left" | "center" | "right";
}) {
	const alignmentClasses = {
		left: "justify-start",
		center: "justify-center",
		right: "justify-end",
	};

	return (
		<div
			className={`w-full ${alignmentClasses[align]} flex absolute top-0 translate-y-[-50%]`}
		>
			<Pattern rows={2} cols={12} />
		</div>
	);
}
