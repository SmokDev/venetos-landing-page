import Image from "next/image";
import Mark from "@/components/mark";
import Pattern from "@/components/pattern";
import Container from "@/components/container";
import Title from "@/components/title";
import MiddleRow from "@/components/middle-row";

export default function Start() {
	return (
		<div className="w-full flex flex-col items-center justify-center">
			<div className="relative w-full h-[calc(100vh-var(--header-height)-var(--body-padding))]">
				<div className="absolute inset-0 w-full h-full top-0 left-0">
					<Image
						className="w-full h-full"
						src="/venetos-top.webp"
						alt="Description"
						layout="fill"
						objectFit="cover"
					/>
				</div>
				<div className="absolute top-0 left-0 inset-0 w-full h-full flex flex-col items-center justify-center text-white text-center p-4">
					<div className="relative oxford bg-base flex items-center justify-center w-[700px] py-20 px-45">
						<Pattern
							cols={6}
							rows={2}
							className="top-0 right-0 absolute translate-y-[-50%]"
						/>
						<Mark className="w-full" />
						<Pattern
							cols={6}
							rows={2}
							className="bottom-0 left-0 absolute translate-y-[50%]"
						/>
					</div>
				</div>
			</div>
			<Container
				size="hero"
				align="left"
				className="ocre bg-base text-foreground"
			>
				<Title isHero>
					Siente el
					<br />
					sabor de <span className="text-accent">Italia</span>
					<br />
					en <span className="text-accent">cada rebanada</span>
				</Title>
			</Container>
			<MiddleRow className="bg-base text-foreground oxford">
				<div className="flex overflow-hidden h-full">
					<Image
						src="/pizza-en-horno.webp"
						alt="Description"
						objectFit="cover"
						layout="responsive"
						width={1200}
						height={960}
						className="object-cover"
					/>
				</div>
				<Container align="right" size="hero">
					<Title isHero>
						<span className="text-accent">
							pizzas
							<br />
							hechas <br />
						</span>
						con biga y <br />
						horno de piedra
					</Title>
				</Container>
			</MiddleRow>
		</div>
	);
}
