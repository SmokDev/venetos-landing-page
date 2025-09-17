import Button from "@/components/button";
import MiddleRow from "@/components/middle-row";
import Title from "@/components/title";
import Container from "@/components/container";
import Image from "next/image";
import { Phone } from "lucide-react";
import Section, { SectionDivider } from "@/components/section";

export default function Serv() {
	return (
		<Section className="bg-base text-foreground ocre">
			<SectionDivider align="left" />

			<MiddleRow>
				<Container size="large" align="center" className="h-full">
					<Title isHero>
						Servicio a<br />
						<span className="text-accent">Domicilio</span>
					</Title>
					<p className="text-xl text-center uppercase">
						Tu pizza favorita,{" "}
						<span className="text-accent">directo a tu puerta.</span>
					</p>
					<div className="flex flex-col justify-center gap-2.5">
						<p className="text-lg text-center">Encuentranos en:</p>
						<div className="flex justify-center gap-5">
							<Button to="" className="w-50 oxford bg-base">
								Rappi
							</Button>
							<Button to="" className="w-50 oxford bg-base">
								Uber eats
							</Button>
						</div>
					</div>
					<div className="flex flex-col justify-center">
						<p className="text-lg text-center bg-red">o llamanos al:</p>
						<p className="text-2xl text-center font-bold flex gap-5">
							<Phone className="text-accent" />
							123-456-7890
						</p>
					</div>
				</Container>
				<div className="flex h-full">
					<Image
						src="/box-polo.webp"
						alt="Descripción de la imagen"
						width={1200}
						height={960}
						className="object-cover w- h-full"
					/>
				</div>
			</MiddleRow>
		</Section>
	);
}
