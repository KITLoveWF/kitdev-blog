import type { Core } from '@strapi/strapi';
const config: Core.RouterConfig = {
  type: 'content-api',
  routes: [
    { // Path defined with a URL parameter
      method: 'PUT',
      path: '/posts/:id/like',
      handler: 'api::post.post.likePost',
    },
],
};
export default config;