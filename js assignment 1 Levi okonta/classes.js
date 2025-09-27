// a normal class syntax used to define a method
class Person{
    constructor(name,age){
        this.name = name // used to store name
        this.age = age // used to store age
    }

    greet(){
    console.log('Hello, my name is ' +this.name ,' and I am '  +this.age  ,' years old') //function to print out a greeting 
}
}

let person1 = new Person('tise', 17) //calling out the class
person1.greet() // calling out the greet function
