interface MiddleRowProps {
	children: [React.ReactNode, React.ReactNode];
}

export default function MiddleRow({
	children,
	...props
}: MiddleRowProps & React.HTMLAttributes<HTMLDivElement>) {
	const { className = "", ...rest } = props;
	return (
		<div
			className={`w-full flex items-stretch flex-wrap justify-center [&>*]:h-auto [&>*]:xl:w-1/2 [&>*]:w-full ${className}`}
			{...rest}
		>
			{children}
		</div>
	);
}
