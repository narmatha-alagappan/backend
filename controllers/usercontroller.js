const Usercollection=require('../models/user');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');
require('dotenv').config();
const secretkey=process.env.SECRET_KEY;
// const createuser=async(req,res)=>{
//     const create=await Usercollection.create({
//         id:req.body.id,name:req.body.name,email:req.body.email,mobile:req.body.mobile,
//         address:req.body.address,password:req.body.password
//     })
//     return res.status(201).send("user created successfully")
// }

// const getusers=async(req,res)=>{
//     try{
//         const users=await Usercollection.find({})
//         return res.status(200).json({data:users})
//     }
//     catch(err){
//         return res.status(400).json({data:err})
//     }
// }
// const getuser=async(req,res)=>{
//     try{
//         const user=await Usercollection.findOne({id:req.params.id})
//         if(!user){
//             return res.status(404).json({data:"user not found"})
//         }
//         res.status(200).json({data:user})
//     }
//     catch(err){
//         return res.status(400).json({data:err})
//     }
// }
// const updateuser=async(req,res)=>{
//     try{
//         const updateuser=await Usercollection.updateOne({id:req.params.id},{$set:req.body})
//         console.log(updateuser,'update')
//         if(updateuser.modifiedCount===0){
//             return res.status(404).json({data:"user not found"})
//         }
//         return res.status(200).json({data:"user updated successfully"})
//     }
//     catch(err){
//         return res.status(400).json({data:err})
//     }
// }

// const deleteuser=async(req,res)=>{
//     try{
//         const deleteuser=await Usercollection.deleteOne({id:req.params.id})
//         console.log(deleteuser,'deleted')
//         if(deleteuser.deletedCount===0){
//             return res.status(404).json({data:"user not found"})

//         }
//         return res.status(200).json({data:deleteuser})
//     }
//     catch(err){
//         return res.status(400).json({data:err})
//     }
// }

const register=async(req,res)=>{
    try{
        const name=req.body.name;
        const email=req.body.email;
        const password=req.body.password;
        const user=await Usercollection.findOne({email});
        if(user){
            return res.status(400).send("user already registered")
        }
        const hashedpassword=await bcrypt.hash(password,10)
        const newuser=await Usercollection.create({name:req.body.name,email:req.body.email,password:hashedpassword})
        return res.status(201).json({data:newuser})
    }
    catch(err){
        return res.status(400).json({data:err})
    }
}

const login=async(req,res)=>{
    try{
        const email=req.body.email;
        const password=req.body.password;
        const user=await Usercollection.findOne({email:req.body.email})
        
        if(!user){
            return res.status(404).send("user not found")
        }
        const ismatch=await bcrypt.compare(password,user.password)
        if(!ismatch){
            return res.status(400).send("incorrect password")
        }
        const token=jwt.sign({id:user._id,email:user.email},secretkey,{expiresIn:"1hr"})
        return res.status(200).json({message:"login successful",data:token})
    }
    catch(err){
        return res.status(500).json({data:err})
    }
}
const getusers=async(req,res)=>{
    try{
        const user=await Usercollection.aggregate([{
            $match:{
                name:"aadhya"
            },

        },
        {
            $project:{
                _id:0,
                name:0
            }
        },
        {
     $sort:{
       email:1
}
        }

        ])
        console.log(user)
        return res.status(200).json({data:user})
    }
    catch(err){
      console.log(err.message)
      return res.status(400).json({data:err})
    }
}
const getfilteredusers=async(req,res)=>{
     try{
const{email,name}=req.query;
const filter={}
if(name){
    filter.name={$regex:name,$options:"i"}
}
if(email){
    filter.email=email
}
const user=await Usercollection.find(filter)
if(!user){
    return res.status(404).json({message:"user not found"})
}
return res.status(200).json({data:user})
     }
     catch(err){
   return res.status(404).json({data:err})
     }
}
const getprofile=async(req,res)=>{
    try{
        const userid=req.user.id;
        const user=await Usercollection.findById(userid);
        if(!user){
            return res.status(404).send("user not found")
        }
        return res.status(200).json({data:user})
    }
    catch(err){
        return res.status(400).json({data:err})
    }
}
module.exports={register,login,getusers,getfilteredusers,getprofile}

