let studentDetails=[12,'priya',32,1990,'testleaf','chennai',true,null]

//1 Use push() to add elements into an array
console.log(studentDetails.push('female'))//adds data in array at last and prints new length
console.log(studentDetails)
//2 Use pop() to remove the last element
console.log(studentDetails.pop())// removes last data in array and prints name of the removed data
console.log(studentDetails)
//3 Use shift() to remove the first element
console.log(studentDetails.shift())// removes 1st data in array and prints name of the removed data
console.log(studentDetails)
//4 Use unshift() to add an element at the beginning
console.log(studentDetails.unshift(10,'devi')) //adds data in array at starting and prints new length
console.log(studentDetails)
//5 Use includes() to check whether an element exists
console.log(studentDetails.includes(1990,0)) //findes an element present or not params (search index, position where search starts from(optl))
//6 Use indexOf() to find the position of an element
console.log(studentDetails.indexOf('testleaf')) //findes an element present or not

//7 Use join() to convert array into string
console.log(studentDetails.join('')) //convert array into string with no space in between

console.log(studentDetails.join()) //convert array into string with seperator(,)

//8 Use reverse() to reverse the array
console.log(studentDetails.reverse())// to reverse the array 

//9 Use sort() to sort the array
console.log(studentDetails.sort())// sort the array values according to ASCI values