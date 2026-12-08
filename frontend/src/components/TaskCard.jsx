export function TaskCard({
    tasks,
    handleToggleTask,
    priorityColors,
    handleDeleteTask,
    handleEditTask,
    filter,
    setFilter
}){
    return(
    <div>
        <h2 className="text-lg font-semibold mt-2">My Tasks</h2>
        <div className="flex gap-2">
                <button className={`pl-4 pr-4 rounded-xl mt-2 ${filter==="All"?"bg-blue-700 text-white":"bg-white"}`}
                        onClick={()=>setFilter("All")}>
                    All
                </button>
                <button className={`pl-4 pr-4 rounded-xl mt-2 ${filter==="Pending"?"bg-blue-700 text-white":"bg-white"}`}
                        onClick={()=>setFilter("Pending")}>
                    Pending
                </button>
                <button className={`pl-4 pr-4 rounded-xl mt-2 ${filter==="Completed"?"bg-blue-700 text-white":"bg-white"}`}
                        onClick={()=>setFilter("Completed")}>
                    Completed
                </button>
            </div>
            <div className="mt-1 p-2 flex flex-col gap-2">
            {tasks.map((task)=>(
                <div 
                key={task._id}
                className="bg-white rounded-md p-2 flex items-center gap-3" >
                <button onClick={()=>handleToggleTask(task._id)}>
                    {task.completed===true? "🟢" : "◯" }
                </button>
                <div className="flex-1">
                <h2 className="text-lg font-semibold">{task.taskName}</h2>
                <p className={`w-fit rounded-2xl pl-2 pr-2 pb-1 text-[13px] ${priorityColors[task.priority]}`}>{task.priority}</p>
                </div>
                <div className="flex gap-2">
                    <button onClick={()=>handleEditTask(task._id)}>✏️</button>
                    <button onClick={()=>handleDeleteTask(task._id)}>🗑️</button>
                </div>
                </div>
            ))}
            </div>
    </div>
    )
}