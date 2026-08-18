import React from 'react'
import {StyleSheet, View, Text} from 'react-native';
import {SafeAreaView, SafeAreaProvider} from "react-native-safe-area-context";
import FooterItem from './FooterItem';


export default function Footer() {
  return (
    
      <SafeAreaView style={styles.footer} >
      <FooterItem msg="Home"/>
      <FooterItem msg="Add"/>
      <FooterItem msg="Settings"/>
      </SafeAreaView>
    
  )
}

const styles = StyleSheet.create({
  
  footer:{
    flex : 0.31,
    flexDirection: 'row', 
    // justifyContent: 'center',
    alignItems: 'center',
    // backgroundColor: 'rgba(165, 101, 185, 0.87)'
  }, 
});