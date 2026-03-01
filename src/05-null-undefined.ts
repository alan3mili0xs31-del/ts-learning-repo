(() => {
  // There's a way to handle nullable variables in TS.
  // This is particularly useful when wanting something
  // to be initialized as null for a while.
  let userId: number | null;
  userId = null;
  userId = 1;

  // optional chaining operator (myVar?.methodInvoked()) => execute method when myVar is defined or not null
  // Nullish coaliscing => Stablish what to do when something is null or undefined.
  // Or operator is not equasl since it works with falsy values (0, empty strings, undefined, null)
  let sayYourName = (name: string | null): string => {
    let greeting = `Hello, I'm `;
    greeting += name?.toLocaleLowerCase() ?? `someone you don't know`;
    return greeting;
  };
  console.log(sayYourName('Alan'));
  console.log(sayYourName(null));

})();
