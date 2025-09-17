interface PatternProps {
	rows: number;
	cols: number;
	size?: number; // tamaño en px
}

export default function Pattern({
	rows,
	cols,
	size = 40,
	...props
}: PatternProps & React.HTMLAttributes<HTMLDivElement>) {
	const board = Array.from({ length: rows }, (_, row) =>
		Array.from({ length: cols }, (_, col) => (row + col) % 2 === 0)
	);

	const { className, ...rest } = props;

	return (
		<div className={`inline-block ${className}`} {...rest}>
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
