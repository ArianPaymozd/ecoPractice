import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createProject,
  createStation,
  createStationObject,
  deleteProject,
  deleteStation,
  getProjects,
} from '../ecosphere/helpers/fetchHelpers';
import Config from '../Config';
import { useUniversalState } from '../Context';
import { Text, TouchableOpacity, View } from 'react-native';
import { gridArea } from '../layoutHelpers';
import { useState } from 'react';
import EcoLoading from '../assets/EcoLoading.svg';
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

const Syncing = () => {
  const {
    projectID,
    updateStations,
    getResponsiveHeight,
    getResponsiveWidth,
    setSyncing,
    syncing,
    curSyncing,
    setCurSyncing,
    orgCode,
    setProjects,
    setFiltered,
    handleDeleteAssociatedRequests
  } = useUniversalState();
  const [syncStarted, setSyncStarted] = useState(false);
  const [syncError, setSyncError] = useState('');
  const loaderRotation = useSharedValue(0);

  const getTimestamps = async (id, time) => {
    const timestampData = await fetch(`${Config.ECOSPHERE_SERVER}/api/get-asset-timestamps`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify({
        idType: 'assetID',
        id: id,
        time: time,
      }),
    });
    const timestamps = await timestampData.json();
    return timestamps;
  };

  const syncManualUpload = async (action, timestamps) => {
    const newChanges = timestamps.filter((i) => i.action === 'update' && i.key === `stationData.${action.date}`);
    if (!newChanges.length) {
      const imageArray = [];
      const stationObject = action.stationObject;
      const imageObject = action.imageObject;
      const progress = action.progress;
      const uploadProjectID = action.stationID;
      const projectID = action.projectID;
      const uploadState = action.uploadState;
      for (const dir of Object.keys(stationObject[Object.keys(stationObject)[0]])) {
        let formData = new FormData();
        let localUri = progress[dir].image;
        let filename = localUri.split('/').pop();

        // Infer the type of the image
        let match = /\.(\w+)$/.exec(filename);
        let type = match ? `image/${match[1]}` : 'image';

        formData.append('image', { uri: localUri, name: filename, type });
        formData.append(
          'data',
          JSON.stringify({
            stationID: uploadProjectID,
            projectID: projectID,
            stationObject: stationObject,
            dir: dir,
          })
        );
        const imageLinkData = await fetch(`${Config.ECOSNAP_SERVER}/api/project/initial`, {
          method: 'POST',
          headers: {
            Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          },
          body: formData,
        });
        const imageLink = await imageLinkData.json();
        stationObject[Object.keys(stationObject)[0]][dir].fileData = imageLink;
        imageArray.push({
          stationID: uploadProjectID,
          date: Object.keys(stationObject)[0],
          dir: dir,
          image: imageLink,
        });
      }
      await fetch(`${Config.ECOSNAP_SERVER}/api/projects`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        },
        body: JSON.stringify({
          date: Object.keys(stationObject)[0],
          stationID: uploadProjectID,
          stationObject: stationObject,
          images: imageArray,
        }),
      });
      if (uploadState === 'camera') {
        await fetch(`${Config.ECOSNAP_SERVER}/api/project/relocate`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          },
          body: JSON.stringify({
            coordinates: imageObject.geometry.coordinates,
            stationID: uploadProjectID,
          }),
        });
      }
    }
  };

  const syncAutoUpload = async (action, timestamps) => {
    const newChanges = timestamps.filter((i) => i.action === 'update' && i.key === `stationData.${action.date}`);
    if (!newChanges.length) {
      const imageArray = [];
      const stationObject = action.stationObject;
      const imageObject = action.imageObject;
      const progress = action.progress;
      const uploadProjectID = action.stationID;
      const projectID = action.projectID;
      for (const dir of Object.keys(stationObject[Object.keys(stationObject)[0]])) {
        let localUri = progress[dir].image;
        let filename = localUri.split('/').pop();

        // Infer the type of the image
        let match = /\.(\w+)$/.exec(filename);
        let type = match ? `image/${match[1]}` : 'image';

        // Prepare the formData
        let formData = new FormData();
        formData.append('image', { uri: localUri, name: filename, type });
        formData.append(
          'data',
          JSON.stringify({
            stationID: uploadProjectID,
            projectID: projectID,
            stationObject: stationObject,
            dir: dir,
          })
        );
        const imageLinkData = await fetch(`${Config.ECOSNAP_SERVER}/api/project/initial`, {
          method: 'POST',
          headers: {
            Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          },
          body: formData,
        });
        const imageLink = await imageLinkData.json();
        stationObject[Object.keys(stationObject)[0]][dir].fileData = imageLink;
        imageArray.push({
          stationID: uploadProjectID,
          date: Object.keys(stationObject)[0],
          dir: dir,
          image: imageLink,
        });
      }
      await fetch(`${Config.ECOSNAP_SERVER}/api/projects`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        },
        body: JSON.stringify({
          date: Object.keys(stationObject)[0],
          stationID: uploadProjectID,
          stationObject: stationObject,
          images: imageArray,
        }),
      });
      await fetch(`${Config.ECOSNAP_SERVER}/api/project/relocate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        },
        body: JSON.stringify({
          coordinates: imageObject.geometry.coordinates,
          stationID: uploadProjectID,
        }),
      });
    }
  };

  const syncRename = async (action, timestamps) => {
    const newChanges = timestamps.filter((i) => i.action === 'rename' && i.key === `stationName`);
    if (!newChanges.length) {
      const { newName, stationID } = action;
      await fetch(`${Config.ECOSNAP_SERVER}/api/project/rename`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        },
        body: JSON.stringify({
          stationID: stationID,
          newName: newName,
        }),
      });
    }
  };

  const syncImageUpdate = async (action, timestamps) => {
    const newChanges = timestamps.filter(
      (i) => i.action === 'update-image' && i.key === `stationData.${action.date}.${action.dir}.fileData`
    );
    const { image, projectID, stationID, date, dir } = action;
    if (!newChanges.length) {
      let localUri = image.uri;
      let filename = localUri.split('/').pop();

      // Infer the type of the image
      let match = /\.(\w+)$/.exec(filename);
      let type = match ? `image/${match[1]}` : image;

      // Prepare the formData
      let formData = new FormData();
      formData.append('image', { uri: localUri, name: filename, type });
      formData.append(
        'data',
        JSON.stringify({
          projectID: projectID,
          stationID: stationID,
          date: date,
          dir: dir,
          fileName: filename,
        })
      );
      await fetch(`${Config.ECOSNAP_SERVER}/api/project/update-image`, {
        method: 'POST',
        headers: {
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        },
        body: formData,
      });
    }
  };

  const syncCaptionUpdate = async (action, timestamps) => {
    const newChanges = timestamps.filter(
      (i) => i.action === 'update-caption' && i.key === `stationData.${action.date}.${action.dir}.caption`
    );
    if (!newChanges.length) {
      const { caption, stationID, date, dir } = action;
      await fetch(`${Config.ECOSNAP_SERVER}/api/project/update-caption`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        },
        body: JSON.stringify({
          stationID: stationID,
          date: date,
          dir: dir,
          caption: caption,
        }),
      });
    }
  };

  const syncProjectCreate = async (action) => {
    const { project } = action;
    delete project.users;
    const projects = await getProjects(orgCode);
    const projectExists = projects[0].projObj.some(
      (i) =>
        i.projectID === project.projectID ||
        i.projectName === project.projectName ||
        i.projectNmber === project.projectNumber
    );
    if (!projectExists) {
      await createStationObject(project.projectID);
      await createProject(project, orgCode);
    }
  };

  const syncStationCreate = async (action) => {
    const { station, uploadProjectID } = action;
    delete station.coordinates;
    const data = await fetch(`${Config.ECOSNAP_SERVER}/api/projects`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify({
        projectID: uploadProjectID,
      }),
    });
    const stations = await data.json();
    const stationExists = stations[0].projObj.some((i) => i.stationID === station.stationID);
    if (!stationExists) {
      await createStation(
        uploadProjectID,
        station.stationID,
        station.stationName,
        station.projectName,
        station.creator
      );
    }
  };

  const syncProjectArchive = async (action) => {
    const { deleteID } = action;
    await deleteProject(deleteID);
    await handleDeleteAssociatedRequests(deleteID);
  };

  const syncStationArchive = async (action) => {
    const { deleteID } = action;
    await deleteStation(deleteID);
    await handleDeleteAssociatedRequests(deleteID);
  };

  const updateProjects = async () => {
    const projectsArr = await getProjects(orgCode);
    setProjects(projectsArr[0].projObj);
    setFiltered(projectsArr[0].projObj);
  };

  const handleSyncData = async () => {
    try {
      loaderRotation.value = withRepeat(withTiming(360, { duration: 2000 }), -1, false);
      setSyncStarted(true);
      const offlineAction = JSON.parse(await AsyncStorage.getItem('offlineAction'));
      const parsed = {};
      let compressedActions = [];
      if (offlineAction.length) {
        for (let i = offlineAction.length - 1; i >= 0; i--) {
          const curAction = offlineAction[i];
          const { action, stationID } = curAction;
          if (action !== 'manual-upload' || action !== 'auto-upload' || action !== 'rename') {
            if (
              !parsed[action] ||
              !parsed[action][stationID] ||
              !parsed[action][stationID][curAction.date] ||
              !parsed[action][stationID][curAction.date][curAction.dir]
            ) {
              //do shit
              compressedActions = [curAction, ...compressedActions];
              //add to parsed
              if (!parsed[action]) parsed[action] = {};
              if (!parsed[action][stationID]) parsed[action][stationID] = {};
              if (!parsed[action][stationID][curAction.date]) parsed[action][stationID][curAction.date] = {};
              if (!parsed[action][stationID][curAction.date][curAction.dir])
                parsed[action][stationID][curAction.date][curAction.dir] = true;
            }
          } else if (action === 'rename') {
            if (!parsed[action] || !parsed[action][stationID]) {
              //do shit
              compressedActions = [curAction, ...compressedActions];
              //add to parsed
              if (!parsed[action]) parsed[action] = {};
              if (!parsed[action][stationID]) parsed[action][stationID] = true;
            }
          } else if (action === 'manual-upload' || action === 'auto-upload') {
            if (!parsed[action] || !parsed[action][stationID] || !parsed[action][stationID][curAction.date]) {
              //do shit
              compressedActions = [curAction, ...compressedActions];
              //add to parsed
              if (!parsed[action]) parsed[action] = {};
              if (!parsed[action][stationID]) parsed[action][stationID] = {};
              if (!parsed[action][stationID][curAction.date]) parsed[action][stationID][curAction.date] = true;
            }
          } else if (
            action === 'create-project' ||
            action === 'create-station' ||
            action === 'archive-project' ||
            action === 'archive-station'
          ) {
            compressedActions = [curAction, ...compressedActions];
          }
        }
        await AsyncStorage.removeItem('offlineAction');
        await AsyncStorage.removeItem('offlineData');
        const noTimestampActions = ['create-project', 'create-station', 'archive-project', 'archive-station'];
        for (const curAction of compressedActions) {
          const { action } = curAction;
          const timestamps =
            noTimestampActions.includes(action) ? [] : await getTimestamps(curAction.stationID, curAction.timestamp);
          switch (action) {
            case 'manual-upload':
              setCurSyncing('Uploading manual images...');
              await syncManualUpload(curAction, timestamps);
              break;
            case 'auto-upload':
              setCurSyncing('Uploading auto images...');
              await syncAutoUpload(curAction, timestamps);
              break;
            case 'rename':
              setCurSyncing('Renaming station...');
              await syncRename(curAction, timestamps);
              break;
            case 'update-image':
              setCurSyncing('Updating image...');
              await syncImageUpdate(curAction, timestamps);
              break;
            case 'update-caption':
              setCurSyncing('Updating caption...');
              await syncCaptionUpdate(curAction, timestamps);
              break;
            case 'create-project':
              setCurSyncing('Creating project...');
              await syncProjectCreate(curAction);
              break;
            case 'create-station':
              setCurSyncing('Creating station...');
              await syncStationCreate(curAction);
              break;
            case 'archive-project':
              setCurSyncing('Archiving project...');
              await syncProjectArchive(curAction);
              break;
            case 'archive-station':
              setCurSyncing('Archiving station...');
              await syncStationArchive(curAction);
              break;
          }
        }
      }
      await updateProjects();
      projectID && projectID.length && (await updateStations(projectID, false, true));
      cancelAnimation(loaderRotation);
      setSyncStarted(false);
      setSyncing(false);
    } catch (error) {
      setSyncError(JSON.stringify(error.message));
    }
  };

  const loaderStyles = useAnimatedStyle(() => ({
    transform: [{ rotate: `${loaderRotation.value}deg` }],
  }));

  if (!syncing) return;

  return (
    <>
      <View
        style={{
          ...gridArea(844, 9, [0, 0, 844, 9]),
          backgroundColor: 'rgba(0,0,0,0.83)',
          zIndex: 999999999999999,
        }}
      />
      <View
        style={{
          ...gridArea(844, 9, [331, 1, 512, 8]),
          backgroundColor: '#1e1e1e',
          zIndex: 999999999999999,
          paddingHorizontal: getResponsiveWidth(16),
          borderRadius: 7,
        }}
      >
        {syncStarted && (
          <Animated.View
            style={[
              {
                justifyContent: 'center',
                alignItems: 'center',
                marginTop: getResponsiveHeight(32),
              },
              loaderStyles,
            ]}
          >
            <EcoLoading />
          </Animated.View>
        )}
        <Text
          style={{
            fontSize: getResponsiveHeight(16),
            fontFamily: 'Poppins-SemiBold',
            color: '#f1f1f1',
            marginTop: getResponsiveHeight(12),
          }}
        >
          {syncStarted ? 'Syncing Data...' : 'Please Sync Data'}
        </Text>
        <Text
          style={{
            fontSize: getResponsiveHeight(13),
            fontFamily: 'Poppins-Regular',
            color: '#EDEDED',
            marginTop: getResponsiveHeight(12),
          }}
        >
          {syncStarted ?
            `Internet connection reestablished. Please wait a moment while we sync your data: ${
              syncError && syncError !== undefined && syncError.length ? syncError : curSyncing
            }`
          : 'Internet connection reestablished. Please sync your data before continuing.'}
        </Text>
        {!syncStarted && (
          <TouchableOpacity
            style={{
              borderRadius: 99,
              height: getResponsiveHeight(48),
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: getResponsiveHeight(35),
              backgroundColor: '#76b1cc',
            }}
            onPress={() => handleSyncData()}
          >
            <Text
              style={{
                fontSize: getResponsiveHeight(16),
                fontFamily: 'Poppins-SemiBold',
                color: '#f1f1f1',
              }}
            >
              Sync
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </>
  );
};

export default Syncing;
