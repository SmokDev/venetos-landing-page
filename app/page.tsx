import Layout from "@/components/layout";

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
			<body>
				<Layout links={links}>
					<main className="flex flex-col items-center justify-center">
						<Start />
						<About />
						<Menu />
						<Serv />
						<Location />
					</main>
				</Layout>
			</body>
		</html>
	);
}
