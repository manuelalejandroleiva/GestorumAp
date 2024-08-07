import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { tw } from '@/lib';
import Plus from '@/src/Icons/plus';
import Minus from '@/src/Icons/Minus';
import BtnPrev from '@/src/Icons/btnPrev';
import BtnGetStarted from '@/src/Icons/btnGetStarted';
import { useAppDispatch, useAppSelector } from '@/src/Store/hooks';
import { RootState } from '@/src/Store';
import { CustomButton as Buttons } from '@/src/components/Common/Button';
import { colorpallet } from '@/src/color/color';
import SecondaryLayout from '@/src/layouts/SecondaryLayout';
import { navigates } from '@/RootNavigation';
import { setPicture } from '@/src/Store/Picture.store';

const DocumentacionFotografia = () => {
    const routes = useRoute();
    //@ts-ignore
    const { name } = routes.params;

    const dispatch = useAppDispatch()
    const data = useAppSelector((state: RootState) => state.pictureSlice);

    const [index, setIndex] = useState<number>(0);

    const imageUri = data.path.length > 0 ? data.path[index] : null;

    const changePictureminus = () => {
        setIndex(prev => (prev > 0 ? prev - 1 : prev)); // Decrementa el índice solo si no es la primera imagen
    };

    const changePictureplus = () => {
        setIndex(prev => (prev < data.path.length - 1 ? prev + 1 : prev)); // Incrementa el índice solo si no es la última imagen
    };

    const reducePicture = () => {

        const pathArray = data.path ? [...data.path] : [];  // Clone the array to avoid mutation
        const pathItem = pathArray.pop();
        dispatch(setPicture({
            path: pathItem ? [pathItem] : [],  // Use array with the single item or empty array
            amount: 0
        }));

    }

    return (
        <SecondaryLayout text='DOCUMENTACIÓN DE EMPLEADOS'>
            <View style={tw`flex w-full items-center justify-around`}>
                <View style={tw`flex w-[346px] bg-white rounded-lg shadow-lg items-center justify-start mt-4 pb-4`}>
                    <View style={tw`flex w-full flex-row items-center justify-between mt-6`}>
                        <View style={tw`flex items-center justify-start px-4`}>
                            <Text style={tw`text-lg`}>Documento</Text>
                        </View>
                        <View style={tw`flex items-end justify-end px-6`}>
                            <Text style={tw`text-lg`}>Páginas</Text>
                        </View>
                    </View>
                    <View style={tw`flex w-full flex-row items-center justify-between`}>
                        <View style={tw`flex items-center justify-start px-4`}>
                            <Text style={tw`text-sm`}>{name && name}</Text>
                        </View>
                        <View style={tw`flex flex-row items-end justify-end px-4`}>
                            <TouchableOpacity onPress={() => navigates('Fotografias')}>
                                <Plus color="#00ACAC" />
                            </TouchableOpacity>
                            <View style={tw`flex flex-row w-[60px] px-1`}>
                                <Text style={tw`text-sm text-[${colorpallet.textprimary}]`}>{index + 1}</Text>
                                <Text style={{ letterSpacing: 1 }}> de </Text>
                                <Text style={tw`text-sm text-[${colorpallet.textprimary}]`}>{data.path.length}</Text>
                            </View>
                            <TouchableOpacity onPress={reducePicture}>
                                <Minus color="#DF2929" />
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                <TouchableOpacity
                    style={tw`flex-grow w-[346px] h-[368px] items-center justify-center bg-white rounded-lg mt-4`}
                    onPress={() => navigates('Fotografias')}
                >
                    {imageUri ? (
                        <Image
                            source={{ uri: imageUri }}
                            style={tw`w-[346px] h-[368px]`}
                            resizeMode="cover"

                        />
                    ) : (
                        <Image
                            source={require('@/assets/img/Camera.png')}
                            style={styles.image}

                        />
                    )}
                </TouchableOpacity>

                <View style={tw`flex flex-row items-center w-[346px] h-[80px] justify-around pt-4`}>
                    <TouchableOpacity onPress={changePictureminus}>
                        <BtnPrev />
                    </TouchableOpacity>
                    <Text>{index + 1} de {data.path.length}</Text>
                    <TouchableOpacity onPress={changePictureplus}>
                        <BtnGetStarted />
                    </TouchableOpacity>
                </View>

                <View style={tw`flex-1 items-center w-full`}>
                    <Buttons
                        type='button'
                        text='Guardar'
                        color={colorpallet.green}
                        style={tw`w-[346px] h-[42px] pt-2`}
                    />
                </View>
            </View>
        </SecondaryLayout>
    );
};

const styles = StyleSheet.create({
    image: {
        width: '50%',
        height: '50%',
        borderRadius: 10, // Opcional: redondear bordes si se desea
    },
});

export default DocumentacionFotografia;