import { StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native'
import React from 'react'
import SecondaryLayout from '@/src/layouts/SecondaryLayout'
import { tw } from '@/lib'
import { useAppDispatch, useAppSelector } from '@/src/Store/hooks'
import { setScanneds } from '@/src/Store/access.store'
import { navigates } from '@/RootNavigation'
import Plus from '@/src/Icons/plus'
import { CustomButton as Buttons } from '@/src/components/Common/Button';
import { Avatar } from 'react-native-elements'
import { colorpallet } from '@/src/color/color'
import { RootState } from '@/src/Store'

const FacialCamera = () => {
    const dispatch = useAppDispatch()
    const data = useAppSelector((state: RootState) => state.facialSlice);
    
    return (
        <SecondaryLayout text='Registro Facial'>
            <View style={tw`flex w-full items-center justify-around`}>
                <View style={tw`flex w-[346px] bg-white rounded-lg shadow-lg items-center justify-between mt-4`}>
                    <View style={tw`flex items-center justify-center top-4`}>
                        <Avatar
                            size={20}
                            rounded
                            containerStyle={[tw`w-[114px] h-[114px] bottom-4`, { zIndex: 15 }]}
                            source={{ uri: `${data.picture}` }}
                        />
                    </View>



                    <View style={tw`flex flex-row items-center justify-around mb-4`}>
                        <Text style={tw`font-bold text-lg uppercase mx-1`}>{data.name}</Text>
                        
                    </View>
                </View>


                <TouchableOpacity
                    style={tw`flex-grow w-[346px] h-[368px] items-center justify-center bg-white rounded-lg mt-4`}
                    onPress={() => {
                        dispatch(setScanneds({active:true}))
                        navigates('code', { start: "Facial" })
                    }}
                >

                    <Image source={require('@/assets/img/CameraAbrir.png')}
                        style={styles.image}

                    />

                </TouchableOpacity>


                <View style={tw`flex-1 items-center w-full pt-4`}>
                    <Buttons
                        type='button'
                        text='Guardar'
                        color={colorpallet.green}
                        style={tw`w-[346px] h-[42px] pt-2`}
                    />
                </View>




            </View>
        </SecondaryLayout>
    )
}

export default FacialCamera

const styles = StyleSheet.create({
    image: {
        width: '50%',
        height: '50%',
        borderRadius: 10, // Opcional: redondear bordes si se desea
    },
});