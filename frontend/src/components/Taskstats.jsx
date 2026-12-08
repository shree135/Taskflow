export default function TaskStatus({
    totalTasks,
    completedTasks,
    pendingTasks}){

    return(
       <div className="flex justify-between gap-4">
        <div className="bg-white w-full h-[100px] flex flex-col justify-center items-center gap-2 mt-3 rounded-lg">
            <h2 className="font-bold text-2xl text-blue-700">{totalTasks}</h2>
            <p>Total tasks</p>
        </div>

        <div className="bg-white w-full h-[100px] flex flex-col justify-center items-center gap-2 mt-3 rounded-lg">
            <h2 className="font-bold text-2xl text-green-700">{completedTasks}</h2>
            <p>Completed Tasks</p>
        </div>

        <div className="bg-white w-full h-[100px] flex flex-col justify-center items-center gap-2 mt-3 rounded-lg">
            <h2 className="font-bold text-2xl text-red-700">{pendingTasks}</h2>
            <p>Pending Tasks</p>
        </div>
        </div> 
    )
}