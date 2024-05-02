import { useGlobalState } from '../Context';

import { useUniversalState } from '../../Context';

import Picker from '../../universalComponents/Picker';
import useGalleryHelpers from './useGalleryHelpers.js.js';
import GalleryEdit from './pages/GalleryEdit';
import GalleryStatic from './pages/GalleryStatic';
import { View } from 'react-native';

const Gallery = () => {
  const { 
    date1, 
    setDate1, 
    date2, 
    setDate2, 
  } = useGlobalState();

  const {
    stationData,
    stationID,
  } = useUniversalState();

  const helpers = useGalleryHelpers()
  const {
    dir, setDir,
    dateDropdown,
    dropdown1, setDropdown1,
    dropdown2, setDropdown2,
    directionDropdown, setDirectionDropdown,
    photoStationDropdown, setPhotoStationDropdown,
    editing,



    dirMap,



    handleStationPickerChange,
  } = helpers


  return (
    <View>
      {editing && <GalleryEdit useGalleryHelpers={helpers} />}
      {!editing && <GalleryStatic useGalleryHelpers={helpers} />}
      {dropdown1 &&
        <Picker
          selected={date1}
          set={setDate1}
          items={dateDropdown}
          toggler={setDropdown1}
          name={date1.length ? 'Change Date' : 'Select a Date'}
        />
      }
      {dropdown2 &&
        <Picker
          selected={date2}
          set={setDate2}
          items={dateDropdown}
          toggler={setDropdown2}
          name={date2.length ? 'Change Date' : 'Select Date'}
        />
      }
      {photoStationDropdown &&
        <Picker
          selected={stationID}
          set={handleStationPickerChange}
          items={stationData.map((station) => {
            return { label: station.stationName, value: station.stationID };
          })}
          toggler={setPhotoStationDropdown}
          name='Change Photo Station'
        />
      }
      {directionDropdown &&
        <Picker
          selected={dir}
          set={setDir}
          items={dirMap}
          toggler={setDirectionDropdown}
          name='Change Cardinal Direction'
        />
      }
    </View>
  );
};


export default Gallery;
