import { updateLogo, updateProfilePicture } from './fetchHelpers';
import Config from '../../Config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useUniversalState } from '../../Context';

const REACT_APP_ECOSPHERE_SERVER = Config.ECOSPHERE_SERVER;


const useAWSHelpers = () => {
  const {
    userEmail,
    orgCode,
  } = useUniversalState();

  const deleteFromAWS = async (bucket, region, projectID, subProjectID) => {
    await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/aws/delete`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        bucket: bucket,
        region: region,
        projectID: projectID,
        subProjectID: subProjectID,
      }),
    });
  };
  
  const editProfilePicture = async (userEmail, file) => {
    const imageLink = await updateProfilePicture(userEmail, file, file.name);
    return imageLink;
  };
  
  const editLogo = async (orgCode, file) => {
    const imageLink = await updateLogo(orgCode, file);
    return imageLink;
  };


  return {
    deleteFromAWS,
    editProfilePicture,
    editLogo,
  };
}

export default useAWSHelpers;

