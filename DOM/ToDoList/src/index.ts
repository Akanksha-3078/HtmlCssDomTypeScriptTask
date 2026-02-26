interface TODO{
    id: string;
    task: string;
}

let todos: TODO[]= [];



let form= document.getElementById("form") as HTMLFormElement;
let input= document.getElementById("inputValue") as HTMLInputElement;
let listItems= document.getElementById("items") as HTMLUListElement;

form.addEventListener("submit", (e) => {
    e.preventDefault();
    let value = input.value;
    let newTask: TODO ={
        id: Date.now().toString(),
        task: value,
    }
    todos.push(newTask);
    input.value= " ";
    renderDel();
    //render();
    //console.log(todos);
    //console.log(value); 
})

function render() {
    listItems.innerHTML = ""; 

    for (let i = 0; i < todos.length; i++) {
        let display = todos[i];
        let li = document.createElement("li"); 
        li.textContent = display.task;         
        listItems.appendChild(li);             
    }
}

function removeTask(id: string) {
    todos = todos.filter(todo => todo.id !== id);
    renderDel(); 
}

function editTask(id: string) {
    const todo = todos.find(todo => todo.id === id);
    if (!todo) return;

    const li = document.querySelector(`[data-id="${id}"]`) as HTMLLIElement;
    if (!li) return;
    li.innerHTML = "";

    const editInput = document.createElement("input");
    editInput.type = "text";
    editInput.value = todo.task;

    const saveBtn = document.createElement("button");
    saveBtn.textContent = "Save";

    saveBtn.onclick = () => {
        const newValue = editInput.value.trim();
        if (newValue) {
            todo.task = newValue;
        }
        renderDel();
    };

    const cancelBtn = document.createElement("button");
    cancelBtn.textContent = "Cancel";
    cancelBtn.onclick = () => renderDel();

    li.appendChild(editInput);
    li.appendChild(saveBtn);
    li.appendChild(cancelBtn);

    editInput.focus();
}

function renderDel() {
    listItems.innerHTML = "";

    todos.forEach(todo => {
        const li = document.createElement("li");
        li.setAttribute("data-id", todo.id);
        li.textContent = todo.task;

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.classList.add("edit-btn"); 
        editBtn.onclick = () => editTask(todo.id);

        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.classList.add("delete-btn");
        delBtn.onclick = () => removeTask(todo.id);

        li.appendChild(editBtn);
        li.appendChild(delBtn);
        listItems.appendChild(li);
    });
}
