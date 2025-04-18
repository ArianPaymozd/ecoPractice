import { Pressable, TextInput, TouchableOpacity, View } from "react-native"
import { gridArea } from "../layoutHelpers"
import { useState } from "react"
import { useUniversalState } from "../Context"
import { useGlobalState } from "../ecosphere/Context"
import { ScrollView } from "react-native-gesture-handler"
import Fuse from 'fuse.js';
import EcoSearchBackArrow from '../ecosphere/assets/icons/EcoSearchBackArrow.svg';
import EcoClearAll from '../assets/EcoClearAll.svg';
import EcoRow from '../ecosphere/assets/icons/EcoRow.svg';
import EcoGrid from '../ecosphere/assets/icons/EcoGrid.svg';
const SearchPage = ({children, fullList, setFilteredList, searchParams, zIndex = 10, toggler, showListView = true}) => {
  const {
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()
  const {
    listView, 
    setListView
  } = useGlobalState()
  const [searchText, setSearchText] = useState('')
  const [searchFocusState, setSearchFocusState] = useState(false)

  const fuseOptions = {
    keys: searchParams,
  };

  const fuseSearch = new Fuse(
    fullList,
    fuseOptions
  );

  const handleSearch = (name) => {
    const result = fuseSearch.search(name);
    const newFiltered = [];
    for (const item of result) {
      newFiltered.push(item.item);
    }
    setFilteredList(newFiltered);
    setSearchText(name);
  };


  return (
    <View
      style={{
        ...gridArea(844, 9, [0, 0, 844, 9]),
        backgroundColor: "#171717",
        zIndex: zIndex,
        paddingHorizontal: getResponsiveWidth(16),
      }}
    >
      <View
        style={{
          marginTop: getResponsiveHeight(60),
          width: '100%',
          height: getResponsiveHeight(40),
          borderRadius: 5,
          borderWidth: 1.35,
          paddingRight: getResponsiveWidth(16),
          backgroundColor: '#0D0D0D',
          borderColor: searchFocusState ? '#3886C7' : '#696969',
          flexDirection: 'row',
          alignItems: 'center',
        }}
      >
        <Pressable
          onPress={() => {
            setFilteredList(fullList)
            setSearchText('')
            setSearchFocusState(false)
            toggler()
          }}
          style={{ 
            paddingHorizontal: getResponsiveWidth(16),
            height: getResponsiveHeight(40),
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          <EcoSearchBackArrow />
        </Pressable>
        <TextInput
          autoFocus={true}
          onBlur={() => setSearchFocusState(false)}
          onFocus={() => setSearchFocusState(true)}
          placeholder='Search'
          placeholderTextColor={'#7c7c7c'}
          placeholderStyle={'Lato-Regular'}
          style={{ 
            backgroundColor: '#0D0D0D',
            flex: 1,
            fontSize: getResponsiveHeight(14),
            fontFamily: 'Lato-Regular',
            color: '#f1f1f1',
          }}
          value={searchText}
          onChangeText={handleSearch}
          keyboardAppearance="dark"
        />
        <Pressable
          onPress={() => {
            handleSearch('');
          }}
          style={{ 
            paddingHorizontal: getResponsiveWidth(16),
            height: getResponsiveHeight(40),
            flexDirection: 'row',
            alignItems: 'center', 
            position: 'absolute', 
            right: 0 
          }}
        >
          <EcoClearAll />
        </Pressable>
      </View>
      {showListView && 
        <View
          style={{
            marginTop: getResponsiveHeight(28),
            height: getResponsiveHeight(17),
            width: "100%",
            flexDirection: 'row',
            justifyContent: 'flex-end',
          }}
        >
          <TouchableOpacity onPress={() => setListView((prev) => !prev)}>
            {!listView &&
              <EcoRow />
            }
            {listView &&
              <EcoGrid />
            }
          </TouchableOpacity>
        </View>
      }
      <ScrollView
        style={{
          width: '100%',
          marginTop: getResponsiveHeight(15),
        }}
      >
        <Pressable>
          {children}
        </Pressable>
      </ScrollView>
    </View>
  )
}

export default SearchPage