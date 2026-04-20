console.log("This file is successfully connected");

// To acces Html Elements
let button = document.getElementById("btntext")
let message = document.getElementById("message")
let title = document.getElementById("title")
let btn = document.getElementById("btnColor")
let body = document.body
let btnHover = document.getElementById('btnHover')



// Change text with onclick
button.onclick = function() {
    title.textContent = "This is a message from Javascript!"
}


// Change color with onclick
btn.onclick = function() {
title.style.color = "green"
message.style.backgroundColor = "blue"
}

// Hover effect with onmouseover
btnHover.onmouseover = function(){
    btnHover.style.backgroundColor = "lightblue"
}

// Hover effect with onmouseout
btnHover.onmouseout = function(){
    btnHover.style.backgroundColor = ""
}





// // ASSIGNMENT 
// button.onclick = function() {
//      message.textContent = "This is a message from Javascript"
//  }

//  btn.onclick = function() {
//     body.style.backgroundColor = "red"
//  }


// btnHover.onmouseover = function(){
//     title.style.color = "lightblue"
// }


// btnHover.onmouseout = function(){
//     title.style.color = ""
// }