const userSchema = require("../module/User")




const defaultRoute = (req,res)=>{
    res.json({message:"hello this is router Db Route"})
}

const createNewUser = async (req,res)=>{
    const {username,password,age,email} = req.body;
    try{
        const newSchema =new userSchema({
            username,password,age,email
        })
        const User = await newSchema.save()
        if(!User){
            return res.status(400).json({
                status:false,
                message:"user data not saved",
                data:{}
            })
        }
         return res.status(200).json({
                status:true,
                message:"user data Saved to Db",
                data:User
            })
    }catch(error){
        res.status(500).json({
                    message: "Internal Server Error",
                    error: error.name || "Unknown error",
                });
    }
}


const ReadAllUser = async(req,res)=>{
    try{
        const allUsers = await userSchema.find();
        if(!allUsers){
            return res.status(400).json({
                status:false,
                message:"users data not founded..",
                data:{}
            })
        }
         return res.status(200).json({
                status:true,
                message:"users data featched",
                data:allUsers
            })
    }catch(error){
          res.status(500).json({
                    message: "Internal Server Error",
                    error: error.name || "Unknown error",
                });
    }

}

const FinduserByUsername = async(req,res)=>{
        try{
            const username= req.params.username;
            console.log(username)
            const user = await userSchema.findOne({username})
            if(!user){
            return res.status(400).json({
                status:false,
                message:"user data not founded..",
                data:{}
            })    
        }
        return res.status(200).json({
                status:true,
                message:"users data featched",
                data:user
            })
        }catch(error){
             res.status(500).json({
                    message: "Internal Server Error",
                    error: error.name || "Unknown error",
                });
        }
}
const UpdateuserByUsername = async (req, res) => {
    try {
        const { username, dataToUpdate } = req.body;
        if (!username || typeof dataToUpdate !== 'object') {
            return res.status(400).json({
                status: false,
                message: "Username and dataToUpdate are required.",
                data: {}
            });
        }

        // Ensure all expected fields are present (set as "" if missing)
        const fields = ['username', 'password', 'age', 'email'];
        const updatePayload = {};
        fields.forEach(field => {
            updatePayload[field] = dataToUpdate[field] !== undefined ? dataToUpdate[field] : "";
        });

        const user = await userSchema.findOneAndUpdate(
            { username },
            { $set: updatePayload },
            { new: true, runValidators: true }
        );

        if (!user) {
            return res.status(404).json({
                status: false,
                message: "User not found.",
                data: {}
            });
        }

        return res.status(200).json({
            status: true,
            message: "User data updated successfully.",
            data: user
        });

    } catch (err) {
        return res.status(500).json({
            status: false,
            message: "Internal Server Error",
            error: err?.message || "Unknown error"
        });
    }
};

module.exports = {
    defaultRoute,
    createNewUser,
    ReadAllUser,
    FinduserByUsername,
    UpdateuserByUsername,
}