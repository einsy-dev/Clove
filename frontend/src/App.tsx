import { Menu, Search } from '$widgets/header';
import Clipboard from './routes/clipboard';

export function App(props: any) {
	return (
		<div class="flex h-screen gap-1 overflow-hidden p-1 text-white">
			<div class="flex min-h-0 w-1/2 flex-col">
				<Search />
				<Clipboard />
			</div>

			<div class="w-1/2">
				<Menu />
				<div class="flex grow">{props.children}</div>
			</div>
		</div>
	);
}

// const name = "SolidJS";
// fn`Hello ${name}!`;
