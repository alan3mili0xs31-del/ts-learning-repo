(() => {
  // Union types => this is the way we allow to our variables
  // to store more than just one type
  let myAmbiguousType: number | string;
  myAmbiguousType = 1;
  myAmbiguousType = 'one';
  myAmbiguousType = (Math.random() > 0.5) ? 'two' : '2';
  console.log(myAmbiguousType);

  let userIdList: (number | string)[] = [];

  /**
   * A function which saves either a number or string as user id.
   * @param myId Number or string.
   */
  const addNewIDToList = (myId: number | string) =>
    userIdList.push(myId);

  addNewIDToList(1);
  addNewIDToList(2);
  addNewIDToList('09129393DGF');
  addNewIDToList(7);

  userIdList.forEach((id) => {
    if (typeof id ==='number')
      console.log(`Welcome back, user #${id}!`);
    else
      console.log(`Hello again, user <${id.toLowerCase()}>!`);
  });
})();
