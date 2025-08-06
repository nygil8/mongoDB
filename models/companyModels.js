const mongoose = require("mongoose");
const {Schema} = mongoose;

const companySchema = new Schema({
    companyname:{
        type:String,
        required:true,
        unique: true,
        trim: true,
        // minlength: [3,"Minimum 3 character needed"],
        maxlength: 20
    },
    location:{
        type:String,
        required:true,
        maxlength:20
    },
    type:{
        type:String,
        required:true
    },
    users:[{
    type:mongoose.Schema.Types.ObjectId,
    ref:"user"
    }]
},{ timestamps: true }
)
const Company = mongoose.model("company",companySchema);
module.exports = Company;
