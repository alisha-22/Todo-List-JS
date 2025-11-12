let b1 = document.querySelector(".btn1")
let in1 = document.querySelector(".in1")
let in2 = document.querySelector(".in2")
let d2 = document.querySelector(".d2")
let todolist = [];

b1.addEventListener("click", () => {
    let work = in1.value;
    let date = in2.value;
    if (work && date) {
        let todo = {
            work,
            date
        };
        todolist.push(todo)
    }
    todolist.forEach((todo, index) => {
        let new_div = document.createElement("div")
        new_div.classList.add("d3")    // add class in any element
        new_div.innerHTML = `<div id="p1">${todo.work}</div><div id="p1">${todo.date}</div><div id="p1"><button class="btn2">Delete</button></div>`
        d2.append(new_div);
        todolist.splice(index, 1);   //splice used for deleting array iteration
        let b2 = new_div.querySelector(".btn2")
        b2.addEventListener("click", () => {
           new_div.remove();
        })
    });
    in1.value = '';
    in2.value = '';
})
