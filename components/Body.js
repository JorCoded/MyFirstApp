import { Text, StyleSheet, View, ScrollView, RefreshControl } from 'react-native'
import React, { useState, useCallback } from 'react'

export default function Body() {

  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  return (
    <View style={styles.mainBody}>

        <ScrollView style={styles.mainBodyView} 
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }>
          <Text style={{fontSize:70}}>main view</Text>
          <Text style={{fontSize:70}}>main view</Text>
          <Text style={{fontSize:70}}>main view</Text>
          <Text style={{fontSize:70}}>main view</Text>
          <Text style={{fontSize:70}}>main view</Text>
          <Text style={{fontSize:70}}>main view</Text>
          <Text style={{fontSize:70}}>main view</Text>
          <Text style={{fontSize:70}}>main view</Text>
          <Text style={{fontSize:70}}>main view</Text>
        </ScrollView>
      </View>
  )
}

const styles = StyleSheet.create({
    mainBody:{
    flex : 3,
    backgroundColor: 'rgba(104, 101, 185, 0.87)'
  },
  mainBodyView:{
    flex: 1,
    // width: 100,
    borderStyle: 'solid',
    backgroundColor: '#fff',

  },
  scrollView: {
    // flex: 1,
    backgroundColor: 'pink',
    alignItems: 'center',
    justifyContent: 'center',
  },
})