import { Dimensions, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { ReactNode, useState } from 'react'
import { tw } from '@/lib'
import { colorpallet } from '../color/color'
import { ArrowBack, Collapse } from '../Icons'
import { Image } from 'react-native'
import Animate from '../components/Animation/Animate'
import { navigates } from '@/RootNavigation'
import { DrawerActions, useNavigation } from '@react-navigation/native'
import { createDrawerNavigator } from '@react-navigation/drawer'


interface Props {
    children: ReactNode,
    text?: string
  
}

const SecondaryLayout = ({ children, text }: Props) => {

    
    
    const navigation = useNavigation(); // Initialize navigation object
    const toggleDrawers = () => {
        navigation.dispatch(DrawerActions.toggleDrawer());
    };
    
    return (
        <View style={tw`flex relative w-full items-center justify-between `}>
            <SafeAreaView style={[tw`flex w-full h-[200px] items-center justify-around pt-6 bg-[${colorpallet.primary}]`, { zIndex: 10 }]}>
                <View style={tw`flex w-full flex-row items-center  justify-around `}>
                    <TouchableOpacity style={tw`flex w-full items-center justify-around pr-10 `}>
                        <ArrowBack />
                    </TouchableOpacity>

                    <View style={tw`flex w-full items-center justify-between  pt-12  `}>
                        <Image source={require('@/assets/img/logo.png')} style={tw`w-[268px] h-[37px]`} />
                        <View style={tw`flex w-full items-center justify-around pt-4
            `}>
                            <Text style={tw`text-[${colorpallet.textprimary}] `}> {text}</Text>
                        </View>
                    </View>
                    <TouchableOpacity style={tw`flex w-full items-center justify-end pl-8  `} onPress={()=>toggleDrawers() }>
                        <Collapse color='white' />
                    </TouchableOpacity>
                </View>




            </SafeAreaView>
            
            <View style={[tw`flex relative w-full h-[695px] bg-gray-300 items-center justify-between `, { zIndex: 11 }]}>

                {children}

            </View>


        </View>
    )
}

export default SecondaryLayout

const styles = StyleSheet.create({})