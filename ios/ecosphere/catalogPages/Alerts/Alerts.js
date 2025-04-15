
import PreviewPage from './pages/PreviewPage';
import RequestPage from './pages/RequestPage';
import useAlertHelpers from './useAlertHelpers';
import { useDispatch, useSelector } from 'react-redux';
import { useUniversalState } from '../../../Context';
import { replaceEventColor } from '../../slices/projectRenderSlice';
import Picker from '../../../universalComponents/Picker';
import PickerV2 from '../../../universalComponents/PickerV2';
import DataCenter from './pages/DataCenter';
import useProjectHelpers from '../Projects/useProjectHelpers';
import DataCenterCalendar from './pages/DataCenterCalendar';
import NewEvent from './pages/NewEvent';
import Invite from './pages/Invite';
import Location from './pages/Location';


const Alerts = () => {
  const {
    getResponsiveHeight,
    getResponsiveWidth,
		deviceHeight,
		deviceWidth,
		orgCode,
		isTablet,
  } = useUniversalState();

  const helpers = useAlertHelpers()

  const {
    showPreview,
    showDCDrag, setShowDCDrag,
    showDCCalendar, setShowDCCalendar,
    showNewEvent, setShowNewEvent,
    showInvite,
    showLocation, setShowLocation,
    showColorPicker, setShowColorPicker,
    eventColor,



    eventColors,




  } = helpers

  const dispatch = useDispatch();

  return (
    <>
      <DataCenter useAlertHelpers={helpers} />

      {showDCCalendar && <DataCenterCalendar useAlertHelpers={helpers} />}

      {showNewEvent && <NewEvent useAlertHelpers={helpers} />}

      {showInvite && <Invite useAlertHelpers={helpers} />}

      {showLocation && <Location useAlertHelpers={helpers} />}

      {showColorPicker && 
        <PickerV2
          name='Select Color'
          selected={eventColor}
          toggler={setShowColorPicker}
          auto={true}
          set={dispatch(replaceEventColor(eventColor))}
          items={eventColors.map(color => (
            {
              label: color.label,
              value: color
            }
          ))}
        >
          <View style={{
            height: getResponsiveHeight(18),
            width: getResponsiveWidth(18),
            borderRadius: 2, 
            backgroundColor: eventColor.color,
          }}/>
        </PickerV2>
      }

      {/* {showPreview && <PreviewPage useAlertHelpers={helpers} />} */}
    </>
  );
};

export default Alerts;
