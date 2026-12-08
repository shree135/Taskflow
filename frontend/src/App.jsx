import { useState, useEffect } from "react"
import Header from "./components/Header.jsx"
import TaskStatus from "./components/Taskstats.jsx"
import TaskForm from "./components/TaskForm.jsx"
import { TaskCard } from "./components/TaskCard.jsx"

function App() {

  const [date,setDate] = useState('')
  const [taskName,setTaskName] =useState("")
  const [tasks,setTasks] = useState([])
  const [priority,setPriority] = useState("Low priority")
  const [editingId,setEditingId]=useState(null)
  const [filter,setFilter] = useState("All")
  const totalTasks=tasks.length
  const completedTasks=tasks.filter((task)=>task.completed===true).length
  const pendingTasks=totalTasks-completedTasks
  const API_URL=import.meta.env.VITE_API_URL

  async function fetchTasks(){
    try{
      const data=await fetch(API_URL)
      if(!data.ok){
        throw new Error("Failed to fetch tasks")
      }
      const response=await data.json()
      setTasks(response)
    }
    catch(error){
      console.log(error)
    }
  }

  useEffect(()=>{
    fetchTasks()
  },[])

  async function handleAddTask(){
    try{
      if(taskName.trim()!==""){
        const newTask={
          taskName:taskName.toUpperCase(),
          priority: priority,
          completed: false,
          createdDate: date || new Date().toLocaleDateString("en-CA")
        }
      const response=await fetch(API_URL,{
        method:"POST",
        headers: {
          "Content-type": "application/json"
        },
        body: JSON.stringify(newTask)
      })
      if(!response.ok){
        throw new Error("Failed to create Task")
      }

      const data= await response.json()
      setTasks(prevTasks=>[...prevTasks,data])
      setTaskName("")
      setPriority("Low priority")
      }
    }
    catch(error){
      console.log(error)
    }
  }

  async function handleToggleTask(id){
    try{
      const selectedTask=tasks.find(task=>task._id===id)
      if (!selectedTask) return
      const response = await fetch(`${API_URL}/${id}`,{
        method:"PUT",
        headers:{
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          completed:!selectedTask.completed
        })
      })
      if(!response.ok){
        throw new Error("Failed to update the completion of the task")
      }
      const data=await response.json()
      setTasks(prevtask=>prevtask.map(task=>task._id===id?data:task))
    }
    catch(error){
      console.log(error)
    }
  }



  const priorityColors={
    "Low priority": "bg-green-200",
    "Medium priority": "bg-gray-200",
    "High priority": "bg-red-200"
  }



  async function handleDeleteTask(id){
    try{
      const response=await fetch(`${API_URL}/${id}`,
        {
          method:"DELETE"
        }
      )
      if(!response.ok){
        throw new Error("Failed to delete task")
      }
      setTasks(prevTasks=>prevTasks.filter(task=>task._id!==id))
    }
    catch(error){
      console.log(error)
    }
  }



  function handleEditTask(id){
    const selectedTask=tasks.find((task)=>task._id===id)
    if(selectedTask){
      setTaskName(selectedTask.taskName)
      setPriority(selectedTask.priority)
      setEditingId(selectedTask._id)
    }
  }



  async function handleUpdateTask(){
    try{
      const response=await fetch(`${API_URL}/${editingId}`,{
        method:"PUT",
        headers:{
          "Content-type":"application/json"
        },
        body: JSON.stringify({
          taskName: taskName.toUpperCase(),
          priority: priority
        })
      })
      if(!response.ok){
        throw new Error("Failed to update task")
      }
      const data=await response.json()
      setTasks(tasks.map((task)=>(task._id===editingId?data:task)))
    }
    catch(error){
      console.log(error)
    }
      setTaskName("")
      setPriority("Low priority")
      setEditingId(null)
  }



    const filteredTasks=tasks.filter((task)=>{
      if (date !== "" && task.createdDate !== date) {
        return false
      }
      else{
        if(filter==="All"){
          return true
        }
        else{
          if(filter==="Pending"){
            return task.completed===false
          }
          else{
            return task.completed===true
          }
        }
    }})

  return (
    <div className="m-2 bg-purple-100 rounded-md p-3">
      <Header 
      date={date}
      setDate={setDate}
      />
      
      <TaskStatus 
      totalTasks={totalTasks}
      completedTasks={completedTasks}
      pendingTasks={pendingTasks}/>
    
      <TaskForm 
      taskName={taskName}
      priority={priority}
      setTaskName={setTaskName}
      setPriority={setPriority}
      handleAddTask={handleAddTask}
      editingId={editingId}
      handleUpdateTask={handleUpdateTask}/>
  
      <TaskCard 
      tasks={filteredTasks}
      handleToggleTask={handleToggleTask}
      priorityColors={priorityColors}
      handleDeleteTask={handleDeleteTask}
      handleEditTask={handleEditTask}
      filter={filter}
      setFilter={setFilter}/>

    </div>
  )
}

export default App