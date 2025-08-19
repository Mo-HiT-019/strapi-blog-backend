export default {

    categoryBased: async(ctx ,next)=>{
        try {
            const categories = await strapi.documents('api::category.category').findMany({
                filters:{},
                status:'published',
                populate:{
                    blogs:{
                        populate:['author']
                    }
                }
            })

            ctx.status=200;
            ctx.body={
                data:categories
            }
        }catch(error){
            ctx.body=error
        }
    }
}