
export default {

     toggleLikes : async (ctx,next)=>{

        try{

            const user = ctx.state.user;
            //console.log("ToggleLikes",ctx.request.body)
           const {blogId}= ctx.request.body;
           console.log("User",user)
          

        if(!user){
            console.log("No User")
            return ctx.unauthorized("User is not logged in")
        }

        const existingLike = await strapi.db.query("api::like.like").findOne({where:{
            user:user.documentId,
            blog:blogId
        }})

        console.log("exist",existingLike)

        if(existingLike){
            await strapi.db.query("api::like.like").delete({where:{
                id:existingLike.id
            }})
            ctx.status=200
            return({message:"Unliked BLog"})
        }else{

            const newLike=await strapi.db.query("api::like.like").create({
                data:{

                     user:user.documentId,
                     blog:blogId

                }
               
            })
            ctx.status=200
            return({message:"Liked the blog",like:newLike});

        }
        }catch(err){
            ctx.status=500;
            ctx.body={error:err}
        }

        

    },

    countLikes : async (ctx,next)=>{
        const {blogId}=ctx.params;

        const likeCOunt= await strapi.db.query("api::like.like").count({
            where:{blog:blogId}
        })

        return({blogId,likes:likeCOunt})
    }
}