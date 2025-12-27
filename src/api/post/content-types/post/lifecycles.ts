export default{
    // async beforeCreate(params)
    // {
    //     console.log("ADMIN USER ID", params.data);
    //     // find the Admin User who is about to create the Post
    //     const admminUserId = params.data.createdBy;
    //     // find the corresponding Author
        
    //     const author = await strapi.documents('api::author.author').findFirst({
    //         filters: {
    //           admin_user: {
    //             documentId: {
    //               $eq: admminUserId.documentId
    //             }
    //         }
    //       }
    //     });
    //     // update the data payload of the request for creating the new post
    //     // by adding the Author to the 'author' relation field
    //     params.data.author.connect = [...params.data.author.connect,author.id];
    // }
}