import { register, login } from "./user.service.js";

try {
  register('alan012', 'Password123', 'ADMIN');
  const user = login('alan012', 'Password123');
  console.log('Logged in user:', user);
}
catch (error) {
  const err = error as Error;
  console.error('Error:', err.message);
}
