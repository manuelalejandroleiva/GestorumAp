import { StyleSheet, Text, View, Image, TouchableOpacity, SafeAreaView } from 'react-native'
import React, { Children, ReactNode } from 'react'
import { createStackNavigator } from '@react-navigation/stack';
import { tw } from '@/lib';
import { colorpallet } from '../color/color';
import { ArrowBack, Collapse } from '../Icons';
import Cross from '../Icons/Cross';
import { navigates } from '@/RootNavigation';


interface Props {
  children: ReactNode,
  text?: string
}

const PrincipalLayout = ({ children, text }: Props) => {
  return (
    <View style={tw`flex w-full items-center justify-around `}>
    <SafeAreaView style={[tw`flex flex-row w-full h-[80px] items-center justify-around pt-6 bg-[${colorpallet.primary}]`, { zIndex: 10 }]}>
      <View style={tw`flex flex-row w-full items-center justify-between`}>
        <View style={tw`flex flex-row items-center justify-start`}>
          <TouchableOpacity style={tw`flex  px-4 pt-4`} onPress={()=>{
            navigates('Registro facial')
          }}>
            <Cross color='white' />
          </TouchableOpacity>
        </View>
        <View style={tw`flex w-full items-center ml-[-60px] pt-4 justify-center`}>
          <Text style={{ color: colorpallet.textprimary }}>{text}</Text>
        </View>
        <View style={tw`flex flex-row w-full items-center justify-end`}></View>
      </View>
    </SafeAreaView>
    <View style={[tw`flex relative w-full h-[750px] items-center justify-between `, { zIndex: 11 }]}>

                {children}

            </View>
  </View>

  )
}

export default PrincipalLayout

const styles = StyleSheet.create({})