export default function Carousel({ images }: { images: string[] }) {
	return (
		<div class="flex h-15 w-full shrink-0 scrollbar-none gap-1 overflow-x-auto">
			{images.map((imgUrl, index) => (
				<div class="h-full shrink-0 overflow-hidden rounded-sm">
					<img
						src={imgUrl}
						alt={`Carousel image ${index + 1}`}
						class="h-full w-auto object-contain"
					/>
				</div>
			))}
		</div>
	);
}
