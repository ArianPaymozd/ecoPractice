import { deleteFromAWS } from './awsHelpers';
import { deleteAA, deleteProject, deleteStation, getProjects, updateProject } from './fetchHelpers';


export const handleOpen = (animateDropdown, animate, cardProjectID, projectID) => {
  if (cardProjectID !== projectID) {
    animateDropdown.start({ transform: 'rotate(0deg)' });
    animate({ height: '3em', opacity: 1 });
  } else {
    animateDropdown.start({ transform: 'rotate(180deg)' });
    animate({ height: '18em', opacity: 1 });
  }
};

export const handleDeleteProject = async (
  cardProjectID,
  projectAAs,
  projectStations,
  setProjects,
  setFiltered,
  orgCode,
  handleSelectedProject
) => {
  await deleteProject(cardProjectID);
  for (const i in projectStations[cardProjectID]) {
    await handleDeleteStation(i, true, projectStations, cardProjectID);
  }
  const projects = await getProjects(orgCode);
  setProjects(projects[0].projObj);
  setFiltered(projects[0].projObj);
};

export const handleUpdateProject = async (idx, name, filtered) => {
  const project = filtered[idx];
  project.projectName = name;
  await updateProject(project);
};

export const handleDeleteAA = async (idx, group, projectAAs, cardProjectID, getProjectAAs) => {
  await deleteAA(projectAAs[idx].aaID);
  await deleteFromAWS(
    process.env.EXPO_PUBLIC_ECOSCAN_BUCKET,
    process.env.EXPO_PUBLIC_ECOSCAN_REGION,
    cardProjectID,
    projectAAs[idx].aaID
  );
  group !== true && getProjectAAs(cardProjectID);
};

export const handleDeleteStation = async (stationID, group, projectStations, cardProjectID, getProjectStations) => {
  await deleteStation(stationID);
  try {
    await deleteFromAWS(
      process.env.EXPO_PUBLIC_ECOSNAP_BUCKET,
      process.env.EXPO_PUBLIC_ECOSNAP_REGION,
      cardProjectID,
      stationID
    );
  } catch (err) {
    console.log(err);
  }

  group !== true && getProjectStations(cardProjectID);
};

export const handleCreate = (app, setSelectedApp, setShowCreatePage) => {
  setSelectedApp(app);
  setShowCreatePage(true);
};
