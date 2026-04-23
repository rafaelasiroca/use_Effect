import { View, Text } from 'react-native'
import React, { useState } from 'react'
import { useEffect } from 'react';

export default function Sensor() {
    const[contador, setContador] = useState(0);

useEffect (()=> {
        console.log("📡 Sistema de Sensores Iniciado");
        const interval= setInterval(()=> {console.log("vivo");
        setContador((number)=>number+1);
        },2000);
return ()=>{clearInterval(interval);
    console.log("📡 Sistema de Sensores desligado")
    
}
    }, []); 


  return (
    <View>
      <Text>{contador}</Text>
    </View>
  )
}