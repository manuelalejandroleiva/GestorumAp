import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import SecondaryLayout from '@/src/layouts/SecondaryLayout';
import { useFocusEffect, useRoute } from '@react-navigation/native';
import { tw } from '@/lib';
import { Avatar } from 'react-native-elements';
import { colorpallet } from '@/src/color/color';
import { InfinityScroll } from '@/src/components/InfinityScroll';
import True from '@/src/Icons/true';
import { Pencil } from '@/src/Icons/Pencil';
import False from '@/src/Icons/False';
import { navigates } from '@/RootNavigation';
import { useAppDispatch, useAppSelector } from '@/src/Store/hooks';
import { RootState } from '@/src/Store';
import DocumentacionService from '@/src/Services/Documentacion.service'
import { DatumDocumentacion, DocumentacionId } from '@/src/interfaces/DocumentacionInterface';
import { setDocumentacion } from '@/src/Store/documentacion.store';



const Documentaciontable = () => {

    //@ts-ignore
    const route = useRoute()
    const dispatch = useAppDispatch()
    const dataDocumentacion = useAppSelector((state: RootState) => state.DocumentacionSlice);
    const [documentacion, setDocumentacions] = useState<DatumDocumentacion[]>()
    const [state, setState] = useState<boolean>(false)





    const getDataDocuments = useCallback(async () => {
        const documentacionpayload: DocumentacionId = {
          employee_id: typeof dataDocumentacion?.idEmployee === 'string'
            ? +dataDocumentacion.idEmployee
            : 0
        };
    
        
        setState(true);
        const documentacion = (await DocumentacionService.getDocumentation(documentacionpayload)).data;
    
        setDocumentacions(documentacion.data);
        setState(false);
      }, []);
    
      // Use `useFocusEffect` to re-fetch data whenever the screen is focused
      useFocusEffect(
        useCallback(() => {
          // Fetch data when the screen is focused
          getDataDocuments();
    
          // Optionally: Return a cleanup function if needed when the screen goes out of focus
         
        }, [getDataDocuments])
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
                            source={{ uri: `https://${dataDocumentacion.picture}` }}
                        />
                    </View>
                    <View style={tw`flex flex-row items-center justify-around pt-6`}>

                        <Text style={tw`font-semibold text-sm uppercase pt-1`}>{dataDocumentacion.name}</Text>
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
                        {!state ? documentacion?.map((s, t) => {
                            
                            return (
                                <View key={t} style={tw`flex flex-row w-[346px] items-start py-1 justify-between `}>
                                    <View style={tw`flex w-[200px] items-start justify-start px-2 `}>
                                        <Text style={tw` text-black `}>{s.name}</Text>

                                    </View>
                                    <View style={tw`flex flex-row items-end justify-end `}>
                                        <TouchableOpacity style={tw`px-8 bottom-1`}>
                                            
                                            {s.document_file_name ? <True color="#008FA7" /> : <False color="#DF2929" />}
                                        </TouchableOpacity>

                                        <TouchableOpacity style={tw`px-2`} onPress={() => {
                                            dispatch(setDocumentacion({
                                                namedocument: s.name,
                                                id: s.id
                                            }))
                                            navigates('DFotografias')
                                        }}>

                                            <Pencil />
                                        </TouchableOpacity>



                                    </View>

                                </View>


                            )
                        }) : <View style={tw`flex-1 w-full items-center justify-center py-10`}>
                            <Avatar
                                size={150}
                                rounded
                                containerStyle={[tw`w-[150px] h-[150px] mx-4 `, { zIndex: 15 }]}
                                source={require('@/assets/img/clockgestorum.gif')}

                            />
                        </View>}




                    </ScrollView>
                </View>
            </View>
        </SecondaryLayout>
    );
};

export default Documentaciontable;

const styles = StyleSheet.create({});