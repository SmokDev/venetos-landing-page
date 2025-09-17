import Button from "@/components/button";
import Container from "@/components/container";
import Title from "@/components/title";
import MiddleRow from "@/components/middle-row";
import Image from "next/image";
import Section, { SectionDivider } from "@/components/section";

export default function Menu() {
	return (
		<Section className="oxford">
			<SectionDivider align="center" />
			<Container align="center" size="large">
				<Title isHero>
					Nuestro
					<br />
					<span className="text-accent">Menú</span>
				</Title>
				<Button to="/menu">Ver Menú aqui</Button>
				<MiddleRow className="bg-base text-foreground ocre">
					<div className="flex">
						<Image
							src="/vegan-deep-pizza.webp"
							alt="Descripción"
							width={1200}
							height={960}
							layout="responsive"
							className="object-cover"
						/>
					</div>
					<Container align="left">
						<Title>
							Nueva
							<br />
							<span className="text-accent">vegan deep</span>
							<br />
							pizza
						</Title>
						<p className="text-lg">
							Masa dorada y ligera, cubierta con queso vegano cremoso que se
							derrite suavemente, vegetales frescos y un exquisito deep. Una
							opción deliciosa para disfrutar sin culpas.
						</p>
						<Button to="#domicilio">Ordena ya</Button>
					</Container>
				</MiddleRow>
			</Container>
		</Section>
	);
}
