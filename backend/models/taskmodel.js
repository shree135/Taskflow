import mongoose from "mongoose"

const Taskflowschema = mongoose.Schema({
        taskName:{
            type: String,
            required:true,
            trim:true
        },
        priority:{
            type:String,
            default:"Low priority",
            enum:["Low priority","Medium priority","High priority"]
        },
        completed:{
            type:Boolean,
            default:false
        },
        createdDate:{
            type:String,
            required:true
        }
})

const Taskflow = mongoose.model("Taskflow",Taskflowschema)
export default Taskflow