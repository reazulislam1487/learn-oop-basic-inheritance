class Father {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  fatherMethod() {
    return `I am ${this.name} from Father`;
  }
}
class Son extends Father {
  constructor(name, age, pet) {
    super(name, age);
    this.pet = pet;
  }
  sonMethod() {
    return `I am ${this.age} years old from Son`;
  }
}

class Grandson extends Son {
  constructor(name, age, pet, hobby) {
    super(name, age, pet);
    this.hobby = hobby;
  }
  grandSonMethod() {
    return `I favourite pet is ${this.pet} from GrandSon`;
  }
}
const tasin = new Grandson("Reaz", 25, "cats", "football");

console.log(tasin.fatherMethod()); // Father থেকে আসছে
console.log(tasin.sonMethod()); // Son থেকে আসছে
console.log(tasin.grandSonMethod()); // Grandson থেকে আসছে
console.log(tasin.hobby); // Son এ define করা

// Nested Inheritance
// class Father {
//   constructor(name, age) {
//     this.name = name;
//     this.age = age;
//   }

//   introduce() {
//     return `I am ${this.name}, ${this.age} years old.`;
//   }
// }

// class Son extends Father {
//   constructor(name, age, hobby) {
//     super(name, age); // Father এর constructor কল হলো
//     this.hobby = hobby;
//     this.pet = "Dog";
//   }

//   play() {
//     return `${this.name} loves playing ${this.hobby}.`;
//   }
// }

// class Grandson extends Son {
//   constructor(name, age, hobby, school) {
//     super(name, age, hobby); // Son এর constructor কল হলো
//     this.school = school;
//   }

//   study() {
//     return `${this.name} studies at ${this.school}.`;
//   }
// }

// // এখন Object বানাই
// const reaz = new Grandson("Reaz", 25, "Football", "Dhaka University");

// console.log(reaz.introduce()); // Father থেকে আসছে
// console.log(reaz.play()); // Son থেকে আসছে
// console.log(reaz.study()); // Grandson থেকে আসছে
// console.log(reaz.pet); // Son এ define করা
