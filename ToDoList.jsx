
import React , {useState} from 'react'

function ToDoList() {
    let [tasks, setTasks] = useState(["Eat breakfast ","Take a shower ","Go to class ","Study well "]); //store list of task
    let [newTask, setNewTask] = useState(""); //stores input value
    function handleInputChange(event){
        setNewTask(event.target.value)

    }
    function addTask(){
        if(newTask.trim() !== ""){  
            setTasks(t => [...t , newTask])
            setNewTask("")
        }

    }
    function deleteTask(index){
        let updatedTasks = tasks.filter((element, i)=> i !== index);
        setTasks(updatedTasks)

    } 
    function moveTaskUp(index){
        if(index > 0){
            let updatedTasks = [...tasks]
            [updatedTasks[index],updatedTasks[index - 1]] = 
            [updatedTasks[index - 1],updatedTasks[index]];
        }

    }
    function moveTaskDown(index){
        if(index < tasks.length -1){
            let updatedTasks = [...tasks]
            [updatedTasks[index],updatedTasks[index + 1]] = 
            [updatedTasks[index + 1],updatedTasks[index]];
        }

    }

  return (
    <div className='to-do-list'>
        <h1>To-Do-List</h1>
        <div>
        <input type="text" 
        placeholder='Enter a task...'
        value={newTask}
        onChange={handleInputChange}/>
        <button className='add-button'
        onClick={addTask}>
            Add
        </button>
        </div>
        <ol>
            {tasks.map((task , index)=>
                <li key={index}>
                    <span className='text'>{task}</span>
                    <button className='delete-button'
                    onClick={() => deleteTask(index)}>
                        Delete</button>
                        <button className='move-button'
                    onClick={() => moveTaskUp(index)}>
                        👆</button>
                        <button className='move-button'
                    onClick={() => moveTaskDown(index)}>
                        👇</button>
                </li>
            )}
        </ol>

      
    </div>
  );
}

export default ToDoList;
