import About from "./about";
import Start from "./start";

export default function HomePage() {
	return (
		<main className="flex flex-col items-center justify-center">
			<Start />
			<About />
		</main>
	);
}
