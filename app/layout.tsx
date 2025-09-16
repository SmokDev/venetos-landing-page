import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
	title: "Veneto's Pizza",
	description: "El exquisito sabor italiano",
};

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
				"
			>
				{children}
			</body>
		</html>
	);
}
