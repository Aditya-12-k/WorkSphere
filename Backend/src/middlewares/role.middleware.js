const authorizeRoles = (...allowedRoles)=>{
    return (req,res,next)=>{
        //check organization role
        if(!req.organizationRole){
            return res.status(403).json({
                succes:false,
                message:"organization role not found"
            });
        }
        // check wheteher user's role is allowed
        if(!allowedRoles.includes(req.organizationRole)){
            return res.status(403).json({
                succes:false,
                message:"You do not have a permission to perform this action"
            });
        }
        next();
    }
}
export default authorizeRoles;