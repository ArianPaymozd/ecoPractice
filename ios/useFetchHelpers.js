// CREATE

import AsyncStorage from '@react-native-async-storage/async-storage';
import Config from './Config';
import { useUniversalState } from './Context';
const REACT_APP_ECOSPHERE_SERVER = Config.ECOSPHERE_SERVER;

const useInfoHelpers = () => {
  const {
    setLogo,
    userEmail,
    setOrgCode,
    setOrgs,
    setPermissions,
    setRoles,
    roles,
    permissions,
    orgCode,
    setOrg,
    setUserRole,
    projectID,
    setTransferRequests,
  } = useUniversalState();


  const fillOrgInfo = async (email = userEmail) => {
    const orgData = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/user/org`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ userEmail: email }),
    });
    const { orgs, lastOrg } = await orgData.json();
    setOrgs(orgs);
    if (orgs.length === 0) {
      return
    } else {
      const curOrg =
        lastOrg && orgs.filter((org) => org.orgCode === lastOrg).length ?
          orgs.filter((org) => org.orgCode === lastOrg)[0]
        : orgs[0];
      const transferRequestsData = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/transfer/get`, {
        method: 'POST',
        headers: {
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ orgCode: curOrg.orgCode }),
      });
      const transferRequests = await transferRequestsData.json();
      setTransferRequests(transferRequests);
      setOrgCode(curOrg.orgCode);
      setOrg(curOrg);
      if (curOrg.logo) setLogo(curOrg.logo);
      if (curOrg.customerID) await AsyncStorage.setItem('customerID', JSON.stringify(curOrg.customerID));
    }
    return lastOrg
  };

  const fillPermissionInfo = async (email = userEmail) => {
    const permissionsData = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/permissions/get-user`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email: email }),
    });
    const permissions = await permissionsData.json();
    setPermissions(permissions);
  }

  const fillRoleInfo = async (code = orgCode, email = userEmail) => {
    const rolesData = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/roles/get`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ orgCode: code }),
    });
    const roles = await rolesData.json();
    const role = roles.find((role) => role.email === email)
    // console.log("ROLES", roles)
    setUserRole(role)
    setRoles(roles);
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




