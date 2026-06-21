const taskInput=document.getElementById("taskInput");
const addBtn=document.getElementById("addBtn");
const taskList=document.getElementById("taskList");

addBtn.addEventListener("click", () =>{
    const input = taskInput.value.trim();
    if (input ===""){
        alert("you have to write something");
        return;
    }
    const list=document.createElement("li");
    list.textContent=input;
    taskList.appendChild(list);
    taskInput.value="";

    const deletebtn  = document.createElement("button");
    deletebtn.textContent="delete";

    deletebtn.addEventListener("click", () =>{
        list.remove();
    })
    list.appendChild(deletebtn);
    deletebtn.classList.add("delete-btn");
}) ;

