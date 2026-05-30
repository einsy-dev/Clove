import { Route, Router } from '@solidjs/router';
import Home from './routes';
import _404 from './routes/404';
import Clipboard from './routes/clipboard';
import Header from './widgets/header';

export function App() {
	return (
		<div>
			<Header />
			efe222wdww
			<div>
				<Clipboard />
				<Router>
					<Route path="/" component={Home} />
					<Route path="404" component={_404} />
				</Router>
			</div>
		</div>
	);
}
