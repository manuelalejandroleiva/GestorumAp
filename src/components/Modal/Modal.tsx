import { StyleSheet, Text, View, Modal, SafeAreaView } from 'react-native'
import React, { ReactNode, useState } from 'react'
import { tw } from '@/lib'


interface Props {
    
    stateappear:boolean
    width: string
    heigt: string,
    margin?:string
    children: ReactNode
}
export const Modals = ({  width, heigt, children,stateappear,margin }: Props) => {

   
    return (
        <Modal
            transparent={true}
            visible={stateappear}
        >
            <SafeAreaView style={tw`flex-1 justify-center items-center bg-black bg-opacity-50`}>
                <View style={tw`flex w-[${width}px] h-[${heigt}px] items-start w-screen p-4 mt-[${margin ? margin :550}px]  justify-between bg-white rounded-lg`}>
                    {children}
                </View>



            </SafeAreaView>
        </Modal>
    )
}

export default Modal

const styles = StyleSheet.create({})