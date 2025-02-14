import { 
	Text, 
	TouchableOpacity, 
	View, 
	TextInput 
} from "react-native"
import { useUniversalState } from "../../../../Context"
import { useGlobalState } from "../../../Context";
import EcoSearch from "../../../assets/icons/EcoSearch.svg"
import EcoLeave from "../../../assets/icons/EcoLeave.svg"
import EcoMore from '../../../assets/icons/EcoMore.svg'
import EcoFilter from '../../../assets/icons/EcoFilter.svg'
import EcoArrowV2 from '../../../assets/icons/EcoArrowV2.svg'

const Home = ({useCanvasHelpers, useCreateHelpers}) => {
	const {
		deviceHeight,
		deviceWidth,
		getResponsiveHeight,
		getResponsiveWidth,
	} = useUniversalState()

	const {
    setShowLeaving,
  } = useGlobalState();

	const {
		setShowHomePage,
		setShowFilter,
		docDateOrder, setDocDateOrder,



		styles,
	} = useCanvasHelpers

  return (
		<View
		style={{
			height: deviceHeight,
			width: deviceWidth,
			position: 'absolute',
			top: 0,
			left: 0,
			// justifyContent: 'center',
			// alignItems: 'center',
			backgroundColor: '#1E1E1E',
			paddingHorizontal: getResponsiveWidth(16),
			zIndex: 30,
		}}
		>
			<View style={{
				flexDirection: 'row',
				alignItems: 'center',
				marginTop: getResponsiveHeight(64),
				justifyContent: 'space-between',
			}}>
				<TouchableOpacity onPress={() => setShowLeaving(true)}>
					<EcoLeave />
				</TouchableOpacity>

				<TextInput 
            style={{
              width: getResponsiveWidth(326),
              height: getResponsiveHeight(40),
              marginLeft: getResponsiveWidth(16),
              paddingLeft: getResponsiveWidth(38),
              fontSize: getResponsiveHeight(14),
              fontFamily: 'Lato-Regular',
              backgroundColor: '#0D0D0D',
              color: '#F1F1F1',
              borderColor: '#686868',
              borderWidth: 1,
              borderRadius: 4,
            }}
            placeholder='Search'
            placeholderTextColor='#7C7C7C'
			keyboardAppearance='dark'
          />

				<View
					style={{
						position: 'absolute',
						top: getResponsiveHeight(11),
						left: getResponsiveWidth(48),
					}}
				>
					<EcoSearch height={getResponsiveHeight(18)} width={getResponsiveWidth(18)} />
				</View>
			</View>

			<View style={{
				alignItems: 'center',
				flexDirection: 'row',
				justifyContent: 'space-between',
				marginTop: getResponsiveHeight(32),
			}}>
				<TouchableOpacity
					onPress={() => setDocDateOrder(docDateOrder === 'asc' ? 'dsc' : 'asc')}
					style={{
						alignItems: 'center',
						flexDirection: 'row',
					}}
				>
					<Text style={{
						fontSize: getResponsiveHeight(14),
						color: '#cccccc',
						fontFamily: 'Poppins-SemiBold',
						marginRight: getResponsiveWidth(8),
					}}>
						{docDateOrder === 'asc' ? `Last Modified` : `Oldest`}
					</Text>
					{docDateOrder === 'asc' 
						? <EcoArrowV2 /> 
						: <EcoArrowV2 
								style={{
									transform: [{ rotate: '180deg' }]
								}}
							/>
					}
				</TouchableOpacity>

				<TouchableOpacity
					onPress={() => setShowFilter(true)}
					style={{
						alignItems: 'center',
						flexDirection: 'row',
					}}
				>
					<EcoFilter />
					<Text style={{
						fontSize: getResponsiveHeight(14),
						color: '#76b1cc',
						fontFamily: 'Poppins-SemiBold',
						marginLeft: getResponsiveWidth(8),
					}}>
						Filter
					</Text>
				</TouchableOpacity>
			</View>
		</View>
	)
}

export default Home;