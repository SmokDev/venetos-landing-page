import About from "./about";
import Menu from "./menu";
import Serv from "./serv";
import Start from "./start";
import Location from "./location";

export default function HomePage() {
	return (
		<main className="flex flex-col items-center justify-center">
			<Start />
			<About />
			<Menu />
			<Serv />
			<Location />
		</main>
	);
}
