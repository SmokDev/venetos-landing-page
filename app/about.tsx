"use client";

import Title from "@/components/title";
import Image from "next/image";
import Section, { SectionDivider } from "@/components/section";
import Container from "@/components/container";

import { useRef } from "react";

import { motion, useScroll, useTransform } from "motion/react";
import { Play } from "lucide-react";

export default function About() {
	const image = useRef(null);

	const { scrollYProgress } = useScroll({
		target: image,
		offset: ["start end", "end start"],
	});

	const scrollImageTranslateProgress = useTransform(
		scrollYProgress,
		[0, 1],
		[-300, 300],
	);

	const scrollImageScaleProgress = useTransform(
		scrollYProgress,
		[0, 0.5],
		[0.85, 1],
	);

	const scrollImageInvertScaleProgress = useTransform(
		scrollYProgress,
		[0, 0.5],
		[1.1, 1],
	);

	const section = useRef(null);
	const { scrollYProgress: scrollYSectionEndProgress } = useScroll({
		target: section,
		offset: ["end end", "end start"],
	});

	const scrollTranslateProgress = useTransform(
		scrollYSectionEndProgress,
		[0, 1],
		[0, 200],
	);

	return (
		<motion.div
			ref={section}
			className="w-full"
			style={{ y: scrollTranslateProgress }}
		>
			<Section className="ocre text-center">
				<SectionDivider align="left" />
				<Container className="relative z-1 pb-0" size="large">
					<motion.div
						initial={{ scale: 0.9, opacity: 0 }}
						whileInView={{ scale: 1, opacity: 1 }}
						transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
					>
						<Title isHero className="">
							¿Quiénes
							<br />
							<span className="text-accent">Somos?</span>
						</Title>
					</motion.div>
					<p className="w-full max-w-4xl text-lg md:text-xl lg:text-2xl">
						Somos <span className="text-accent">Veneto’s Pizza</span>, una
						pizzería local en Nicolás Romero, Estado de México, dedicada a
						llevar la auténtica tradición italiana hasta tu mesa.
					</p>
				</Container>
				<div ref={image} className="w-full">
					<div className="w-full h-auto overflow-hidden">
						<motion.div
							style={{
								y: scrollImageTranslateProgress,
								scale: scrollImageScaleProgress,
							}}
							className=" w-full h-auto overflow-hidden"
						>
							<motion.div
								id="video-about"
								style={{
									scale: scrollImageInvertScaleProgress,
								}}
								className="relative w-full h-auto"
							>
								<div className="absolute inset-0 flex items-center justify-center z-10 ">
									<button
										type="button"
										aria-label="Reproducir video"
										className="w-30 h-30 rounded-full oxford cursor-pointer bg-base text-foreground flex items-center justify-center shadow-md"
									>
										<Play size={60} />
									</button>
								</div>
								<Image
									src="/venetos-peperoni-top-pizza.webp"
									alt="Description"
									layout="responsive"
									width={1920}
									height={1080}
									className="object-cover"
								/>
							</motion.div>
						</motion.div>
					</div>
				</div>
			</Section>
		</motion.div>
	);
}
