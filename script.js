var fruits=["apple", "banana", "mango"]
document.write(fruits+"<br>")
document.write(fruits[1]+ "<br>")
document.write(fruits.join('+') + "<br>")
fruits.pop() //deletes last element
document.write(fruits + "<br>")
fruits.push("strawberry") //adds last element
document.write(fruits + "<br>")
fruits.shift() //deletes first element
document.write(fruits + "<br>")
fruits.unshift("pear") //adds first element
document.write(fruits + "<br>")
document.write("<hr>")

const months = ["Jan", "Feb", "Mar", "Apr", "May"]
const sortedMonths = months.toSorted();
document.write(months+"<br>")
document.write(sortedMonths + "<br>")
document.write("<hr>")

function add(a, b, c) {
    return a + b + c;
}

function average(a, b, c) {
    return add(a, b, c) / 3;
}

let result = average(10, 20, 30);
document.write("Average of 10 and 20 and 30 = "+result)