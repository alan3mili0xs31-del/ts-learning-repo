(() => {
  console.log(`Here, we're going to check about functions!`);

  type Credentials = {
    username: string,
    authPin: string
  };

  let users: Credentials[] = [];

  const registrar = (data: Credentials): void => {
    const username = data.username.trim();
    const authPin = data.authPin.trim();
    if (username.length < 4 || username.length > 20)
      throw new Error('Username must have between 4 and 20 characters.');
    if (!RegExp("^[0-9]+$").test(authPin))
      throw new Error('Authorization pin must be numbers.');
    if (authPin.length < 4 || authPin.length > 8)
      throw new Error('Auth pin must have between 4 and 8 numbers.');
    users.push({username, authPin});
    console.log('User registered successfully!');
    // return 1; // As we specified void as return, it won't allow to return anything
  }

  let list: number[] = [1,2,3,4,5];

  /**
   * Shuffles a list of numbers randomly.
   * @param list List of number to be shuffled.
   * @returns A copy of the list of numbers shuffled.
   */
  const shuffle = (list: number[]) => {
    let aux: number;
    for (let i = 1; i < list.length - 1; i++){
      aux = list[i] ?? 0;
      let randomIndex = generateRandom(0, list.length - 1);
      list[i] = list[randomIndex] ?? 0;
      list[randomIndex] = aux;
    }
    return list;
  };


  const generateRandom = (min: number, max: number): number => {
    return Math.floor(Math.random() * (max-min+1)) + min;
  }

  try
  {
    registrar({username: 'alsfdsf', authPin: '14435634'});
    shuffle(list).forEach((n) => console.log(n));

  }
  catch (error)
  {
    if (Object.hasOwn(error as object, 'message')){
      let err = error as Error;
      console.log(err.message);
    }
  }
}
)();
