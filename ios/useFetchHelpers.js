// CREATE

import AsyncStorage from '@react-native-async-storage/async-storage';
import Config from './Config';
import { useUniversalState } from './Context';
import { replaceLogo, replaceOrg, replaceOrgCode, replaceOrgs, replaceRoles } from './slices/orgDataSlice';
import { useDispatch } from 'react-redux';
import { replacePermissions } from './slices/permissionsSlice';
import { replaceTransferRequests, replaceUserRole } from './slices/globalDataSlice';
import { getProjectUser } from './ecosphere/LocalData/controllers/permissionsControllers';
const REACT_APP_ECOSPHERE_SERVER = Config.ECOSPHERE_SERVER;

const useInfoHelpers = () => {
  const {
    userEmail,
    roles,
    permissions,
    orgCode,
    projectID,
  } = useUniversalState();

  const dispatch = useDispatch();

  const fillOrgInfo = async (email = userEmail) => {
    // const orgData = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/user/org`, {
    //   method: 'POST',
    //   headers: {
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({ userEmail: email }),
    // });
    // const { orgs, lastOrg } = await orgData.json();
    const User = JSON.parse(await AsyncStorage.getItem('User'));
    const Orgs = JSON.parse(await AsyncStorage.getItem('Orgs'));
    dispatch(replaceOrgs(Orgs));
    if (Orgs.length === 0) {
      return
    } else {
      const curOrg =
      User.lastOrg && Orgs.filter((org) => org.orgCode === User.lastOrg).length ?
          Orgs.filter((org) => org.orgCode === User.lastOrg)[0]
        : Orgs[0];
      const transferRequestsData = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/transfer/get`, {
        method: 'POST',
        headers: {
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ orgCode: curOrg.orgCode }),
      });
      const transferRequests = await transferRequestsData.json();
      dispatch(replaceTransferRequests(transferRequests));
      dispatch(replaceOrgCode(curOrg.orgCode));
      dispatch(replaceOrg(curOrg));
      if (curOrg.logo) dispatch(replaceLogo(curOrg.logo));
      if (curOrg.customerID) await AsyncStorage.setItem('customerID', JSON.stringify(curOrg.customerID));
    }
    return User.lastOrg
  };

  const fillPermissionInfo = async (email = userEmail) => {
    // const permissionsData = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/permissions/get-user`, {
    //   method: 'POST',
    //   headers: {
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({ email: email }),
    // });
    // const permissions = await permissionsData.json();
    const permissions = await getProjectUser({email});
    dispatch(replacePermissions(permissions));
  }

  const fillRoleInfo = async (code = orgCode, email = userEmail) => {
    // const rolesData = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/roles/get`, {
    //   method: 'POST',
    //   headers: {
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({ orgCode: code }),
    // });
    const roles = JSON.parse(await AsyncStorage.getItem('Roles'));
    const role = roles.find((role) => role.email === email)
    // console.log("ROLES", roles)
    dispatch(replaceUserRole(role))
    dispatch(replaceRoles(roles));
  }

  const getRoleAttribute = async (email, attribute) => {
    return roles.find((role) => role.email === email)[attribute];
  }

  const getPermissionAttribute = async (email, attribute) => {
    return permissions.find((permission) => permission.email === email)[attribute];
  }

  return {
    fillOrgInfo,
    fillPermissionInfo,
    fillRoleInfo,
    getRoleAttribute,
    getPermissionAttribute
  };
}

export default useInfoHelpers




