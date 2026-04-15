const Person = require("./basics7")
class Pet extends Person
{

    get location()
    {
        return "BlueCross"
    }
    constructor(firstName,lastName)
    {
        super(firstName,lastName)
    }

}
new Pet("sam","sam")
Pet.fullName()
console.log(Pet.location())

