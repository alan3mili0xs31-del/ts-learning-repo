import type { User, Role } from './user.model.js';

import { validatePassword, validateUsername } from './user.validations.js';

export const users: User[] = [];

export const register = (
  username: string,
  password: string,
  role?: Role): void => {
    validateUsername(username);
    validatePassword(password);
    users.push({
      username,
      password,
      role: role ?? 'CUSTOMER',
    } as User);
};

export const login = (
  username: string,
  password: string): User => {
    const match = users.find((user) => user.username === username);
    if (!match)
      throw new Error('User not found.');
    const validCredentials = match.password === password;
    if (!validCredentials)
      throw new Error('Invalid credentials.');
    return match;
}

