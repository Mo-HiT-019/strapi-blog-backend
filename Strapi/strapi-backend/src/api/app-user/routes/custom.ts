

module.exports={

    routes:[{
        method:'GET',
        handler:'custom.appUsersList',
        path:'/app-users',
        config:{
            auth:false
        }
    }]
}