import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import QRCodeScanner from 'react-native-qrcode-scanner';
import { RNCamera } from 'react-native-camera';
import { navigates } from '@/RootNavigation';

const Qrcode = () => {
const [data,setData]=useState<string>()

  const readData=(data:any)=>{
    console.log('Esto es lo que muestra',data)
    navigates('Asistencia')

  }
   
  return (
    <QRCodeScanner
    reactivate
    showMarker
    reactivateTimeout={500}
    onRead={({data})=>readData(data)}
    
    
    
  />
  )
}

export default Qrcode

const styles = StyleSheet.create({})