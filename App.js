import { StatusBar } from 'expo-status-bar';
import { Platform, StyleSheet, Text, View, ScrollView} from 'react-native';
import {SafeAreaView, SafeAreaProvider} from "react-native-safe-area-context";
import Header from "./components/Header";
import Footer from './components/Footer';
import Body from './components/Body';

export default function App() {

  return (
    
    <SafeAreaProvider style={styles.container}>
    
      
      <Header/>
      <Body/>
      <Footer/>
      {/* <StatusBar style="auto" /> */}
    
   
    </SafeAreaProvider>
  );
}

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#420274',
  },
});