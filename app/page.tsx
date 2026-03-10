import Layout from "@/components/layout";
import PageLoader from "@/components/page-loader";

import About from "./about";
import Menu from "./menu";
import Serv from "./serv";
import Start from "./start";
import Location from "./location";

import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
	title: "Veneto's Pizza",
	description: "El exquisito sabor italiano",
};

export default function HomePage() {
	const links = {
		left: [
			{ text: "Inicio", to: "#inicio" },
			{ text: "Nosotros", to: "#about" },
			{ text: "Menú", to: "#menu" },
		],
		right: [
			{ text: "Servicio a Domicilio", to: "#serv" },
			{ text: "Ubicación", to: "#ubicacion" },
		],
	};
	return (
		<html lang="es">
			<body className="ocre bg-base text-foreground -z-2 relative">
				<PageLoader />
				<Layout links={links}>
					<main className="flex flex-col items-center justify-center">
						<section id="inicio" className="w-full">
							<Start />
						</section>
						<section id="about" className="w-full">
							<About />
						</section>
						<section id="menu" className="w-full">
							<Menu />
						</section>
						<section id="serv" className="w-full">
							<Serv />
						</section>
						<section id="ubicacion" className="w-full">
							<Location />
						</section>
					</main>
				</Layout>
			</body>
		</html>
	);
}
