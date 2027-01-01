//auth middleware

 function userauth(req,res,next){
    const tokens="dfsdsdfsd";
    if(req.tokens!==tokens){
        res.status(401).send("Unathorised Request")
    }else{
        next()
    }

}

module.exports={userauth}