import Person from './basics7.js';

let day = 'tuesday '
console.log(day.length)
let subDay = day.slice(0,4)
console.log(subDay)
console.log(day[1])
// tue day
let splitDay = day.split("s")
console.log(splitDay[1].length)
console.log(splitDay[1].trim().length)


let date = '23'
let nextDate = '27'
let diff = parseInt(nextDate) - parseInt(date)
console.log(diff)

let newQuote = day + "is Funday day"
console.log(newQuote)
let val = newQuote.indexOf("day",5)
console.log(val)
//
let count = 0
let value = newQuote.indexOf("day")

while(value!== -1)
{
    
    count++
    value = newQuote.indexOf("day",value+1)
}
console.log("occurance " + count)

let word = "my name is abhimanyu it is a very good day very nice is the day in day"
let count1 = 0
let value1 = word.indexOf("ok")
while(value1!== -1)
{
    count1++
    value1 = word.indexOf("ok",value1+1)
}
console.log("repeated"+ count1)

let person = new Person("Chris","Edward")
console.log(person.fullName())


