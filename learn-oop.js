class Person {
  constructor(name, age, city) {
    this.name = name;
    this.age = age;
    this.city = city;
  }

  introduce() {
    return `Hi, I am ${this.name}, ${this.age} years old from ${this.city}.`;
  }
}
const reaz = new Person("Reaz", 26, "Dhaka");
const tasin = new Person("Tasin", 25, "Chittagong");
const alif = new Person("Alif", 22, "Rajshahi");

console.log(reaz.introduce());
console.log(tasin.introduce());
console.log(alif.introduce());



