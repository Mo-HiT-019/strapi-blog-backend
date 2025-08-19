import { config } from "process";


module.exports={
    routes:[{
        method:'GET',
        handler:'custom.commentList',
        path:'/comments',
        config:{
            auth:false,
        }
    },{
        method:'POST',
        handler:'custom.addUserComment',
        path:'/comments/add',
        config:{
            auth:{
                scope:[]
            },
            policies:['global::isAuthenticated']    
        }
    }]
}