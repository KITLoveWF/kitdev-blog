import { resolve } from "path";

// export default{
//     likePostMutation:`
//     type Mutation {
//               likePost(id: ID!): PostEntityResponse
//           }
//     `,
//     getLikePostResolver:(strapi)=>{
//         const resolverFunction = async (parent,args,ctx,info)=>{
//             // resolver implementation
//             const {id:postId} = args;
//             const userId = ctx.state.user.id;
//             const likedPost = await strapi
//                                     .service('api::post.post')
//                                     .likePost({postId, userId});
//             const {toEntityResponse} = strapi
//                                       .plugin('graphql')
//                                       .service('format')
//                                       .returnTypes;
//             const formattedResponse = toEntityResponse(likedPost,{
//               args,
//               resourceUID:"api::post.post"
//             })
//             return formattedResponse;

//         };
//         return resolverFunction;
//     },
//     likePostMutationConfig:{
//         auth:{
//             scope:["api::post.post.likePost"],
//         },
//     },
// }
export const likePostMutation = `
  type Mutation {
    likePost(id: ID!): PostEntityResponse
  }
`;
export const getLikePostResolver = (strapi) => {
  return async (parent,args,ctx,info) => {
    const { id: postId } = args;
    const userId = ctx.state.user.id;

    const likedPost = await strapi
      .service('api::post.post')
      .likePost({ postId, userId });

    const { toEntityResponse } = strapi
      .plugin('graphql')
      .service('format')
      .returnTypes;

    return toEntityResponse(likedPost, {
      args,
      resourceUID: 'api::post.post',
    });
  };
};
export const likePostMutationConfig = {
  auth: {
    scope: ['api::post.post.likePost'],
  },
};