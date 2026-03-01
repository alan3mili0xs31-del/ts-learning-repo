(() => {
  // Alias => This way we can abstract some data type into one business logic type
  // Using the previous example where using union types.
  type UserID = number | string;

  // Literal types => This way we can limit the inputs a variable can be assingned to.
  type Gender = 'M' | 'F' | 'X';
  let personGender: Gender;
  personGender = 'F';
  // personGender = 'D';


  class User {
    private readonly userId: UserID;
    private readonly userGender: Gender;
    constructor (userId: UserID, userGender: Gender) {
      this.userId = userId;
      this.userGender = userGender;
    }
    public introduceMyself() : void {
      console.log(`Hello, I'm user <${this.userId}>!`);
    }
    public sayMyGender(): string {
      return `My gender is <${this.userGender}>!`;
    }
  }

  const user1 = new User(1, 'F');
  const user2 = new User('091234', 'X');
  user1.introduceMyself();
  console.log(user1.sayMyGender());

  user2.introduceMyself();
  console.log(user2.sayMyGender());
})();
