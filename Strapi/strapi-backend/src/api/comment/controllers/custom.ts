export default {
  commentList: async (ctx, next) => {
    try {
      const comments = await strapi.documents("api::comment.comment").findMany({
        filters: {},
        status: "published",
        populate: ["blog", "author", "app_user"],
      });
      ctx.status = 200;
      ctx.body = {
        data: comments,
      };
    } catch (err) {
      ctx.status = 500;
      ctx.body = err;
    }
  },

  addUserComment: async (ctx, next) => {
    try {
      //console.log("Hi from addUserComment")
      const user = ctx.state.user;
      //console.log("User",user)
      if (!user) {
        return ctx.unauthorized("You must be logged in to comment.");
      }

      const { title, content, blog } = ctx.request.body.data;
      console.log("Title",title)

      const newComment = await strapi.entityService.create("api::comment.comment",
        {
          data: {
            title,
            content,
            blog,
            users_permissions_user: user.id,
            postedAt: new Date(),
          },
          populate: ["users_permissions_user", "blog"],
        }
      );
      ctx.status=200;
      ctx.body = {
      data: newComment,
      message: "Comment created successfully."
    }


    } catch (err) {
      ctx.status = 500;
      ctx.body = err;
    }
  },
};
