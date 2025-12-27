/**
 * is-admin policy
 */

export default (policyContext, config, { strapi }) => {
    // Add your own logic here.
    // strapi.log.info('In is-admin policy.');
    // const role = policyContext.state.user.role.code; // 'Administrator'
    console.log("L", config);
    console.log("PC", policyContext.state.user.role.code);
    const {userRole} = config;
    const isEligible = policyContext.state.user && policyContext.state.user.role.code == userRole;
    if(isEligible){
      return true;
    }
    // if(role === 'Administrator'){
    //   return true;
    // }
    // const canDoSomething = true;

    // if (canDoSomething) {
    //   return true;
    // }

    return false;
};
