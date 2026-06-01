import Page from '$/shared/page';
import Carousel from '$/widgets/carousel';
import List from '$/widgets/list';

export default function Clipboard() {
	return (
		<Page>
			<div class="flex scrollbar-none flex-col overflow-scroll">
				<Carousel
					images={[
						'https://placehold.co/600x100',
						'https://placehold.co/500x800',
						'https://placehold.co/1920x1080',
						'https://placehold.co/2460x1920',
						'https://placehold.co/5700x2546',
						'https://placehold.co/1100x1100',
						'https://placehold.co/400x600'
					]}
				/>
				<List
					text={[
						'https://placehold.co/600x100',
						'https://placehold.co/500x800',
						'https://placehold.co/1920x1080',
						'https://placehold.co/2460x1920',
						'https://placehold.co/5700x2546',
						'https://placehold.co/1100x1100',
						'https://placehold.co/400x600'
					]}
				/>
			</div>
		</Page>
	);
}
