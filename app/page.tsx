import About from "./about";
import Menu from "./menu";
import Start from "./start";

export default function HomePage() {
	return (
		<main className="flex flex-col items-center justify-center">
			<Start />
			<About />
			<Menu />
		</main>
	);
}
