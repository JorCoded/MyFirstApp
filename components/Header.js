import { View, Text } from 'react-native'
import { StyleSheet } from 'react-native'

const Header = () => {
    const currentDate = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
      });
  return (
    <View style={headerStyles.header}>
        <Text style={headerStyles.heading}>My First App</Text>
        <Text style={headerStyles.subDate}>{currentDate}</Text>
    </View>
  )
}

export default Header;

const headerStyles = StyleSheet.create({
  header:{
    flex : 0.35,
    // width: '100%',
    padding: 10,
    paddingLeft: 35,
    // backgroundColor: 'rgba(101, 147, 185, 0.87)'
  },
  heading:{
    marginTop: 20,
    fontWeight: 'bold',
    fontSize: 30,
    color: 'white'
  },
  subDate:{
    color:'#b1a9a9',
    fontSize: 12,
  },

});