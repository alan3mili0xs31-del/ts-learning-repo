(() => {
  // In TypeScript, there's two ways to set data type definitions.
  // 1. Handing over the assingning to the typed-inferred engine.
  // 2. Manually set type notation next to our variables.

  let myInferredNumber = 1000;
  let myTypedNumber: number;
  myTypedNumber = 355;

  // Other data types
  // strings
  let myFirstString: string = 'This a normal string';
  myFirstString = myFirstString.concat(' but with something added!');
  console.log(myFirstString);

  // booleans
  let myBinaryFlaw: boolean;
  myBinaryFlaw = Math.random() > 0.5;
  console.log('Is it greater than 0.5?', myBinaryFlaw);

  // arrays
  let myListOfNumbers: number[] = [1, 2, 3];
  // myListOfProducts.push('four');
  myListOfNumbers.push(4);
})();
