import { createSignal } from 'solid-js';
export { default as Menu } from './menu';
export { default as Search } from './search';

export const header = createSignal({
	search: '',
	menu: '' // pinned / favorites / totp
});
