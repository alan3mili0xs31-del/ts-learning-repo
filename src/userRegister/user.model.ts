export type Role = 'ADMIN' | 'CUSTOMER';

export type User = {
  username: string,
  password: string,
  role: Role
};


