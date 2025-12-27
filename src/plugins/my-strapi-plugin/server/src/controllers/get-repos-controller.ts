import type { Core } from '@strapi/strapi';

const getReposController = ({ strapi }: { strapi: Core.Strapi }) => ({
  async index(ctx) {
    console.log('getReposController index called');
    ctx.body = await strapi
      .plugin('github-projects')
      // the name of the service file & the method.
      .service('getReposService')
      .getPublicRepos();
  },
});

export default getReposController;
