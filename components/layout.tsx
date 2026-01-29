"use client";

import { useEffect, useState } from "react";

import Illustration from "@/components/illustration";
import Footer from "@/components/footer";

import { Lenis, useLenis } from "lenis/react";
import { useInView } from "react-intersection-observer";

function HeaderLink({
	children,
	to,
}: {
	children: React.ReactNode;
	to: string;
}) {
	const lenis = useLenis();
	const [target, setTarget] = useState<Element | null>(null);
	const { ref, inView } = useInView({
		rootMargin: "-50% 0px -50% 0px",
	});

	// Buscar el elemento destino por su id al montar
	useEffect(() => {
		const el = document.querySelector(to);
		if (el) {
			setTarget(el);
		}
	}, [to]);

	// Cuando tenemos el target, le asignamos el ref
	useEffect(() => {
		if (target) {
			ref(target);
		}
	}, [target, ref]);

	function handleClick(e: React.MouseEvent) {
		e.preventDefault();
		if (lenis) {
			lenis.scrollTo(to, { offset: -70 });
		}
	}

	return (
		<a
			onClick={handleClick}
			className={`${
				inView ? "in-view" : ""
			} group relative cursor-pointer px-7 h-[var(--header-height)] flex items-center uppercase font-bold text-sm transition-colors 
			hover:text-accent-foreground`}
		>
			<span className="absolute left-0 bottom-0 w-full h-0 z-0 bg-accent group-in-view:h-2 group-hover:group-in-view:h-full group-hover:h-full transition-height duration-250 group-in-view:group-hover:duration-250 group-in-view:duration-500"></span>
			<span className="z-0">{children}</span>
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
						-z-0
                    "
			>
				<div className="fixed top-0 left-0 right-0 z-10 w-full h-[var(--body-padding)] bg-base"></div>
				<div className="fixed top-0 right-0 z-10 h-full w-[var(--body-padding)] bg-base"></div>
				<div className="fixed top-0 left-0 z-10 h-full w-[var(--body-padding)] bg-base"></div>
				<div className="">
					<header
						className={`z-10 bottom w-full h-[var(--header-height)] bg-base flex items-center justify-center fixed left-0 bottom-0`}
					>
						<nav className="flex gap-5 items-center align-bottom">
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
			</div>
		</Lenis>
	);
}
