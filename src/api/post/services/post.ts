/**
 * post service
 */

import { data } from '@remix-run/router';
import { factories } from '@strapi/strapi';

export default factories.createCoreService('api::post.post'
  , ({ strapi }) => ({
    // Method 1: Creating an entirely custom service
//   async exampleService(...args) {
//     console.log("AAA", args);
//     let response = { okay: true }

//     if (response.okay === false) {
//       return { response, error: true }
//     }

//     return response
//   },
//    // Method 2: Wrapping a core service (leaves core logic in place)
//   async find(...args) {  
//     // Calling the default core controller
//     const { results, pagination } = await super.find(...args);

//     // some custom logic
//     results.forEach(result => {
//       result.counter = 1;
//     });

//     return { results, pagination };
//   },
// //    // Method 3: Replacing a core service
//   async findOne(documentId, params = {}) {
//      return strapi.documents('api::post.post').findOne(documentId, this.getFetchParams(params));
//   }
    async findPublic(agrs) {
      const newQuery = {
        ...agrs,
        filters: {
          ...agrs.filters,
          premium: false,
        },
      };
      return await strapi.entityService.findMany('api::post.post',newQuery);
    },
    async findOneIfPublic(agrs) {
      const {id,query} = agrs;
      const post = await strapi.service('api::post.post').findOne(id,query);
      if(post.premium === false){
        return post;
      }
      return null;
    },
    async likePost(agrs){
      const {postId, userId, query} = agrs;
      // use underlying entity service API to fetch the post and in particular, its likedBy property
      const postToLike = await strapi.documents('api::post.post').findOne({
        documentId: postId,
        populate:['likedBy'],
      } );
      //use underlying entity service API to update the current post with the new relation
      const post =  await strapi.documents('api::post.post').update({
        documentId: postId,
        data:{
          likedBy:[...postToLike.likedBy, userId],
        },
        ...query,
      })
     
      
      return post;
    },


})
);
