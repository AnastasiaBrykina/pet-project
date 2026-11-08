import { CounterButton } from '@features/counterButton';
import heroImg from './assets/hero.png';
import StarIcon from './assets/icons/star.svg?react';
import ilustration from './assets/pictures/ilustration.png?w=800;1600&format=avif;webp&as=picture';
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';
import './App.css';

const ILUSTRATION_SIZES = '(max-width: 800px) 100vw, 800px';

function App() {
	return (
		<section id="center">
			<div className="hero">
				<img src={heroImg} className="base" width="170" height="179" alt="" />
				<img src={reactLogo} className="framework" alt="React logo" />
				<img src={viteLogo} className="vite" alt="Vite logo" />
			</div>
			<div>
				<h1 className="font-roboto">Шрифт font-roboto</h1>
				<h1 className="font-roboto-italic">Шрифт font-roboto-italic</h1>
			</div>
			<CounterButton />
			<div className="icons">
				<StarIcon title="Star icon" />
				<StarIcon className="star-icon" title="Star icon" />
			</div>
			<div className="ilustration">
				<picture>
					<source
						srcSet={ilustration.sources.avif}
						sizes={ILUSTRATION_SIZES}
						type="image/avif"
					/>
					<source
						srcSet={ilustration.sources.webp}
						sizes={ILUSTRATION_SIZES}
						type="image/webp"
					/>
					<img
						alt="горы"
						src={ilustration.img.src}
						width={ilustration.img.w}
						height={ilustration.img.h}
						loading="lazy"
						decoding="async"
					/>
				</picture>
			</div>
		</section>
	);
}

export default App;
