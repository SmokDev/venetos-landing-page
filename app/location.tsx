"use client";
import Container from "@/components/container";
import Title from "@/components/title";
import { MapPinIcon } from "lucide-react";
import Section, { SectionDivider } from "@/components/section";
import { motion } from "motion/react";

export default function Location() {
	return (
		<Section className="w-full flex flex-col items-center justify-center oxford">
			<SectionDivider align="right" />
			<Container align="center" size="large">
				<motion.div
					initial={{ scale: 0.9, opacity: 0 }}
					whileInView={{ scale: 1, opacity: 1 }}
					transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
				>
					<Title isHero>
						Donde nos
						<br />
						<span className="text-accent">ubicamos </span>
					</Title>
				</motion.div>
				<MapPinIcon className="text-accent" size={60} strokeWidth={1} />
				<p className="text-xl text-center max-w-xl">
					Carretera Progreso Industrial, El gavillero (a un costado de la
					gasolinera), Nicolas Romero, Estado de México, México.
				</p>
			</Container>
			<iframe
				src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60128.617622565274!2d-99.41315885136717!3d19.625647400000005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d219c515e4f7bf%3A0xee1ffa741f288c3!2sVeneto&#39;s!5e0!3m2!1ses-419!2smx!4v1758100177327!5m2!1ses-419!2smx"
				width="100%"
				height="600"
				allowFullScreen
				loading="lazy"
				referrerPolicy="no-referrer-when-downgrade"
			></iframe>
		</Section>
	);
}
