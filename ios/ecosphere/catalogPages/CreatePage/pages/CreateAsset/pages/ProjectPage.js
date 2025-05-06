import {
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Pressable,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import EcoSnapDropDownArrow from '../../../../../../ecosnap/assets/icons/EcoSnapDropDownArrow.svg';

import { gridArea } from '../../../../../../layoutHelpers';
import { LinearGradient } from 'expo-linear-gradient';

import { useGlobalState } from '../../../../../Context';
import { useUniversalState } from '../../../../../../Context';

import EcoBack from '../../../../../assets/icons/EcoBack.svg';
import EcoGrid from '../../../../../assets/icons/EcoGrid.svg';
import EcoSearch from '../../../../../assets/icons/EcoSearch.svg';
import EcoRow from '../../../../../assets/icons/EcoRow.svg';
import EcoSearchBackArrow from '../../../../../assets/icons/EcoSearchBackArrow.svg';
import EcoClearAll from '../../../../../../assets/EcoClearAll.svg';
import SvgButton from '../../../../../../ecoUI/SvgButton';
import { replaceFiltered } from '../../../../../../slices/globalDataSlice';

const ProjectPage = ({useCreatePageHelpers}) => {
  const {
    listView,
    setListView,
  } = useGlobalState();

  const {
    projects,
    getResponsiveHeight,
    getResponsiveWidth,
    deviceWidth,
  } = useUniversalState();

  const {
    setShowCreateAsset,
    setSelectingAsset,
    projectSearch, setProjectSearch,
    renderedProjects,
    searchFocusState, setSearchFocusState,
    searching, setSearching,
    sortState,




    getPixelsFromRow,
    closePage,




    handleToggleDropdown,
    handleProjectSearch,




    styles
  } = useCreatePageHelpers



  return (
    <View
      style={[
        searching && { ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: '#171717', zIndex: 20 },
        !searching && { ...gridArea(844, 9, [64, 0, 844, 9]), ...styles.slideUp, zIndex: 20 },
      ]}
    >
      <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]) }}>
        {!searching &&
          <>
            <View
              style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: getResponsiveHeight(32) }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <SvgButton
                  onPress={() => {
                    setSelectingAsset(false);
                    setShowCreateAsset(false);
                  }}
                >
                  <EcoBack />
                </SvgButton>

                <Text style={{ ...styles.header, marginLeft: getResponsiveWidth(20) }}>New Asset</Text>
              </View>

              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <SvgButton hitSlop={getResponsiveHeight(10)} onPress={() => setListView((prev) => !prev)}>
                  {!listView && <EcoRow />}
                  {listView && <EcoGrid />}
                </SvgButton>

                <SvgButton
                  hitSlop={getResponsiveHeight(10)}
                  style={{ marginLeft: getResponsiveWidth(20) }}
                  onPress={() => {
                    dispatch(replaceFiltered([]));
                    setProjectSearch('');
                    setSearching(true);
                  }}
                >
                  <EcoSearch />
                </SvgButton>
              </View>
            </View>

            <Text
              style={{ ...styles.subtitle, marginTop: getResponsiveHeight(8), marginLeft: getResponsiveWidth(33) }}
            >
              Select a project to add an asset to.
            </Text>

            <View style={{ ...gridArea(844, 9, [130, 0, 176, 9]), zIndex: 20 }}>
              <TouchableOpacity
                style={{
                  paddingHorizontal: getResponsiveWidth(16),
                  paddingVertical: getResponsiveHeight(10),
                  borderRadius: 6,
                  borderWidth: 1,
                  borderColor: '#696969',
                  backgroundColor: 'black',
                  justifyContent: 'space-between',
                  flexDirection: 'row',
                  alignItems: 'center',
                  backgroundColor: '#0d0d0d',
                }}
                onPress={() => handleToggleDropdown(true)}
              >
                <Text
                  style={{ color: '#f1f1f1', fontSize: getResponsiveHeight(13), fontFamily: 'Poppins-Regular' }}
                >
                  {
                    [
                      { label: 'Project Name', value: 'name' },
                      { label: 'Project Client', value: 'client' },
                      { label: 'Project Number (Numeric Order)', value: 'number' },
                      { label: 'Folder', value: 'folder' },
                      { label: 'Favorite', value: 'favorite' },
                    ].filter((item) => item.value === sortState)[0].label
                  }
                </Text>
                <View style={{ marginLeft: getResponsiveWidth(22) }}>
                  <EcoSnapDropDownArrow />
                </View>
              </TouchableOpacity>
            </View>
          </>
        }

        <ScrollView style={{ height: getResponsiveHeight(10), marginTop: searching ? getResponsiveHeight(165) : getResponsiveHeight(80) }}>
          <Pressable>
            {renderedProjects}
            <View style={{ height: getResponsiveHeight(112) }}></View>
          </Pressable>
        </ScrollView>
      </View>
      {searching &&
        <View
          style={{
            ...gridArea(844, 9, [68, 1, 112, 8]),
            ...styles.searchBarView,
            borderColor: searchFocusState ? '#3886C7' : '#696969',
            flexDirection: 'row',
            alignItems: 'center',
            zIndex: 20,
          }}
        >
          <Pressable
            onPress={() => {
              dispatch(replaceFiltered(projects));
              setProjectSearch('');
              setSearching(false);
            }}
            style={{ ...styles.searchButtonPadding }}
          >
            <EcoSearchBackArrow />
          </Pressable>
          <TextInput
            autoFocus={true}
            onBlur={() => setSearchFocusState(false)}
            onFocus={() => setSearchFocusState(true)}
            placeholder='Search Project'
            placeholderTextColor={styles.searchBarPlaceholderText.color}
            placeholderStyle={styles.searchBarPlaceholderText.fontFamily}
            style={{ ...styles.searchBar, ...styles.searchBarInputText }}
            value={projectSearch}
            onChangeText={handleProjectSearch}
            keyboardAppearance="dark"
          />
          <Pressable
            onPress={() => {
              handleProjectSearch('');
            }}
            style={{ ...styles.searchButtonPadding, position: 'absolute', right: 0 }}
          >
            <EcoClearAll />
          </Pressable>
        </View>
      }
      {searching &&
        <View
          style={{
            ...gridArea(844, 9, [138, 7, 155, 8]),
            flexDirection: 'row',
            justifyContent: 'flex-end',
            zIndex: 20,
          }}
        >
          <TouchableOpacity onPress={() => setListView((prev) => !prev)}>
            {!listView && <EcoRow />}
            {listView && <EcoGrid />}
          </TouchableOpacity>
        </View>
      }
      <LinearGradient
        start={[0, 0]}
        end={[0, 1]}
        colors={['transparent', '#222222']}
        style={{ ...gridArea(844, 9, [732, 0, 844, 9]) }}
      >
        <View
          style={{
            flexDirection: 'row',
            ...gridArea(844, 9, [0, 1, 844, 8]),
            paddingTop: getResponsiveHeight(24),
            paddingBottom: getResponsiveHeight(36),
          }}
        >
          <TouchableOpacity
            style={{
              ...styles.closeButton,
              alignItems: 'center',
              justifyContent: 'center',
              width: deviceWidth - getResponsiveWidth(32),
            }}
            onPress={() => {
              closePage();
            }}
          >
            <Text style={{ ...styles.buttonText }}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </View>
  );
};

export default ProjectPage;
