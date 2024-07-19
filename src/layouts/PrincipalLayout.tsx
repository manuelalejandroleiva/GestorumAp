import { StyleSheet, Text, View, Image, TouchableOpacity, SafeAreaView } from 'react-native'
import React, { Children, ReactNode } from 'react'
import { createStackNavigator } from '@react-navigation/stack';
import { tw } from '@/lib';
import { colorpallet } from '../color/color';
import { ArrowBack, Collapse } from '../Icons';


interface Props {
  children: ReactNode,
  text?: string
}

const PrincipalLayout = ({ children, text }: Props) => {
  return (
    <View style={tw`flex w-full items-center justify-around `}>
      <SafeAreaView style={[tw`flex w-full h-[400px] items-center justify-around pt-6 bg-[${colorpallet.primary}]`, { zIndex: 10 }]}>
        {/* <View style={tw`flex w-full flex-row items-center  justify-evenly `}>
          <TouchableOpacity style={tw`flex w-full items-center justify-around pr-8 `}>
            <ArrowBack />
          </TouchableOpacity>
          <TouchableOpacity style={tw`flex w-full items-center justify-end   `}>
            <Collapse />
          </TouchableOpacity>
        </View> */}
        <View style={tw`flex w-full items-center justify-between  mb-8 `}>
          <Image source={require('@/assets/img/logo.png')} style={tw`w-[340px] h-[85px]`} />
          <View style={tw`flex w-full items-center justify-around pt-4
            `}>
            <Text style={tw`text-[${colorpallet.textprimary}] `}> {text}</Text>
          </View>
        </View>
      </SafeAreaView>
      <View style={[tw`flex w-full h-[500px]`, { zIndex: 11 }]}>
        {children}
      </View>


    </View>

  )
}

export default PrincipalLayout

const styles = StyleSheet.create({})