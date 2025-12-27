import type { Core } from '@strapi/strapi';

const controller = ({ strapi }: { strapi: Core.Strapi }) => ({
  index(ctx) {
    console.log('Welcome to Strapi with GitHub Projects Plugin!');
    ctx.body = strapi
      .plugin('github-projects')
      // the name of the service file & the method.
      .service('service')
      .getWelcomeMessage();
  },
});

export default controller;
