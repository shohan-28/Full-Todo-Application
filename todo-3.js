let input = document.getElementById("input");
let button = document.getElementById("button");
let todoList = document.getElementById("lists");

let TodoLists = [];

function AddTodo(task) {
    if (task === "" || task === undefined) {
        alert("Please give me a task");
        return;
    }
    let newTodo ={
        id: TodoLists.length + 1,
        task: task
    }
    TodoLists.push(newTodo);
    input.value = "";
    ShowTodo();
}
function ShowTodo() {
    todoList.innerHTML= "";
    TodoLists.map((p) => {
        let pTag = document.createElement("p");
        pTag.innerText = (`${p.id}. ${p.task}`);
        todoList.appendChild(pTag);

    })
}

button.addEventListener("click", () => {
    let task = input.value;
    AddTodo(task);
})