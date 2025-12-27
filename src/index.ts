// import type { Core } from '@strapi/strapi';

import { register } from "module";
import { after } from "node:test";
//const  {likePostMutation,getLikePostResolver,likePostMutationConfig} = require("./api/post/graphql/post");
import {
  likePostMutation,
  getLikePostResolver,
  likePostMutationConfig,
} from "./api/post/graphql/post";
export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  // register(/* { strapi }: { strapi: Core.Strapi } */) {},
  register({strapi}){
    const extensionService = strapi.plugin('graphql').service('extension');
    // extensionService.shadowCRUD('api::post.post').disable();
    // extensionService.shadowCRUD('api::post.post').disableQueries();
    // extensionService.shadowCRUD('api::post.post').disableMutations();
    // extensionService.shadowCRUD('api::post.post').disableActions(['update']);
    const extension = ({ nexus }) => ({
      // Nexus
      // types: [
      //   nexus.objectType({
      //     name: 'Book',
      //     definition(t) {
      //       t.string('title');
      //     },
      //   }),
      // ],
      // plugins: [
      //   nexus.plugin({
      //     name: 'MyPlugin',
      //     onAfterBuild(schema) {
      //       console.log(schema);
      //     },
      //   }),
      // ],
      // GraphQL SDL
      typeDefs: likePostMutation,
      resolvers: {
        Mutation:{
            likePost: getLikePostResolver(strapi)
        }
      },
      resolversConfig: {
        'Mutation.likePost': likePostMutationConfig
      },
    });
    extensionService.use(extension);
  },

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  //bootstrap(/* { strapi }: { strapi: Core.Strapi } */) {},
  bootstrap({strapi}){
    // we listen to lifecycle events
    strapi.db.lifecycles.subscribe({
      models:["admin::user"], // only listen to events for this model
      async afterCreate(event){
        // create an Author instance from the fields of the Admin User
        // that has just been created
        // Extract the fields from the newlu created Admin User
        const { result, params } = event;
        const {id, firstname, lastname, email, username, createdAt, updatedAt} = result;
        
        // create the Author entry
        await strapi.documents('api::author.author').create({
          data:{
            firstname,
            lastname,
            email,
            username,
            admin_user: [id],
            createdAt,
            updatedAt
          }
        });
      },
      async afterUpdate(event){
        const {result, params} = event;
        // get the Author that corresponds
        // to the Admin User that is just been updated
        // console.log("UPDATED ADMIN USER", result);
        const correspondingAuthor = await strapi.documents('api::author.author').findFirst({
            filters: {
              admin_user: {
                documentId: {
                  $eq: result.documentId
                }
              }
            }
          });
        // console.log("CORR AUTHOR", correspondingAuthor);
        const {firstname, lastname, email, username, updatedAt} = result;
        // update the Author accordingly
        await strapi.documents('api::author.author').update({
          documentId: correspondingAuthor.documentId,
          data:{
            firstname,
            lastname,
            email,
            username,
            updatedAt
          }
        }); 
        
      }
    })
  }
};
