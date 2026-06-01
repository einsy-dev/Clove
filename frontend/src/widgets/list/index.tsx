export default function List({ text }: { text: string[] }) {
	return (
		<div class="flex flex-col gap-1">
			{text.map((t) => (
				<div class="border-b border-white py-1">{t}</div>
			))}
		</div>
	);
}
