import type { StrapiApp } from '@strapi/strapi/admin';
// import Logo from './extensions/Logo.jpg';


export default {
  config: {
    locales: [
      // 'ar',
      // 'fr',
      // 'cs',
      // 'de',
      // 'dk',
      // 'es',
      // 'he',
      // 'id',
      // 'it',
      // 'ja',
      // 'ko',
      // 'ms',
      // 'nl',
      // 'no',
      // 'pl',
      // 'pt-BR',
      // 'pt',
      // 'ru',
      // 'sk',
      // 'sv',
      // 'th',
      // 'tr',
      // 'uk',
      'vi',
      // 'zh-Hans',
      // 'zh',
    ],
    // auth: { // Replace the Strapi logo in auth (login) views
    //   logo: Logo,
    // },
    // menu: { // Replace the Strapi logo in the main navigation
    //   logo: Logo,
    // },
    // head:{
    //   favicon: Logo,
    // },
    // theme:{
    //   // colors:{
    //   //   primary600:'#4A6EFF',
    //   // },
    //   light: {
    //     colors: {
    //       primary600: '#4A6EFF',
    //     },
    //   },
    //   dark: {
    //     colors: {
    //       primary600: '#9DB2FF',
    //     },
    //   },
    // }
  },
  bootstrap(app: StrapiApp) {
    console.log(app);
  },
};
