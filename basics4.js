//var - global level/function
function add(a,b)
{
    return a+b
}

let sum = add(2,3)
console.log(sum)

// do not have name =>Anyonymus function -- Function expressions

//let add2 = (a,b) => a+b
let sumofIntegers = function(c,d)
{
    return c+d
}

let sumofNumbers = (c,d)=> c+d
console.log(sumofNumbers(2,3))

let expenses = [100,300,200,500,400]
let totalExpences = expenses.reduce((sum, expense) => sum + expense,0)
console.log("Total Expenses:", totalExpences)
let sortedExpence = expenses.sort((a,b)=>a-b)
console.log(sortedExpence)
let highestExpense = sortedExpence[sortedExpence.length-1]
console.log("Highest expense:",highestExpense)
let lowestExpense = sortedExpence[0]
console.log("LowestExpense:",lowestExpense)

let studentNames = ["rahul", "mukesh", "amit", "suresh", "raj"]
studentNames.unshift("atul")
console.log(studentNames)
studentNames.pop(studentNames)
console.log(studentNames)
let alphabetize = studentNames.sort()
console.log(alphabetize)

const productPrices = [300,10,200,500,20,70,10,100,400]
const discountedPrices = productPrices.map(price => price * 0.9 )
console.log("Discounted Prices:", discountedPrices);

const affordableProducts = productPrices.filter(price => price<50)
console.log("discountedProducts:",affordableProducts)

const totalCost = affordableProducts.reduce((sum,price)=>sum + price, 0)
console.log("Total Cost:",totalCost)

