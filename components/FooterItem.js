import { useWindowDimensions, Text, StyleSheet, View, Platform, Pressable, TouchableOpacity } from 'react-native'
import React, { Component } from 'react'
import Ionicons from '@react-native-vector-icons/ionicons';
// import { Link } from 'expo-router';

export default function FooterItem(props){
    let comp = "";
    const height = 55;
    const {width} = useWindowDimensions();

    function testPress(){
        return (
        <View><Text testID='pressable_press_console'>Pressed</Text></View>
    )}

    switch(props.msg){
        case 'Home':
            comp = <Ionicons name='home' size={30} style={{color:'#8d8d8d'}}/>;
            break;
        case 'Add':
            comp = <Ionicons name='add' size={35} style={{color:'#8d8d8d'}}/>;
            break;
        case 'Settings':
            comp = <Ionicons name='settings-sharp' size={30} style={{color:'#8d8d8d'}}/>;
            break;
    }

    return (
      <View style={styles.item(width, height)}>
        {/* <Pressable width={width/3} height={height} style={({pressed}) => [
            {
              backgroundColor: pressed ? '#4f276d' : '#ffffff00',

              borderRadius: 40,
              alignItems: 'center',
              justifyContent: 'center'
            }]}>
        {comp}
       </Pressable> */}
       <TouchableOpacity style={{ height:height, width:width/3.2, alignItems:'center'}} activeOpacity={0.4}>
        {comp}
       </TouchableOpacity>
        
      </View>
    );
}



const styles = StyleSheet.create({
    item:(width,height)=>({
        alignItems: 'center',
        // justifyContent: 'center',
        width: (width)/3,
        height: (height),
        // backgroundColor: 'rgba(124, 53, 145, 0.87)',
    }),
    itemText:{
        color: '#fff',
        fontSize: 10,
    },
})

