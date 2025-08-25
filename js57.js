//block scope vs function scope
//let and const are block scope
//var is function scope
//block scope me kisi variable ko banene k bad (const and let) usko block k bahar acces nhi kr skte

{
    const firstName = "arish"
    console.log(firstName)
}
//console.log(firstName)

{
    const firstName = "umar"
    console.log(firstName)
}

// let ko used krke bhi bahr acces nhi kr skte hai

{
    var firstName = "anas"
}
console.log(firstName)

