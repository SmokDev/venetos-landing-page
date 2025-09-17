import Layout from "@/components/layout";

import About from "./about";
import Menu from "./menu";
import Serv from "./serv";
import Start from "./start";
import Location from "./location";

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
		<main className="flex flex-col items-center justify-center">
			<Layout links={links}>
				<Start />
				<About />
				<Menu />
				<Serv />
				<Location />
			</Layout>
		</main>
	);
}
