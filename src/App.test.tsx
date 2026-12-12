import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('./components/BackgroundMusic', () => () => null);

test('renders our story, relationship counter and memory album', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: /gửi hải vân yêu dấu/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /những ngày đáng nhớ/i })).toBeInTheDocument();
  expect(screen.getByText('Ngày')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /hôm nay ăn gì/i })).toBeInTheDocument();
});
