import { A } from '@solidjs/router';
import { ClockFading, EllipsisVertical, Heart, Pin } from 'lucide-solid';

export default function Menu() {
	return (
		<div class="mb-1 flex h-8 items-center justify-between overflow-hidden rounded bg-black/50 p-2">
			<div class="flex gap-2">
				<A href="/" class="rotate-45 cursor-pointer">
					<Pin class="stroke-white" />
				</A>
				<A href="/favorite" class="cursor-pointer">
					<Heart class="stroke-white" />
				</A>
				<A href="/totp" class="cursor-pointer">
					<ClockFading class="stroke-white" />
				</A>
			</div>
			<div class="cursor-pointer">
				<EllipsisVertical class="stroke-white" />
			</div>
		</div>
	);
}
