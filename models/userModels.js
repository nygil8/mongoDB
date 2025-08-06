const mongoose = require("mongoose");
const {Schema} = mongoose;

const userSchema = new Schema ({
    username:{
        type:String,
        required:true,
        unique:true,
        minlength:[3,"you need to enter minimum three letters"],
    },
    designation:{
        type:String,
        required:true,
    },
    experience:{
        type:Number,
        required:true,
    },
    salary:{
        type:Number,
        required:true,
    },
    company:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"company",
    required:true
    }
}
,{ timestamps: true })

const User = mongoose.model("user",userSchema);
module.exports = User;