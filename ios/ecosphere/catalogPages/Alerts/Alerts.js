
import PreviewPage from './pages/PreviewPage';
import RequestPage from './pages/RequestPage';
import useAlertHelpers from './useAlertHelpers';
import DataCenter from './pages/DataCenter';
import useProjectHelpers from '../Projects/useProjectHelpers';
import DataCenterCalendar from './pages/DataCenterCalendar';
import NewEvent from './pages/NewEvent';
import Invite from './pages/Invite';
import Location from './pages/Location';


const Alerts = () => {

  const helpers = useAlertHelpers()

  const {
    showPreview,
    showDCDrag, setShowDCDrag,
    showDCCalendar, setShowDCCalendar,
    showNewEvent, setShowNewEvent,
    showInvite,
    showLocation, setShowLocation,
  } = helpers



  return (
    <>
      <DataCenter useAlertHelpers={helpers} />

      {showDCCalendar && <DataCenterCalendar useAlertHelpers={helpers} />}

      {showNewEvent && <NewEvent useAlertHelpers={helpers} />}

      {showInvite && <Invite useAlertHelpers={helpers} />}

      {showLocation && <Location useAlertHelpers={helpers} />}

      {/* {showPreview && <PreviewPage useAlertHelpers={helpers} />} */}
    </>
  );
};

export default Alerts;
