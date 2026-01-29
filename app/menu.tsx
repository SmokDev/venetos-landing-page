"use client";

import Button from "@/components/button";
import Container from "@/components/container";
import Title from "@/components/title";
import MiddleRow from "@/components/middle-row";
import Image from "next/image";
import Section, { SectionDivider } from "@/components/section";

import { motion, useScroll, useTransform } from "motion/react";

import { useRef } from "react";

export default function Menu() {
	const section = useRef(null);
	const { scrollYProgress: scrollYSectionEndProgress } = useScroll({
		target: section,
		offset: ["start end", "end start"],
	});

	const scrollTranslateProgress = useTransform(
		scrollYSectionEndProgress,
		[0, 1],
		[-70, 70],
	);
	return (
		<div className="w-full">
			<Section className="oxford">
				<SectionDivider align="center" />
				<Container align="center" size="large">
					<Container align="center">
						<motion.div
							initial={{ scale: 0.9, opacity: 0 }}
							whileInView={{ scale: 1, opacity: 1 }}
							transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
						>
							<Title isHero>
								Nuestro
								<br />
								<span className="text-accent">Menú</span>
							</Title>
						</motion.div>

						<Button to="/menu">Ver Menú aqui</Button>
					</Container>
					<div ref={section} className="w-full">
						<MiddleRow className="overflow-hidden">
							<motion.div
								className="flex"
								style={{ y: scrollTranslateProgress }}
							>
								<Image
									src="/vegan-deep-pizza.webp"
									alt="Descripción"
									width={1200}
									height={960}
									layout="responsive"
									className="object-cover"
								/>
							</motion.div>
							<Container align="left" className="bg-base text-foreground ocre">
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
					</div>
				</Container>
			</Section>
		</div>
	);
}
