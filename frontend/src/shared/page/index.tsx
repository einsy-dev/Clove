import type { JSXElement } from 'solid-js';

export default function Page(
	props: { children?: JSXElement | JSXElement[]; class?: string } = { class: '' }
) {
	return (
		<div class={`${props.class} flex min-h-0 grow rounded-md bg-black/50 p-2`}>
			{props.children}
		</div>
	);
}
