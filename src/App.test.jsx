import React from 'react';
import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import axios from 'axios';
import App from './App';

vi.mock('axios');

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

describe('App', () => {
  it('renders initial GitHub cards without crashing', () => {
    render(<App />);
    expect(screen.getByText('Ada Nduka Oyom')).toBeTruthy();
    expect(screen.getByText('FindWorka')).toBeTruthy();
    expect(screen.getByText('Israel Chukwuemeka')).toBeTruthy();
    expect(screen.getByAltText('Ada Nduka Oyom')).toBeTruthy();
  });

  it('fetches and adds a new GitHub user card on form submit', async () => {
    axios.get.mockResolvedValueOnce({
      data: {
        id: 13929923,
        login: 'Princesso',
        name: 'Oluebube Princess Egbuna',
        avatar_url: 'https://avatars.githubusercontent.com/u/13929923?v=4',
        company: 'Cooksey Technology Group',
      },
    });

    render(<App />);
    const input = screen.getByPlaceholderText('GitHub userName');
    const button = screen.getByRole('button', { name: 'Add' });

    fireEvent.change(input, { target: { value: '  Princesso  ' } });
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText('Oluebube Princess Egbuna')).toBeTruthy();
    });

    expect(axios.get).toHaveBeenCalledWith('https://api.github.com/users/Princesso');
    expect(input.value).toBe('');
  });

  it('shows an error alert when the GitHub API request fails', async () => {
    axios.get.mockRejectedValueOnce(new Error('Not Found'));

    render(<App />);
    const input = screen.getByPlaceholderText('GitHub userName');
    const button = screen.getByRole('button', { name: 'Add' });

    fireEvent.change(input, { target: { value: 'nonexistent-user-xyz' } });
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByRole('alert').textContent).toContain('nonexistent-user-xyz');
    });
  });
});
