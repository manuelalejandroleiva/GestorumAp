import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import SecondaryLayout from '@/src/layouts/SecondaryLayout';
import { useRoute } from '@react-navigation/native';
import { tw } from '@/lib';
import { Avatar } from 'react-native-elements';
import { colorpallet } from '@/src/color/color';
import { InfinityScroll } from '@/src/components/InfinityScroll';
import True from '@/src/Icons/true';
import { Pencil } from '@/src/Icons/Pencil';
import False from '@/src/Icons/False';
import { navigates } from '@/RootNavigation';

const Documentaciontable = () => {
    const route = useRoute();
    //@ts-ignore
    const { id } = route.params;

    const [stateData] = useState([
        { id: 1, name: 'ACTA DE NACIMIENTO', subido: true },
        { id: 2, name: 'ANEXO', subido: true },
        { id: 3, name: 'COMPROBANTE DE DOMICILIO', subido: true },
        { id: 4, name: 'COMPROBANTE DE DOMICILIO', subido: true },

        { id: 5, name: 'COMPROBANTE DE DOMICILIO', subido: false },
        { id: 6, name: 'COMPROBANTE DE DOMICILIO', subido: true },
        { id: 7, name: 'COMPROBANTE DE DOMICILIO', subido: false },
        { id: 8, name: 'COMPROBANTE DE DOMICILIO', subido: true },
        { id: 9, name: 'COMPROBANTE DE DOMICILIO', subido: true },
        { id: 10, name: 'COMPROBANTE DE DOMICILIO', subido: true },
        { id: 11, name: 'COMPROBANTE DE DOMICILIO', subido: true },
        { id: 12, name: 'COMPROBANTE DE DOMICILIO', subido: true },
        { id: 13, name: 'COMPROBANTE DE DOMICILIO', subido: false },
        { id: 14, name: 'COMPROBANTE DE DOMICILIO', subido: false },
    ]);

    const renderItem = ({ item }: any) => (
        <Text>{item.name}</Text>
    );

    return (
        <SecondaryLayout text='DOCUMENTACIÓN DE EMPLEADOS'>
            <View style={tw`flex w-full items-center justify-around`}>
                <View style={tw`flex w-[346px] bg-white rounded-lg shadow-lg items-center justify-start mt-4`}>
                    <View style={tw`flex items-center justify-center top-4`}>
                        <Avatar
                            size={20}
                            rounded
                            containerStyle={[tw`w-[114px] h-[114px]`, { zIndex: 15 }]}
                            source={require('@/assets/img/profilePicture.png')}
                        />
                    </View>
                    <View style={tw`flex flex-row items-center justify-around pt-6`}>
                        <Text style={tw`font-bold text-lg uppercase mx-1`}>padilla solís</Text>
                        <Text style={tw`font-semibold text-sm uppercase pt-1`}>luis ernesto</Text>
                    </View>
                </View>
                <View style={tw`flex-grow w-[346px] max-h-[450px] items-center bg-white rounded-lg mt-4`}>
                    <View style={tw`flex w-full flex-row items-center justify-between`}>
                        <Text style={tw`text-black font-bold px-4`}>Documento</Text>
                        <View style={tw`flex flex-row items-end justify-end mx-2 gap-4`}>
                            <Text style={tw`text-black font-bold`}>Subido</Text>
                            <Text style={tw`text-black font-bold`}>Editar</Text>
                        </View>
                    </View>
                    <View style={tw`flex w-full h-[29px] bg-[${colorpallet.graphcolor}]`}>
                        {/* Contenido adicional */}
                    </View>
                    <ScrollView showsVerticalScrollIndicator contentContainerStyle={tw` w-full flex-grow bg-white`}>
                        {stateData.map((s, t) => {
                            return (
                                <View key={t} style={tw`flex flex-row w-[346px] items-start py-1 justify-between `}>
                                    <View style={tw`flex items-start justify-start px-2 `}>
                                        <Text style={tw` text-black `}>{s.name}</Text>

                                    </View>
                                    <View style={tw`flex flex-row items-end justify-end `}>
                                        <TouchableOpacity style={tw`px-8 bottom-1`}>
                                            {s.subido ? <True color="#008FA7" /> : <False color="#DF2929" />}
                                        </TouchableOpacity>

                                        <TouchableOpacity style={tw`px-2`} onPress={() => navigates('DFotografias', { name: s.name })}>

                                            <Pencil />
                                        </TouchableOpacity>



                                    </View>

                                </View>


                            )
                        })}




                    </ScrollView>
                </View>
            </View>
        </SecondaryLayout>
    );
};

export default Documentaciontable;

const styles = StyleSheet.create({});