"use client";

import Illustration from "@/components/illustration";
import Footer from "@/components/footer";
import Link from "next/link";

import { Lenis, useLenis } from "lenis/react";

function HeaderLink({
	children,
	to,
}: {
	children: React.ReactNode;
	to: string;
}) {
	const lenis = useLenis();

	function handleClick(e: React.MouseEvent) {
		e.preventDefault();
		if (lenis) {
			lenis.scrollTo(to, { offset: -80 }); // Ajusta el offset según la altura de tu header
		}
	}
	return (
		<a
			onClick={handleClick}
			className="cursor-pointer hover:bg-accent hover:text-accent-foreground px-7 h-[var(--header-height)] flex items-center uppercase font-bold text-sm"
		>
			{children}
		</a>
	);
}

interface HeaderLinkData {
	text: string;
	to: string;
}

interface HeaderLinksData {
	left: HeaderLinkData[];
	right: HeaderLinkData[];
}

interface LayoutProps {
	links: HeaderLinksData;
	children: React.ReactNode;
}

export default function Layout({ links, children }: LayoutProps) {
	return (
		<Lenis root>
			<div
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
							{links.left.map((link) => (
								<li key={link.to}>
									<HeaderLink to={link.to}>{link.text}</HeaderLink>
								</li>
							))}
						</ul>
						<div className="w-32">
							<Illustration className="w-full block" />
						</div>
						<ul className="flex">
							{links.right.map((link) => (
								<li key={link.to}>
									<HeaderLink to={link.to}>{link.text}</HeaderLink>
								</li>
							))}
						</ul>
					</nav>
				</header>
				{children}
				<Footer />
			</div>
		</Lenis>
	);
}
