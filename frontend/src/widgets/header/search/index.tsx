import { animate } from 'animejs';
import { Search as Icon } from 'lucide-solid';
import { createEffect, createSignal, onCleanup, onMount, type Accessor } from 'solid-js';

export default function Search() {
	const [text, setText] = createSignal('');
	const [active, setActive] = createSignal(false);

	let node!: HTMLDivElement;
	let input!: HTMLInputElement;

	function toggle(active: Accessor<boolean>) {
		animate(node, {
			height: active() ? node.scrollHeight : 0,
			easing: 'easeInOut',
			duration: 300
		});
	}

	createEffect(() => {
		toggle(active);
	});

	const handleGlobalKeyDown = () => {
		input.focus();
	};

	onMount(() => {
		window.addEventListener('keydown', handleGlobalKeyDown);
	});

	onCleanup(() => {
		window.removeEventListener('keydown', handleGlobalKeyDown);
	});

	return (
		<div class={`flex shrink-0 overflow-hidden ${active() ? 'mb-1' : ''}`} ref={node}>
			<div class="flex h-8 grow items-center rounded-md bg-black/50 p-1">
				<div>
					<Icon class="stroke-white" />
				</div>
				<input
					ref={input}
					value={text()}
					onInput={(e) => {
						let v = e.currentTarget.value;
						setActive(v == '' ? false : true);
						setText(v);
					}}
					class="flex w-full px-1 outline-0"
				/>
			</div>
		</div>
	);
}
