// console.log("Hello World");

// // tese will not execute
// /*


// */

// var a = 4
// b="Hello"

// // var, (let, const) es6 var
// console.log(typeof(b));
// let c = 12
// console.log(typeof(c));
let a=4
console.log(4)
console.log(typeof(a))

let b = 234.6
console.log(typeof(b))

var numbers = [34,78,11,90,22,45,76,1,34,22]
numbers.push(67)
numbers.unshift(45)
numbers.pop()
console.log("Hi")
console.log("Numbers array:", numbers)
console.log(numbers.indexOf(45))
evenNum = numbers.filter(num => num % 2 == 0)
console.log(evenNum)
evenNumMap = evenNum.map(num => num*2)
console.log(evenNumMap)
evenNumSumReduce = evenNumMap.reduce((acc, num) => acc + num, 0)
console.log(evenNumSumReduce)

evenNumChaining = numbers.filter(num => num % 2 ==0).map(num => num*2).reduce((acc, num) => acc + num, 0)
console.log(evenNumChaining)
// evenNumChaining is a number, so .indexOf is not valid; just log the value
console.log(evenNumChaining)
var marks = [67,23,98,12,78,23,77,43]
console.log(marks.includes(1))
console.log(marks.slice(2,5))

var sum = 0
for (let i = 0; i<marks.length; i++)
{
    console.log(marks[i])
    sum = sum + marks[i] 
}
console.log(sum)

let total = marks.reduce((sum,mark)=>sum+mark,0)
console.log(total)
var scores =[12,13,14,16]
var evenScores = []
for (let i = 0; i<scores.length; i++)
{
    if(scores[i] % 2 == 0)
    {
        evenScores.push(scores[i])
    }
}
console.log(evenScores)

let evenNumberFilter = scores.filter(num => num % 2 == 0)
console.log(evenNumberFilter)
console.log(scores.filter(num => num % 2 == 0))

//map will modify each value to new value
let mappedArray = evenNumberFilter.map(score=>score*3)
console.log(mappedArray)

let totalVal = mappedArray.reduce((sum,val)=>sum+val,0)
console.log(totalVal)

let totalChain = scores.filter(num => num % 2 == 0).map(score=>score*3).reduce((sum,val)=>sum+val,0)
console.log(totalChain)
console.log(scores.includes(42))
console.log(scores.includes(14))
console.log(scores.indexOf(14))
let fruits = ["banana","mango","pomogranate","apple"]
console.log(fruits)
console.log(fruits.sort())
console.log(fruits.reverse())

var scores1 = [12,3,19,16,14]
// console.log(scores1.sort())
// scores1.sort(function(a,b){
//     return a-b
// })
console.log(scores1.sort((a,b)=>a-b))
console.log(scores1.sort((a,b)=>b-a))