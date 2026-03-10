"use client";

import Button, { IconButton } from "@/components/button";
import Container from "@/components/container";
import Title from "@/components/title";
import MiddleRow from "@/components/middle-row";
import Image from "next/image";
import Section, { SectionDivider } from "@/components/section";

import { motion, useScroll, useTransform } from "motion/react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { useRef, useCallback, useState, useEffect } from "react";

export default function Menu() {
	const autoplayPlugin = useRef(
		Autoplay({ delay: 3000, stopOnInteraction: false }),
	);

	const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
		autoplayPlugin.current,
	]);
	const [selectedIndex, setSelectedIndex] = useState(0);
	const section = useRef(null);
	const { scrollYProgress: scrollYSectionEndProgress } = useScroll({
		target: section,
		offset: ["start end", "end start"],
	});

	const scrollTranslateProgress = useTransform(
		scrollYSectionEndProgress,
		[0, 0.4, 0.6, 1],
		[-70, 0, 0, 70],
	);

	const carouselItems = [
		{
			image: "/vegan-deep-pizza.webp",
			title: `Nueva
													<br />
													<span className="text-accent">Vegan deep</span>
													<br />
													pizza`,
			description:
				"Masa dorada y ligera, cubierta con queso vegano cremoso que se derrite suavemente, vegetales frescos y un exquisito deep. Una opción deliciosa para disfrutar sin culpas.",
		},
		{
			image: "/pizza_sharing.webp",
			title: `Original
													<br />
													<span className="text-accent">Italian</span>
													<br />
													pizza`,
			description:
				"Cubierta con salsa de tomate casera, queso mozzarella derretido y albahaca fresca. La auténtica experiencia italiana en cada bocado.",
		},
		{
			image: "/venetos-top.webp",
			title: `La segunda pizza
													<br />
													tiene un <span className="text-accent">50%</span>
													<br />
													<span className="text-accent">de descuento.</span>
													`,
			description:
				"Disfruta de nuestra promoción especial: al ordenar una pizza, la segunda te la llevas con un 50% de descuento. ¡El doble de sabor por menos!",
		},
	];

	const scrollPrev = useCallback(() => {
		if (emblaApi) emblaApi.scrollPrev();
	}, [emblaApi]);

	const scrollNext = useCallback(() => {
		if (emblaApi) emblaApi.scrollNext();
	}, [emblaApi]);

	const scrollTo = useCallback(
		(index: number) => {
			if (emblaApi) emblaApi.scrollTo(index);
		},
		[emblaApi],
	);

	useEffect(() => {
		if (!emblaApi) return;

		const onSelect = () => {
			setSelectedIndex(emblaApi.selectedScrollSnap());
		};

		emblaApi.on("select", onSelect);
		onSelect();

		return () => {
			emblaApi.off("select", onSelect);
		};
	}, [emblaApi]);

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
					<div id="menu-carrusel" ref={section} className="w-full">
						<div ref={emblaRef} className="overflow-hidden">
							<div className="flex">
								{carouselItems.map((item, index) => (
									<div
										key={index}
										className="flex-[0_0_100%] min-w-0 min-h-[650px]"
									>
										<MiddleRow className="h-full">
											<motion.div
												className="relative w-full h-full overflow-hidden"
												style={{ y: scrollTranslateProgress }}
											>
												<Image
													src={item.image}
													alt="Descripción"
													fill
													className="object-cover"
												/>
											</motion.div>
											<Container
												align="left"
												className="bg-base text-foreground ocre"
											>
												<Title>
													<div
														dangerouslySetInnerHTML={{ __html: item.title }}
													></div>
												</Title>
												<p className="text-lg">{item.description}</p>
												<Button to="#domicilio">Ordena ya</Button>
											</Container>
										</MiddleRow>
									</div>
								))}
							</div>
						</div>
					</div>
					<div className="flex items-start justify-end gap-5 w-full">
						<div className="flex gap-2.5">
							{carouselItems.map((_, index) => (
								<button
									key={index}
									type="button"
									onClick={() => scrollTo(index)}
									className={`w-1.5 h-1.5  transition-all duration-300 ${
										index === selectedIndex
											? "bg-accent w-7.5"
											: "bg-foreground"
									}`}
									aria-label={`Ir al slide ${index + 1}`}
								/>
							))}
						</div>
					</div>
				</Container>
			</Section>
		</div>
	);
}
