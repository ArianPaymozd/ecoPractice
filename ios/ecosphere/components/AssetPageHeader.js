import React, { useState } from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useGlobalState } from '../Context';

import EcoBack from '../assets/icons/EcoBack.svg';
import EcoSearch from '../assets/icons/EcoSearch.svg';
import EcoRow from '../assets/icons/EcoRow.svg';
import EcoGrid from '../assets/icons/EcoGrid.svg';

const AssetPageHeader = (props) => {
    const {
			selectedApp,
			setSelectedApp,
			searching,
			
    } = useGlobalState();

    return (
			<View>
				{!searching ? 
					<View>
						<TouchableOpacity onPress={() => setSelectedApp("")}>
							<EcoBack />
						</TouchableOpacity>
						<TouchableOpacity>

						</TouchableOpacity>
					</View> 
				: null}

				{searching 
					? <View style={{...styles.searchBarView, borderColor: searchFocusState ? '#3886C7' : '#696969', flexDirection: 'row', alignItems:'center'}}>
							<Pressable onPress={() => {setFiltered(projects); setProjectSearch(""); setSearching(false)}} style={{...styles.searchButtonPadding}}>
								<EcoSearchBackArrow />
							</Pressable>
							
							<TextInput 
								autoFocus={true}
								onBlur={() => setSearchFocusState(false)}
								onFocus={() => setSearchFocusState(true)}
								placeholder="Search Asset" 
								placeholderTextColor={styles.searchBarPlaceholderText.color}
								placeholderStyle={styles.searchBarPlaceholderText.fontFamily}
								style={{...styles.searchBar, ...styles.searchBarInputText}} 
								value={assetSearch} 
								onChangeText={handleAssetSearch} 
							/>
						</View>
      	: null}
			</View>
    )

};

const styles = StyleSheet.create({
    projectName: {
			fontFamily: 'Poppins-SemiBold',
			fontSize: 22,
			color: '#f1f1f1',
    },
    
    appName: {
			fontFamily: 'Poppins-SemiBold',
			fontSize: '14',
			color: '#cccccc',
    },

    newAssetText: {
			color: '#93ddff',
			fontFamily: 'Poppins-SemiBold',
			fontSize: 14,
    },

});

export default AssetPageHeader;