import { useEffect, useRef, useState } from 'react';
import './App.css';

function App() {
	const [count, setCount] = useState<number>(0);
	const countRef = useRef<number>(0);
	const [scores, setScores] = useState<number[]>([]);
	const [modal, setModal] = useState<boolean>(false);
	const [gameStarted, setGameStarted] = useState<boolean>(false);
	const objectTimers = useRef<NodeJS.Timeout[]>([]);
	const gameTimeout = useRef<NodeJS.Timeout | null>(null);

	useEffect(() => {
		countRef.current = count;
	}, [count]);

	useEffect(() => {
		const storedScores = localStorage.getItem('scores');
		if (storedScores) {
			setScores(JSON.parse(storedScores));
		}
	}, []);

	const addScoreOnScoreboard = (count: number) => {
		//check if the score bigger than last score or score board is less than 5
		if (scores.length < 5 || count > Math.min(...scores)) {
			const newScores = [...scores, count].sort((a, b) => b - a).slice(0, 5);
			setScores(newScores);
			localStorage.setItem('scores', JSON.stringify(newScores));
		}
	};

	const spawnCircle = (prevX?: number, prevY?: number) => {
		const playfield = document.querySelector('.playfield');
		if (!playfield) return;

		const width = playfield.clientWidth || 0;
		const height = playfield.clientHeight || 0;

		const circle = document.createElement('div');
		circle.className = 'circle';
    circle.setAttribute('data-testid', 'circle');
		let randomX: number;
		let randomY: number;
		if (prevX && prevY) {
			const offsetX = width * 0.1; // Default offset
			const offsetY = height * 0.1;

			const dx = (Math.random() * 2 - 1) * (width * 0.1);
			const dy = (Math.random() * 2 - 1) * (height * 0.1);

			const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);

			// console.log(`prevX: ${prevX}, prevY: ${prevY}`);
			// randomX = prevX + (Math.random() * (width * 0.1));
			// randomY = prevY + (Math.random() * (height * 0.1));
			randomX = clamp(prevX + dx, offsetX, width - offsetX);
			randomY = clamp(prevY + dy, offsetY, height - offsetY);
		} else {
			randomX = Math.random() * (width * 0.8) + width * 0.1;
			randomY = Math.random() * (height * 0.8) + height * 0.1;
		}

		circle.style.left = `${randomX}px`;
		circle.style.top = `${randomY}px`;

		circle.addEventListener('click', () => {
			setCount((prevCount) => prevCount + 1);
			// console.log(`Circle clicked! Current count: ${countRef.current}`);
			circle.remove(); // Remove the circle when clicked
		});
		// console.log(`Circle spawned at (${randomX}, ${randomY})`);
		playfield.appendChild(circle);

		// Remove the circle after 2 seconds if not clicked
		const circleTimer = setTimeout(() => {
			if (circle.parentNode) {
				circle.remove();
			}
		}, 2000);

		objectTimers.current.push(circleTimer);
		return [randomX, randomY];
	};

	const mainLoop = async () => {
		const intervals = [1000, 500, 333, 250, 200];
		const cummProbability = [0.3, 0.8, 0.9, 0.95, 1];
		let randomInterval: number = 0;
		for (let i = 0; i < intervals.length; i++) {
			if (Math.random() < cummProbability[i]) {
				randomInterval = intervals[i];
				break;
			}
		}

		const burst = Math.floor(1000 / randomInterval);
		let prevXY: number[] | undefined = undefined;
		for (let i = 0; i < burst; i++) {
			// console.log(`${burst} - burst`);
			setTimeout(() => {
				prevXY = spawnCircle(prevXY ? prevXY[0] : undefined, prevXY ? prevXY[1] : undefined);
			}, randomInterval * i);
		}

		const spawnTimer = setTimeout(mainLoop, 1000);
		objectTimers.current.push(spawnTimer);
	};

	const startGame = () => {
		setGameStarted(true);
		setCount(0);
		setModal(false);
		objectTimers.current.forEach(clearInterval);
		objectTimers.current = [];
		const playfield = document.querySelector('.playfield');
		if (!playfield) return;

		mainLoop();

		gameTimeout.current = setTimeout(() => {
			objectTimers.current.forEach(clearTimeout);
			objectTimers.current = [];
			setModal(true);
			// console.log(countRef.current);
			addScoreOnScoreboard(countRef.current);
			playfield.innerHTML = '';
		}, 30000);
	};

	return (
		<>
			<div className="container">
				<div className="playfield_container">
					{modal && (
						<div className="modal">
							<h2>Congratulations</h2>
							<p>Your score: {count}</p>
							<button onClick={startGame}>Restart</button>
						</div>
					)}
					{!gameStarted && (
						<button className="start_button" onClick={startGame}>
							Start Game
						</button>
					)}
					<div className="playfield" data-testid="playfield"></div>
				</div>
				<div className="scoreBoard_container">
					<h2>Scoreboard</h2>
					{scores.map((score, index) => (
						<div key={index} className="score">
							<span className="score_index" style={{ marginRight: '1.5rem' }}>
								{index + 1}.
							</span>
							<span className="score_name">{score}</span>
						</div>
					))}
				</div>
			</div>
		</>
	);
}

export default App;
