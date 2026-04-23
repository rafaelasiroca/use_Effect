import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Alert} from 'react-native';
import { useEffect } from 'react';
import { useState } from 'react';
import { Button } from 'react-native';
import Sensor from './Sensor';

export default function App() {
  const [distance, setDistance] = useState <number>(0);
  const [invisivel,setInvisivel] = useState <boolean>();

useEffect(()=>{
  if (distance<20){Alert.alert("Perigo, muito proximo")}
  
  },[distance]);
  

return (
    <View style={styles.container}>
    <Text>Distancia do automovel</Text>
    <TextInput keyboardType="numeric" value={distance.toString()} onChangeText={(number)=> setDistance(parseInt(number))}/> 
    <Button title='STOP' onPress={()=>setInvisivel(!invisivel)} />
    {invisivel && <Sensor/>}
    <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#df74a2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  
});
