"use client";

import Image from "next/image";
import Mark from "@/components/mark";
import Pattern from "@/components/pattern";
import Container from "@/components/container";
import Title from "@/components/title";
import MiddleRow from "@/components/middle-row";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export default function Start() {
	const start = useRef(null);
	const { scrollYProgress: scrollYStart } = useScroll({
		target: start,
		offset: ["start", "end start"],
	});

	const scrollStartBoxScaleProgress = useTransform(
		scrollYStart,
		[0, 0.5],
		[1, 1.3],
	);

	const scrollStartBGScaleProgress = useTransform(
		scrollYStart,
		[0, 0.5],
		[1, 1.15],
	);

	const scrollHeroTranslateProgress = useTransform(
		scrollYStart,
		[0, 0.5, 0.75],
		[-200, 0, -200],
	);

	const scrollImageTranslateProgress = useTransform(
		scrollYStart,
		[0.5, 1],
		[-200, 200],
	);

	const scrollTextTranslateProgress = useTransform(
		scrollYStart,
		[0.5, 1],
		[-100, 100],
	);

	const { scrollYProgress: scrollYSectionEndProgress } = useScroll({
		target: start,
		offset: ["end end", "end start"],
	});

	const scrollTranslateProgress = useTransform(
		scrollYSectionEndProgress,
		[0, 1],
		[0, 200],
	);

	return (
		<motion.div
			ref={start}
			className="w-full relative flex flex-col"
			style={{ y: scrollTranslateProgress }}
		>
			<div className="h-[calc(calc(100vh-var(--header-height))*2)] w-full sticky top-[var(--body-padding)] overflow-hidden">
				<div className="absolute w-full h-[calc(100vh-var(--header-height))]">
					<motion.div
						className="relative inset-0 w-full h-full top-0 left-0"
						style={{ scale: scrollStartBGScaleProgress }}
					>
						<Image
							className="w-full h-full"
							src="/venetos-top.webp"
							alt="Description"
							layout="fill"
							objectFit="cover"
						/>
					</motion.div>
					<div className="absolute top-0 left-0 inset-0 w-full h-full flex flex-col items-center justify-center text-white text-center p-4">
						<div className="relative oxford bg-base flex items-center justify-center w-[700px] py-20 px-45">
							<motion.div
								className="absolute inset-0 w-full h-full bg-base"
								style={{
									scale: scrollStartBoxScaleProgress,
								}}
							>
								<div className="top-0 right-0 absolute translate-y-[-50%]">
									<Pattern cols={6} rows={2} />
								</div>
								<div className="bottom-0 left-0 absolute translate-y-[50%]">
									<Pattern cols={6} rows={2} />
								</div>
							</motion.div>

							<Mark className="w-full relative" />
						</div>
					</div>
				</div>
			</div>

			<Container
				size="hero"
				align="left"
				className="ocre h-[calc(100vh-var(--header-height))] justify-center bg-base text-foreground sticky top-0 "
			>
				<Title isHero>
					<motion.span
						className="block"
						style={{ y: scrollHeroTranslateProgress }}
						initial={{ scale: 0.9, opacity: 0 }}
						whileInView={{ scale: 1, opacity: 1 }}
						transition={{ duration: 0.7, ease: "easeOut" }}
					>
						Siente el
						<br />
						sabor de <span className="text-accent">Italia</span>
						<br />
						en <span className="text-accent">cada rebanada</span>
					</motion.span>
				</Title>
			</Container>
			<MiddleRow className="bg-base text-foreground oxford sticky top-0 h-[calc(100vh-var(--header-height))]">
				<div className="flex overflow-hidden h-full">
					<motion.div
						className="relative w-full h-full"
						style={{ y: scrollImageTranslateProgress }}
					>
						<Image
							src="/pizza-en-horno.webp"
							alt="Description"
							objectFit="cover"
							layout="responsive"
							width={1200}
							height={960}
							className="object-cover"
						/>
					</motion.div>
				</div>
				<Container align="right" className="h-full flex justify-center">
					<Title isHero>
						<motion.div
							style={{ y: scrollTextTranslateProgress }}
							initial={{ scale: 0.9, opacity: 0 }}
							whileInView={{ scale: 1, opacity: 1 }}
							transition={{ duration: 0.7, ease: "easeOut" }}
						>
							<span className="text-accent">
								pizzas
								<br />
								hechas <br />
							</span>
							con biga y <br />
							horno de piedra
						</motion.div>
					</Title>
				</Container>
			</MiddleRow>
		</motion.div>
	);
}
