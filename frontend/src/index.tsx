/* @refresh reload */
import { Route, Router } from '@solidjs/router';
import { render } from 'solid-js/web';
import { App } from './app';
import './index.css';
import _404 from './routes/404';
import Favorite from './routes/favorite';
import Pinned from './routes/pinned';
import Totp from './routes/totp';

const root = document.getElementById('root');

function Layout() {
	return (
		<Router>
			<Route path="/" component={App}>
				<Route path="/" component={Pinned} />
				<Route path="/favorite" component={Favorite} />
				<Route path="/totp" component={Totp} />
				<Route path="*paramName" component={_404} />
			</Route>
		</Router>
	);
}

render(Layout, root!);
