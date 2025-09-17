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
			<body>{children}</body>
		</html>
	);
}
