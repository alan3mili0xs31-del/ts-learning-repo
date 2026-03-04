// change type from commonjs to module in package.json
export const validateUsername = (username: string): void => {
  if (username.length < 5 || username.length > 20)
    throw new Error('A username must have between 5 and 20 characters.');
};

export const validatePassword = (password: string): void => {
  if (password.length < 6 || password.length > 15)
    throw new Error('A password must have between 6 and 20 characters.');
  if (!RegExp('[0-9]+').test(password))
    throw new Error('Password must contain one number at least.');
  if (!RegExp('[A-Z]+').test(password))
    throw new Error('Password must contain one upper-cased alphabetic character at least.');
};
