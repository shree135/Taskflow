export default function TaskForm({
    taskName,
    priority,
    setTaskName,
    setPriority,
    handleAddTask,
    editingId,
    handleUpdateTask
}){
    return(
    <div className="bg-white mt-3 p-2 rounded-md">
            <h2 className="text-lg font-semibold pb-2">{editingId!==null ? "Edit the task" : "Add a new task"}</h2>
            <input 
            className="border w-full rounded-md input input-bordered"
            value={taskName}
            placeholder="What do you need to do"
            onChange={(e)=>setTaskName(e.target.value)}/>
            <select
            value={priority}
            onChange={(e)=>setPriority(e.target.value)}
            className="w-full rounded-md select select-bordered mt-2">
                <option>Low priority</option>
                <option>Medium priority</option>
                <option>High priority</option>
            </select>
            <button
            className="btn btn-block mt-2 bg-blue-700 text-white text-[15px]"
            onClick={editingId!==null ? handleUpdateTask : handleAddTask}>
            {editingId!==null? "Update Task" : "+ Add Task" }
            </button>
    </div>
    )
}