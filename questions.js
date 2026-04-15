const person = {
    name : "John",
    age : 30,
    greet : function(){
        console.log("Hello, I am " + this.name);
    }
}
person.name
person.greet();

function sayHello(){
    return "Hello, I am the world";
}
const helloMessage = sayHello();
console.log(helloMessage);

const greet = function(name){
        return "Hello, I am " + name;
    }
console.log(greet)