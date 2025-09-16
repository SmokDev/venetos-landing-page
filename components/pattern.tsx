interface PatternProps {
	rows: number;
	cols: number;
	size?: number; // tamaño en px
}

export default function Pattern({ rows, cols, size = 40 }: PatternProps) {
	const board = Array.from({ length: rows }, (_, row) =>
		Array.from({ length: cols }, (_, col) => (row + col) % 2 === 0)
	);

	return (
		<div className="inline-block">
			{board.map((rowArray, rowIndex) => (
				<div key={rowIndex} className="flex">
					{rowArray.map((isEven, colIndex) => (
						<div
							key={colIndex}
							style={{ width: size, height: size }}
							className={`${isEven ? "bg-foreground" : "bg-accent"}`}
						/>
					))}
				</div>
			))}
		</div>
	);
}
