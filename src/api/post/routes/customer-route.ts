import { config } from "process";

export default{
    routes: [
    {
      method: 'GET',
      path: '/posts/example',
      handler: 'api::post.post.exampleAction',
    //   config:{
    //     find:{
    //         policies:[{name:'is-admin',config:{userRole:'Author'}}],
    //     }
    // }
    }
  ]
}