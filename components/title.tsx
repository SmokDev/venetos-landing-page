interface TitleProps {
	isHero?: boolean;
}

export default function Title({
	isHero,
	...props
}: TitleProps & React.HTMLAttributes<HTMLHeadingElement>) {
	const { className = "", ...rest } = props;
	return (
		<h1
			className={`font-bold uppercase ${
				isHero
					? "xl:text-8xl lg:text-7xl text-6xl"
					: "xl:text-6xl lg:text-5xl text-4xl"
			} ${className}`}
			{...rest}
		/>
	);
}
