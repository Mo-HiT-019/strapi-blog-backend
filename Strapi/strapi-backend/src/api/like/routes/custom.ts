import { config } from "process";

module.exports={
    routes:[

    {
        method:'POST',
        path:'/likes/toggle',
        handler:'custom.toggleLikes',
        config:{
            auth:{
                scope:[]
            },
            policies:['global::isAuthenticated']
        }
    },
    {
        method:'GET',
        path:'/likes/count/:blogId',
        handler:'custom.countLikes',
        
    }
]
} 