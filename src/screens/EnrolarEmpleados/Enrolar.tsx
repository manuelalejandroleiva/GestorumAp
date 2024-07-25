import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import SecondaryLayout from '@/src/layouts/SecondaryLayout'
import { tw } from '@/lib'
import { colorpallet } from '@/src/color/color'
import RedCross from '@/src/Icons/RedCross'
import RrowFront from '@/src/Icons/rrowFront'
import ArrowLeft from '@/src/Icons/ArrowLeft'
import { InfinityScroll } from '@/src/components/InfinityScroll'
import { Avatar } from 'react-native-elements'
import GreenButton from '@/src/Icons/GreenButton'


const Enrolar = () => {

    const [rollState, setRollState] = useState<boolean>(false)
    const [dataState, setDataState] = useState([{
        name: 'José Antonio Pérez Ruíz',
        state: 'R',

        rol: 'Team Member | Operaciones JIB'
    }, {
        name: 'José Antonio Pérez Ruíz',
        state: 'NR',

        rol: 'Team Member | Operaciones JIB'
    }])

    const [filterState, setFilterState] = useState<string| null>(null);

    // Función para alternar el filtro
    const FilterRolState = () => {
       
        setRollState(!rollState)
    };

  

    const renderItem = ({ item }: any) => (
        <TouchableOpacity style={tw`flex  w-[368px] h-[80px]  bg-white rounded-lg items-center justify-around  mt-4 shadow-lg`}>
            <View style={tw`flex w-full  items-start flex-row justify-around`}>
                <Avatar
                    size={10}
                    rounded
                    containerStyle={[tw`w-[60px] h-[60px] mx-4 `, { zIndex: 15 }]}
                    source={require('@/assets/img/profilePicture.png')}

                />
                <View style={tw`flex items-center justify-center right-2 pt-1`}>
                    <Text style={tw` text-[${colorpallet.primary}] font-semibold text-lg uppercase`}>{item.name}</Text>
                    <Text style={tw` text-[${colorpallet.gray}] font-semibold  uppercase`}>{item.rol}</Text>

                </View>
                <View style={tw`flex-1 items-center justify-end pt-4`}>
                    <GreenButton color='#FFC52D' />

                </View>



            </View>





        </TouchableOpacity>

    )







    return (
        <SecondaryLayout text='ENROLAMIENTO DE EMPLEADOS' inputText>
            <View style={tw`flex w-full items-center justify-around`}>
                <TouchableOpacity style={tw`flex flex-row w-full items-center justify-center bg-[${!rollState ? colorpallet.redRoll : colorpallet.green}]`
                } onPress={() => FilterRolState()}>
                    {rollState && <View style={tw`flex items-end justify-end  `} >
                        <ArrowLeft color='white' />

                    </View>}

                    <View style={tw`flex flex-row w-[350px] items-center justify-around`}>
                        <Text style={tw`text-white uppercase text-lg`}>
                            {!rollState ? 'Sin enrolar X' : 'Enrolados ✓'}
                        </Text>

                    </View>


                    {!rollState && <View style={tw`flex items-end justify-end `} >
                        <RrowFront color='white' />

                    </View>}



                </TouchableOpacity>





            </View>

            <InfinityScroll
                data={dataState}
                Component={renderItem} />


        </SecondaryLayout>

    )
}

export default Enrolar

const styles = StyleSheet.create({})