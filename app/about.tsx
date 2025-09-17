import Title from "@/components/title";
import Image from "next/image";
import Section, { SectionDivider } from "@/components/section";
import Container from "@/components/container";

export default function About() {
	return (
		<Section className="ocre text-center pb-[30vw]">
			<SectionDivider align="left" />
			<Container className="relative z-1 pb-0" size="large">
				<Title isHero className="mb-10">
					Quienes
					<br />
					<span className="text-accent">Somos</span>
				</Title>
				<Container className="orange max-w-4xl bg-base text-foreground">
					<p className="w-full max-w-4xl text-lg md:text-xl lg:text-2xl">
						Somos <span className="text-accent">Veneto’s Pizza</span>, una
						pizzería local en Nicolás Romero, Estado de México, dedicada a
						llevar la auténtica tradición italiana hasta tu mesa. Nuestro
						secreto está en el cuidado de cada detalle: utilizamos la biga, una
						técnica italiana de fermentación natural, y horneamos en piedra, lo
						que da como resultado pizzas con textura crujiente y un sabor
						inigualable.
						<br />
						<br />
						Cada bocado es una invitación a viajar a Italia, disfrutar de su
						esencia y compartir momentos únicos alrededor de la mesa.
					</p>
				</Container>
			</Container>
			<Image
				src="/venetos-peperoni-top-pizza.webp"
				alt="Description"
				layout="responsive"
				width={1920}
				height={1080}
				className="object-cover absolute bottom-0"
			/>
		</Section>
	);
}
