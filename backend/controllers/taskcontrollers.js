import Taskflow from "../models/taskmodel.js";

export async function getTask(req,res){
    try{
        const data=await Taskflow.find()
        res.status(200).json(data)
    }
    catch(error){
        console.log(error)
        res.status(500).json({message:"Failed to fetch tasks"})
    }
}

export async function postTask(req,res){
    try{
        const data=await Taskflow.create(req.body)
        res.status(201).json(data)
    }
    catch(error){
        console.log(error)
        res.status(400).json({message:"Failed to create task"})
    }
}

export async function updateTask(req,res){
    try{
        const updatedData=await Taskflow.findByIdAndUpdate(
            req.params.id,
            req.body,
            {returnDocument:"after",runValidators:true}
        )
        if(!updatedData){
            return res.status(404).json({message:"Task not founf"})
        }
        else{
            return res.status(200).json(updatedData)
        }
    }
    catch(error){
        res.status(400).json({message:"Failed to update task"})
    }
}

export async function deleteTask(req,res){
    try{
        const deletedData=await Taskflow.findByIdAndDelete(req.params.id)
        if(!deletedData){
            res.status(404).json({message:"Task not found"})
        }
        else{
            res.status(200).json({message:"Task successfully deleted"})
        }
    }
    catch(error){
        res.status(400).json({message:"Failed to delete task"})
    }
}