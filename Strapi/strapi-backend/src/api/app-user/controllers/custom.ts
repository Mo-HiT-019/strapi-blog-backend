export default {


    appUsersList:async(ctx ,next)=>{
        try{

            const users=await strapi.documents('api::app-user.app-user').findMany({
                filters:{},
                status:'published',
                populate:['comments']
            })

            ctx.status=200;
            ctx.body={
                data:users
            }
        }catch(error){
            ctx.body={
                error
            }
        }
    }
}