"use client";

import Button from "@/components/button";
import MiddleRow from "@/components/middle-row";
import Title from "@/components/title";
import Container from "@/components/container";
import Image from "next/image";
import { Phone } from "lucide-react";
import Section, { SectionDivider } from "@/components/section";

import { motion, useScroll, useTransform } from "motion/react";
import { use, useRef } from "react";

export default function Serv() {
	const section = useRef(null);
	const { scrollYProgress: scrollYSectionEndProgress } = useScroll({
		target: section,
		offset: ["start end", "end start"],
	});

	const scrollTranslateProgress = useTransform(
		scrollYSectionEndProgress,
		[0, 1],
		[-150, 150],
	);
	return (
		<div ref={section} className="w-full">
			<Section className="bg-base text-foreground oxford">
				<SectionDivider align="left" />

				<MiddleRow className="bg-base text-foreground ocre h-[calc(100vh-var(--header-height))]">
					<Container size="large" align="center" className="h-full">
						<motion.div
							initial={{ scale: 0.9, opacity: 0 }}
							whileInView={{ scale: 1, opacity: 1 }}
							transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
						>
							<Title isHero>
								Servicio a<br />
								<span className="text-accent">Domicilio</span>
							</Title>
						</motion.div>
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
					<div className="flex h-full overflow-hidden">
						<motion.div
							className="flex w-full h-full "
							style={{ y: scrollTranslateProgress }}
						>
							<Image
								src="/box-polo.webp"
								alt="Descripción de la imagen"
								width={1200}
								height={960}
								className="object-cover w-full h-full"
							/>
						</motion.div>
					</div>
				</MiddleRow>
			</Section>
		</div>
	);
}
