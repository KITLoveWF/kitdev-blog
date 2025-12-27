import type { Core } from '@strapi/strapi';
import { request } from "@octokit/request";
const getReposService = ({ strapi }: { strapi: Core.Strapi }) => ({
  getPublicRepos: async () => {
        // Following GitHub docs formatting:
    // https://developer.github.com/v3/repos/#list-organization-repositories
    const result = await request("GET /user/repos", {
      headers: {
        authorization: `token ${process.env.GITHUB_TOKEN}`,
      },
      org: "octokit",
      type: "private",
    });
    console.log(`${result.data.length} repos found.`);
    return result.data;
  },
});

export default getReposService;
