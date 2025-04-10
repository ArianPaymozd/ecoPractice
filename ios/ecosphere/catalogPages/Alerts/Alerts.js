
import PreviewPage from './pages/PreviewPage';
import RequestPage from './pages/RequestPage';
import useAlertHelpers from './useAlertHelpers';
import DataCenter from './pages/DataCenter';
import useProjectHelpers from '../Projects/useProjectHelpers';
import DataCenterCalendar from './pages/DataCenterCalendar';
import NewEvent from './pages/NewEvent';


const Alerts = () => {

  const helpers = useAlertHelpers()

  const {
    showPreview,
    showDCDrag, setShowDCDrag,
    showDCCalendar, setShowDCCalendar,
    showNewEvent, setShowNewEvent,
  } = helpers



  return (
    <>
      <DataCenter useAlertHelpers={helpers} />

      {showDCCalendar && <DataCenterCalendar useAlertHelpers={helpers} />}

      {showNewEvent && <NewEvent useAlertHelpers={helpers} />}

      {/* {showPreview && <PreviewPage useAlertHelpers={helpers} />} */}
    </>
  );
};

export default Alerts;
