
module.exports= async (policyContext)=>{

    //console.log("isAuthiteresf hih")
    //console.log("Policy Context", policyContext.state.user)
  
    if(policyContext.state.user){
        return true
    }

    return false;
}

