import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import Illustration from "@/components/illustration";
import Footer from "@/components/footer";

export const metadata: Metadata = {
	title: "Veneto's Pizza",
	description: "El exquisito sabor italiano",
};

function HeaderLink({
	children,
	to,
}: {
	children: React.ReactNode;
	to: string;
}) {
	return (
		<Link
			href={to}
			className="hover:bg-accent hover:text-accent-foreground px-7 h-[var(--header-height)] flex items-center uppercase font-bold text-sm"
		>
			{children}
		</Link>
	);
}

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="es">
			<body
				className="

					font-raleway
					bg-base
					text-foreground
					ocre
					px-[var(--body-padding)]
					pb-[var(--header-height)]
					pt-[var(--body-padding)]
					relative
				"
			>
				<div className="fixed top-0 left-0 right-0 z-10 w-full h-[var(--body-padding)] bg-base"></div>
				<header
					className={`z-10 bottom w-full h-[var(--header-height)] bg-base flex items-center justify-center fixed left-0 bottom-0`}
				>
					<nav className="flex gap-2.5 items-center align-bottom">
						<ul className="flex">
							<li>
								<HeaderLink to="#inicio">Inicio</HeaderLink>
							</li>
							<li>
								<HeaderLink to="#about">Nosotros</HeaderLink>
							</li>
							<li>
								<HeaderLink to="#menu">Menú</HeaderLink>
							</li>
						</ul>
						<div className="w-32">
							<Illustration className="w-full block" />
						</div>
						<ul className="flex">
							<li>
								<HeaderLink to="#serv">Servicio a Domicilio</HeaderLink>
							</li>
							<li>
								<HeaderLink to="#ubicacion">Ubicacion</HeaderLink>
							</li>
						</ul>
					</nav>
				</header>
				{children}
				<Footer />
			</body>
		</html>
	);
}
