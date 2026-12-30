const mongoose=require('mongoose');
const userschema=new mongoose.Schema({
    id:{
        type:Number,
        unique:true
    },
    name:{
        type:String
    },
    email:{
        type:String
    },
    mobile:{
        type:Number
    },
    password:{
        type:String
    },
    address:{
        type:String
    }

})
const usercollection=mongoose.model("user",userschema)
module.exports=usercollection;