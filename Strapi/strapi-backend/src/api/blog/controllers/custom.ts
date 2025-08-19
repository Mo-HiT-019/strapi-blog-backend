/**
 * A set of functions called "actions" for `custom`
 */

export default {
  blogList: async (ctx, next) => {
    try {

      console.log("Auth header:",ctx.request.header.authorization);

      const blogs = await strapi.documents('api::blog.blog').findMany({
        filters:{},
        status:'published',
        //populate:['seo','seo.og_image','author','comments','subContent','subContent.image',] ,
        populate:{
          seo:{
            populate:['og_image']
          },
          author:true,
          comments:{
            populate:['app_user']
          },
          subContent:{
            populate:['image']
          }
        },
        comments:{
          populate:['app-user','author']
        }    
      })

      ctx.status=200;
      ctx.body={
        data:blogs
      }
    } catch (err) {
      ctx.body = err;
    }
  },
  findBySlug:async(ctx,next)=>{


    try {
      const {slug}=ctx.params;

      const findBlog = await strapi.documents('api::blog.blog').findFirst({
        filters:{
          slug
        },
        populate:['author','categories','comments','subContent','likes']

      })

      if(!findBlog){
        ctx.status = 404;
        ctx.body={
          error:'Blog not found'
        }

        return
      }

      ctx.status =200;
      ctx.body={
        data:findBlog
      }

    } catch (error) {
       ctx.body = error;
    }
    

  }
};
