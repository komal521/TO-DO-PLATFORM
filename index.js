let taskList = document.getElementById("taskList");
window.onload = loadTasks;
function addTask() {
   
  let taskInput = document.getElementById("taskInput");
   let taskText = taskInput.value.trim();
    if ( taskText ===""){
        alert("please enter a task!");
        return;
    }
    let task ={
        text:taskText,
        completed:false
    }
    saveTask(task);
    taskInput.value = "";
    loadTasks();
}
function saveTask(task) {
    let tasks = 
    JSON.parse(localStorage.getItem("tasks"))||[];
    tasks.push(task);
    localStorage.setItem("tasks",JSON.stringify(tasks));}
    function loadTasks(){
        taskList.innerHTML ="";
   
            let tasks =
             JSON.parse(localStorage.getItem("tasks"))||[];
                tasks.forEach((task,index)=>{
                    let li= document.createElement("li");
                    if(task.completed){
                        li.classList.add("completed");}
                    let span = document.createElement("span");
                    span.innerText=task.text;
                    span.onclick =() =>
                        toggleTask(index);
                    let delBtn =document.createElement("button");
                    delBtn.innerText ="x";
                    delBtn.onclick =()=>
                        deleteTask(index);
                    li.appendChild(span);
                    li.appendChild(delBtn);
                    taskList.appendChild(li);
                });
                    }
                    function toggleTask(index){
                        let tasks =JSON.parse(localStorage.getItem("tasks"));
                        tasks[index].completed = !tasks[index].completed;
                        localStorage.setItem("tasks",JSON.stringify(tasks));
                        loadTasks();
                    }
                    function deleteTask(index) {
                        let tasks = JSON.parse(localStorage.getItem("tasks"));
                        tasks.splice(index,1);
                        localStorage.setItem("tasks",JSON.stringify(tasks));
                        loadTasks();
                    }
 
        
 