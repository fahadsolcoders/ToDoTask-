// let input1 = document.getElementById("inp");
// let text = document.querySelector(".text");

// window.addEventListener("load", () => {
//     let arr = JSON.parse(localStorage.getItem("input3")) || []
//     arr.push(input1.value)
//     // arr.map( (arr) => {
//     // newElement.innerHTML = `<input type="checkbox"><span>${arr}</span><i class="fa-solid fa-trash"></i>`;
//     // text.appendChild(newElement);
//     // })
// arr.forEach( input1,(arr) => {
//         newElement.innerHTML = `<input type="checkbox"><span>${arr}</span><i class="fa-solid fa-trash"></i>`;
//     text.appendChild(newElement);
// });
// })
// function Add() {
//     if (input1.value == "") {
//         alert("Please Enter Task");
//     } else {
//         window();
//         let newElement = document.createElement("ul");
//         const text1 = `<input type="checkbox"><span>${input1.value}</span><i class="fa-solid fa-trash"></i>`;
        

//     const setitem = localStorage.setItem("input3",JSON.stringify(arr))

//     input1.value = "";

//     let input2 = newElement.querySelector("input");
//     input2.classList.add("inp2");
//     input2.style.background = "green";
    
//     input2.addEventListener("change", () => {
//         let taskText = newElement.querySelector("span");
//         taskText.style.textDecoration = input2.checked ? "line-through" : "none";
//     });

//     newElement.querySelector("i").addEventListener("click", () => {
//       newElement.remove();
//       localStorage.clear("arr")
//     });
//   }
// }

let input1 = document.getElementById("inp");
let text = document.querySelector(".text");


window.addEventListener("load", () => {
    let arr = JSON.parse(localStorage.getItem("input3")) || [];
    arr.forEach(arr1 => newtask(arr1));
});

function Add() {
    if (input1.value.trim() === "") {
        alert("Please Enter Task");
        return;
    }


    let arr = JSON.parse(localStorage.getItem("input3")) || [];
    arr.push(input1.value);
    localStorage.setItem("input3", JSON.stringify(arr));

newtask(input1.value);


    input1.value = "";
}

function newtask(arr1) {
    let newElement = document.createElement("ul");

    newElement.innerHTML = `<input type="checkbox"><span>${arr1}</span><i class="fa-solid fa-trash"></i>`;
    text.appendChild(newElement);


    let input2 = newElement.querySelector("input");
    input2.classList.add("inp2");

    input2.addEventListener("change", () => {
        let taskText = newElement.querySelector("span");
        taskText.style.textDecoration = input2.checked ? "line-through" : "none";
    });

    
    newElement.querySelector("i").addEventListener("click", () => {
        newElement.remove();

        let arr = JSON.parse(localStorage.getItem("input3")) || [];
        arr = arr.filter(task => task !== arr1);
        localStorage.setItem("input3", JSON.stringify(arr));
    });
}