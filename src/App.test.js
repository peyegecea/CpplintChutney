// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders CpplintChutney title', () => {
    render(<App />);
    const titleElement = screen.getByText(/CpplintChutney/i);
    expect(titleElement).toBeInTheDocument();
});
