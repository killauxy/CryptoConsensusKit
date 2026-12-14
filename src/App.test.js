// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders CryptoConsensusKit title', () => {
    render(<App />);
    const titleElement = screen.getByText(/CryptoConsensusKit/i);
    expect(titleElement).toBeInTheDocument();
});
