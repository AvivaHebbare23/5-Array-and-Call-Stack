var tasks = ["sweep", " mop", " dust"]
document.write(tasks + "<br>")
document.write(tasks[0] + " is the first task <br>")
document.write(tasks[1] + " is the second task <br>")
document.write(tasks[2] + " is the third task <br>")
document.write(tasks.join(' and ') + "<br>")
tasks.pop() //deletes last element
document.write(tasks + "<br>")
tasks.push(" wash car") //adds last element
document.write(tasks + "<br>")
tasks.shift() //deletes first element
document.write(tasks + "<br>")
tasks.unshift("pick up floor") //adds first element
document.write(tasks + "<br>")
document.write("<hr>")