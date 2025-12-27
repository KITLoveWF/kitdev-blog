/**
 * post controller
 */

import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::post.post'
  ,({ strapi }) =>  ({
 
  // solution 1: fetched all posts and filtered them afterwards
  // async find(ctx){
  //   // fetch all posts (including premium ones)
  //   const {data,meta} = await super.find(ctx);
  //   console.log("CTX", data);
  //   if(ctx.state.user) return {data,meta};
  //   // not authenticated 
  //   const filteredData = data.filter((post) => !post.premium);
  //   return {data:filteredData,meta};


  // }
  // solution 2: rewite the action to fetch only needed posts
  // async find (ctx){
  //   // const isRequestingNonPremium = ctx.query.filters && ctx.query.filters.premium == false;
  //   // if the request is authenticated
  //   if(ctx.state.user) {
  //     ctx.query = {...ctx.query,filters:{
  //       ...ctx.query.filters as Object,
  //       premium: false
  //     }};
  //     return await super.find(ctx);
  //   }
  //   // if the request is public..
  //   // ...let s call the underlying service with an additional filter param premium = false
  //   // post?filters[premium][$eq]=false
  //   const filteredPosts = await strapi.service('api::post.post').find({
  //     filters: {premium: { $eq: false }},
  //   })
  //   const sanitizedPosts = await this.sanitizeOutput(filteredPosts, ctx);

  //   return sanitizedPosts;
  // }
  // solution 3: 
  async find(ctx){
      if(ctx.state.user) {
      ctx.query = {...ctx.query,filters:{
        ...ctx.query.filters as Object,
        premium: false
      }};
      return await super.find(ctx);
    }
    const publicPosts = await strapi.service('api::post.post').findPublic(ctx.query);
    const sanitizedPosts = await this.sanitizeOutput(publicPosts, ctx);
    return sanitizedPosts;
  },
  async findOne(ctx){
    if(ctx.state.user) {
      return await super.findOne(ctx);
    }
    const {id} = ctx.params;
    const {query} = ctx;
    const postIfPublic = await strapi.service('api::post.post').findOneIfPublic({id, query});
    const sanitizedPost = await this.sanitizeOutput(postIfPublic, ctx);
    return this.transformResponse(sanitizedPost);
  },
  async likePost(ctx){
    // console.log("LIKE POST CTX");
    // const {id} = ctx.params;
   
    // if(!ctx.state.user) return ctx.forbidden('You must be logged in to like a post.');

    const user = ctx.state.user; //user try to like the post
    const postId = ctx.params.id; //post to be liked
    const {query} = ctx;
    console.log("LIKE POST CTX", user, postId);
    const updatedPost = await strapi.service('api::post.post').likePost({postId, userId: user.documentId, query});
    const sanitizedPost = await this.sanitizeOutput(updatedPost, ctx);
    return this.transformResponse(sanitizedPost);
  },


  // Method 1: Creating an entirely custom action
  async exampleAction(ctx) {
    await strapi.service('api::post.post').exampleService({parameter: 'value'});
    console.log("HHH");
    try {
      ctx.body = 'ok';
    } catch (err) {
      ctx.body = err;
    }
  },

  // Method 2: Wrapping a core action (leaves core logic in place)
  // async find(ctx) {
  //   // some custom logic here
  //   ctx.query = { ...ctx.query, local: 'en' }
  //   console.log("hh",ctx);

  //   // Calling the default core action
  //   const { data, meta } = await super.find(ctx);

  //   // some more custom logic
  //   meta.date = Date.now()

  //   return { data, meta };
  // },

//   // Method 3: Replacing a core action with proper sanitization
  // async find(ctx) {
  //   // validateQuery (optional)
  //   // to throw an error on query params that are invalid or the user does not have access to
  //   await this.validateQuery(ctx); 

  //   // sanitizeQuery to remove any query params that are invalid or the user does not have access to
  //   // It is strongly recommended to use sanitizeQuery even if validateQuery is used
  //   const sanitizedQueryParams = await this.sanitizeQuery(ctx);
  //   const { results, pagination } = await strapi.service('api::post.post').find(sanitizedQueryParams);

  //   // sanitizeOutput to ensure the user does not receive any data they do not have access to
  //   const sanitizedResults = await this.sanitizeOutput(results, ctx);

  //   return this.transformResponse(sanitizedResults, { pagination });
  // },
  // async findOne(ctx) {
  //   const { id } = ctx.params;
  //   const { query } = ctx;
  //   console.log("FF", id, query);
  //   const entity = await strapi.service('api::post.post').findOne(id, query);
  //   const sanitizedEntity = await this.sanitizeOutput(entity, ctx);
  //   return this.transformResponse(sanitizedEntity);
  // }
})
);
