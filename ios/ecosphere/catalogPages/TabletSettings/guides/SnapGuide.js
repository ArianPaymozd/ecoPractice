import {
  Text,
  View,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { useUniversalState } from '../../../../Context';

import EcoBack from '../../../assets/icons/EcoBack.svg';

import SlideUp from '../../../../universalComponents/SlideUp';
import SvgButton from '../../../../ecoUI/SvgButton';

const SnapGuide = ({useSettingsHelpers}) => {

  const {
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState();

  const {
    setSelectedSetting,



    styles,
  } = useSettingsHelpers;

  return (
    <SlideUp toggler={() => setSelectedSetting('')} padding={true}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginTop: getResponsiveHeight(56),
          marginBottom: getResponsiveHeight(26),
        }}
      >
        <View style={{ marginRight: getResponsiveWidth(14) }}>
          <SvgButton
            onPress={() => {
              setSelectedSetting('');
            }}
          >
            <EcoBack />
          </SvgButton>
        </View>
        <Text style={{ ...styles.header }}>ecoSnap Guide</Text>
      </View>
      <ScrollView style={{ height: getResponsiveHeight(700) }}>
        <Pressable>
          <Text style={{ ...styles.guideText, marginTop: getResponsiveHeight(40), marginBottom: getResponsiveHeight(12) }}>
            Welcome to EcoSnap™! Now that you{'’'}ve accessed your photo station, let's take you through the
            ropes of the app.{'\n\n'}
            *Please note that you{'’'}re able to return to EcoSphere™ at any time by clicking the exit door icon
            on the top left of the screen.{'\n\n'}
          </Text>

          <View style={{ borderWidth: 0.5, borderColor: 'rgba(204,204,204,0.6)' }}></View>

          <Text
            style={{ ...styles.guideHeader, textAlign: 'center', marginTop: getResponsiveHeight(36), textDecorationLine: 'underline' }}
          >
            Upload Tab
          </Text>

          <Text style={{ ...styles.guideText, marginTop: getResponsiveHeight(28) }}>
            You{'’'}re able to upload your own photo set 3 ways: Camera, Auto, and Manual. You can access this
            feature from the app{'’'}s opening screen (when you open a new photo station asset through
            EcoSphere™) OR the Upload tab itself upon selecting the appropriate photo station within EcoSnap™:
            {'\n\n'}
            <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Camera</Text>: Camera uploading
            allows you to take a brand new photo set from your mobile device by following a prompt.{'\n'}
            {'\u2022'} To begin camera uploading, select or switch to the “Camera” tab/option.{'\n'}
            {'\u2022'} Remember to turn your camera sideways, a prompt should appear at the top of your screen
            directing you on which direction to face and take a picture of. Repeat this step for all 8 cardinal
            directions!{'\n'}
            {'\u2022'} Once all 8 cardinal directions have been snapped, press the “Upload” button to complete the
            process.{'\n\n'}
            <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Auto</Text>: Auto uploading allows
            you to select 8 pre taken images (from one photo set) from your mobile device{'’'}s photo album and
            upload them. EcoSnap™ will sort out the directions from the 8 images selected as well as the date
            from when they were taken in the process of uploading them and label them appropriately.{'\n'}
            {'\u2022'} To begin auto uploading, select or switch to the “Auto” tab.{'\n'}
            {'\u2022'} Your phone{'’'}s photo gallery will open, prompting you to select the 8 images you wish to
            upload.{'\n'}
            {'\u2022'} Once loaded, your directions and dates for the selected photos will be sorted for you.
            {'\n'}
            {'\u2022'} Press “Upload” to complete the upload process. Give it some time to process and load up.
            The process will then be completed.{'\n\n'}
            <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Manual</Text>: Manual upload grants
            you control over assigning images to the directions and date you desire.{'\n'}
            {'\u2022'} To begin manual uploading, select or switch to the “Manual” tab.{'\n'}
            {'\u2022'} Locate a direction you wish to upload to, and select an image to match said direction.
            Repeat this process for all 8 cardinal directions.{'\n'}
            {'\u2022'} Select a date for when the photo set was taken.{'\n'}
            {'\u2022'} Press “Upload” to complete the upload process. Give it some time to process and load up.
            The process will then be completed.{'\n\n'}
            The Upload tab also allows you to create a new photo station by pressing the blue “New Photo Station”
            button.{'\n\n'}
          </Text>

          <View style={{ borderWidth: 0.5, borderColor: 'rgba(204,204,204,0.6)' }}></View>

          <Text
            style={{ ...styles.guideHeader, textAlign: 'center', marginTop: getResponsiveHeight(36), textDecorationLine: 'underline' }}
          >
            Gallery Tab
          </Text>

          <Text style={{ ...styles.guideText, marginTop: getResponsiveHeight(28) }}>
            The Gallery tab serves as a way for you to view all the photos you{'’'}ve taken and uploaded to
            EcoSnap™. The Gallery is split into 2 main features: Gallery and Edit.{'\n\n'}
          </Text>

          <Text style={{ ...styles.guideSubHeader, textDecorationLine: 'underline' }}>Gallery</Text>

          <Text style={{ ...styles.guideText, marginTop: getResponsiveHeight(8) }}>
            The gallery itself has 2 sections to it, these are intended to display two images side by side for
            comparison purposes. The available features for this screen are as follows:{'\n\n'}
            {'\u2022'}{' '}
            <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Change Photo Station</Text>: Change
            the photo station you{'’'}re viewing by selecting the photo station dropdown filter.{'\n'}
            {'\u2022'}{' '}
            <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Change cardinal directions</Text>:
            Change the direction of your images by selecting the direction dropdown filter.{'\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Change date</Text>: Change
            the date of your images by selecting the date dropdown filter.{'\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Edit</Text>: Select the
            blue “Edit” button to enter edit mode.{'\n\n'}
          </Text>

          <Text style={{ ...styles.guideSubHeader, textDecorationLine: 'underline' }}>Edit Mode</Text>

          <Text style={{ ...styles.guideText, marginTop: getResponsiveHeight(8) }}>
            Edit mode allows you to update the information of your images. The available features are as follows:
            {'\n\n'}
            {'\u2022'}{' '}
            <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Photo station name change</Text>:
            Change the name of your photo station by selecting its name at the top (next to the blue pencil).
            {'\n'}
            {'\u2022'}{' '}
            <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Change cardinal directions</Text>:
            Change the direction of your images by selecting the direction dropdown filter.{'\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Change date</Text>: Change
            the date of your images by selecting the date dropdown filter.{'\n'}
            {'\u2022'}{' '}
            <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Replace/Update image</Text>: Update
            your image by selecting the blue “Replace” button and locating your new image in your phone{'’'}s
            photo album.{'\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Caption</Text>: Add or
            change a caption for an image.{'\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Cancel/Save</Text>: Cancel
            or save your progress made to your images.{'\n\n'}
          </Text>

          <View style={{ borderWidth: 0.5, borderColor: 'rgba(204,204,204,0.6)' }}></View>

          <Text
            style={{ ...styles.guideHeader, textAlign: 'center', marginTop: getResponsiveHeight(36), textDecorationLine: 'underline' }}
          >
            Map Tab
          </Text>

          <Text style={{ ...styles.guideText, marginTop: getResponsiveHeight(28) }}>
            The Map tab acts as a visual guide for you to locate all your photo stations within your project. Each
            pin represents a photo station. Let me explain the features:{'\n\n'}
            <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Red pins</Text> are photo stations
            that have a designated location attached to them. Locations are shown in coordinate form:{'\n\n'}
            {'\u2022'} Pressing on a red pin allows you to relocate it by dragging and dropping the pin.{'\n'}
            {'\u2022'} You can also find a general location to bring your pin to by utilizing the search bar.
            {'\n'}
            {'\u2022'} Undo: Undo your actions by pressing the rounded back arrow on the bottom right.{'\n'}
            {'\u2022'} Center: Center yourself to your pin by pressing the pointed arrow button on the bottom
            right.{'\n\n'}
            <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Gray pins</Text> are photo stations
            that have an unspecified location and have yet to be placed. Locations are shown in coordinate form:
            {'\n\n'}
            {'\u2022'} Gray pins are pins without a set location. Initially, all gray pins will be stacked on top
            of one another, with the amount of pins being denoted by a number at the top of the pin.{'\n'}
            {'\u2022'} Pressing on a gray pin will trigger a popup, allowing you to select a specific pin you want
            to relocate via dragging and dropping the pin.{'\n'}
            {'\u2022'} You can also find a general location to bring your pin to by utilizing the search bar.
            {'\n'}
            {'\u2022'} Undo: Undo your actions by pressing the circular back arrow on the bottom right.{'\n'}
            {'\u2022'} Center: Center yourself to your pin by pressing the pointed arrow button on the bottom
            right.{'\n\n'}
          </Text>

          <View style={{ borderWidth: 0.5, borderColor: 'rgba(204,204,204,0.6)' }}></View>

          <Text
            style={{ ...styles.guideHeader, textAlign: 'center', marginTop: getResponsiveHeight(36), textDecorationLine: 'underline' }}
          >
            Export Tab
          </Text>

          <Text style={{ ...styles.guideText, marginTop: getResponsiveHeight(28), marginBottom: getResponsiveHeight(20) }}>
            The Export tab is dedicated to allow for the export of imported images on a pre-designed template to
            best display necessary information. This tab is intended for those who wish to export their work and
            share when the team. The available features are as follows:{'\n\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Image selection</Text>:
            Each imported photo contains info on their cardinal direction, photo station, and date. Selecting an
            image you wish to export will highlight it blue.{'\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Filter</Text>: Filter
            through all photo sets to find the ones you need. The filter offers 3 filtering options: Date,
            Cardinal Direction, and Photo Station.{'\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Select All</Text>: Select
            all imported images in one go (regardless of whether filters are applied).{'\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Preview:</Text> Preview
            how your selected images will display on a document by selecting the eye icon on the top right. You
            can also export your document on this screen.{'\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Export</Text>: Finalize
            and export your images for sharing via the export icon on the top right. The amount of images selected
            will be displayed alongside the icon. Selecting the icon will trigger a popup, allowing you to review
            the images you{'’'}ve selected for export and remove any prior to finalizing.
          </Text>
        </Pressable>
      </ScrollView>
    </SlideUp>
  );
};

export default SnapGuide;
