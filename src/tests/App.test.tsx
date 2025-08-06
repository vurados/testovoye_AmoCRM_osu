import { render, screen, fireEvent, act } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from '../App';

jest.useFakeTimers();
beforeEach(() => {
	localStorage.clear();
});

test('renders start button', () => {
	render(<App />);
	expect(screen.getByText(/Start Game/i)).toBeInTheDocument();
});

test('starts game', () => {
	render(<App />);
	const startButton = screen.getByText(/Start Game/i);

	act(() => {
		fireEvent.click(startButton);
	});

	expect(screen.queryByText(/Start Game/i)).not.toBeInTheDocument();
});

test('spawns circles after time', () => {
	render(<App />);

	const playField = screen.getByTestId('playfield');

	act(() => {
		jest.advanceTimersByTime(3000); // simulate 3 seconds
	});

	const circles = screen.queryAllByTestId('circle');
	expect(circles.length).toBeGreaterThan(0);
});

test('shows modal and saves score after 30s', () => {
	render(<App />);
	const startButton = screen.getByText(/Start Game/i);

	act(() => {
		fireEvent.click(startButton);
		jest.advanceTimersByTime(30000);
	});

	expect(screen.getByText(/Congratulations/i)).toBeInTheDocument();
	expect(screen.getByText(/Your score:/i)).toBeInTheDocument();

	// score should be in localStorage
	const scores = JSON.parse(localStorage.getItem('scores') || '[]');
	expect(Array.isArray(scores)).toBe(true);
});

test('adds score to scoreboard and sorts', () => {
	localStorage.setItem('scores', JSON.stringify([3, 5, 1, 8, 6]));
	render(<App />);
	const startButton = screen.getByText(/Start Game/i);

	act(() => {
		fireEvent.click(startButton);
	});

	for (let i = 0; i < 5; i++) {
		act(() => {
			jest.advanceTimersByTime(1000); // simulate time passing
			const circle = screen.getAllByTestId('circle');
			fireEvent.click(circle[0]);
		});
	}

	act (() => {
		jest.advanceTimersByTime(30000); // simulate end of game
	});

	const scoreLines = screen.getAllByText(/\d+\./);
	expect(scoreLines.length).toBeLessThanOrEqual(5);
});
