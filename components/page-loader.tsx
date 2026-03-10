"use client";

import { useEffect, useState } from "react";

export default function PageLoader() {
	const [progress, setProgress] = useState(0);
	const [fading, setFading] = useState(false);
	const [visible, setVisible] = useState(true);

	useEffect(() => {
		const duration = 800;
		const interval = 16;
		const steps = duration / interval;
		let step = 1;

		const timer = setInterval(() => {
			step++;
			const raw = step / steps;
			const eased = 1 - Math.pow(1 - raw, 3);
			setProgress(Math.min(Math.round(eased * 100), 100));

			if (step >= steps) {
				clearInterval(timer);
				setTimeout(() => setFading(true), 300);
				setTimeout(() => setVisible(false), 900);
			}
		}, interval);

		return () => clearInterval(timer);
	}, []);

	if (!visible) return null;

	return (
		<div
			id="page-loader"
			className={[
				"fixed inset-0 z-[9999]",
				"bg-oxford",
				"flex flex-col items-center justify-center gap-5",
				"transition-opacity duration-[600ms] ease-in-out",
				fading ? "opacity-0 pointer-events-none" : "opacity-100",
			].join(" ")}
		>
			{/* Barra de progreso — sin fondo de pista, solo naranja */}
			<div className="absolute left-0 w-full h-[5px]">
				<div
					className="h-full transition-[width] duration-100 ease-linear bg-orange"
					style={{
						width: `${progress}%`,
					}}
				/>
			</div>

			{/* Porcentaje numérico */}
			<span className="font-raleway text-ocre text-6xl font-bold leading-none tracking-wide select-none">
				{progress}
				<span className="text-xl font-normal ml-1 opacity-60">%</span>
			</span>
		</div>
	);
}
