import { Dimensions, StyleSheet, Text, TouchableOpacity, View, Animated, Modal, SafeAreaView, ScrollView } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import SecondaryLayout from '@/src/layouts/SecondaryLayout';
import { tw } from '@/lib';
import Pipe from '@/src/Icons/Pipe';
import ArrowDown from '@/src/Icons/ArrowDown';
import { CustomButton as Buttons } from '@/src/components/Common/Button';
import { colorpallet } from '@/src/color/color';
import { Modals } from '@/src/components/Modal';
import ArrowLeft from '@/src/Icons/ArrowLeft';
import RedCross from '@/src/Icons/RedCross';
import Cross from '@/src/Icons/Cross';
import { InfinityScroll } from '@/src/components/InfinityScroll';
import { Data, DataGRaph } from '@/src/interfaces/IncidenciasInterface';
import { navigates } from '@/RootNavigation';
import { Avatar } from 'react-native-elements';
import GreenButton from '@/src/Icons/GreenButton';
import IncidenciasService from '@/src/Services/Incidencias.service'
import Ray from '@/src/Icons/ray';




const IncidenciasPrincipal = () => {
    // Estado para controlar la visibilidad del modal

    const [secondAligment, setSecondAligment] = useState<boolean>(false)
    const [graphData, setGraphData] = useState<DataGRaph>()

    const [stateManagement, setStateManagement] = useState([
        {
            appear: false
        },
        {
            appear: false

        },
        {
            appear: false
        },
        {
            appear: false
        }
    ])

    const [dataManagement, setDataManagemente] = useState<Data[]>([{
        dataName: {
            name: 'Dennis Leon',
            gerencia: 'Gerencia',
            subgerencia: 'General',
        },
        persondata: [{
            namePerson: 'José Antonio Pérez Ruíz',
            picture: '',
            insidencias: [
                {
                    dia: 'L',
                    insidencia: 'A'
                },
                {
                    dia: 'M',
                    insidencia: 'A'
                },
                {
                    dia: 'X',
                    insidencia: 'D'
                },
                {
                    dia: 'J',
                    insidencia: 'A'
                },
                {
                    dia: 'V',
                    insidencia: 'F'
                },
                {
                    dia: 'S',
                    insidencia: <Ray color='gray' />
                },
                {
                    dia: 'D',
                    insidencia: <Ray color='gray' />
                }
            ]
        }
        ]
    }, {
        dataName: {
            name: 'Dennis Leon',
            gerencia: 'Gerencia',
            subgerencia: 'General',
        },
        persondata: [{
            namePerson: 'José Antonio Pérez Ruíz',
            picture: '',
            insidencias: [
                {
                    dia: 'L',
                    insidencia: 'A'
                },
                {
                    dia: 'M',
                    insidencia: 'A'
                },
                {
                    dia: 'X',
                    insidencia: 'D'
                },
                {
                    dia: 'J',
                    insidencia: 'A'
                },
                {
                    dia: 'V',
                    insidencia: 'F'
                },
                {
                    dia: 'S',
                    insidencia: <Ray color='gray' />
                },
                {
                    dia: 'D',
                    insidencia: <Ray color='gray' />
                }
            ]
        },
        {
            namePerson: 'José Antonio Pérez Ruíz',
            picture: '',
            insidencias: [
                {
                    dia: 'L',
                    insidencia: 'A'
                },
                {
                    dia: 'M',
                    insidencia: 'A'
                },
                {
                    dia: 'X',
                    insidencia: 'D'
                },
                {
                    dia: 'J',
                    insidencia: 'A'
                },
                {
                    dia: 'V',
                    insidencia: 'F'
                },
                {
                    dia: 'S',
                    insidencia: <Ray color='gray' />
                },
                {
                    dia: 'D',
                    insidencia: <Ray color='gray' />
                }
            ]
        }]
    }, {
        dataName: {
            name: 'Dennis Leon',
            gerencia: 'Gerencia',
            subgerencia: 'General',
        },
        persondata: [{
            namePerson: 'José Antonio Pérez Ruíz',
            picture: '',
            insidencias: [
                {
                    dia: 'L',
                    insidencia: 'A'
                },
                {
                    dia: 'M',
                    insidencia: 'A'
                },
                {
                    dia: 'X',
                    insidencia: 'D'
                },
                {
                    dia: 'J',
                    insidencia: 'A'
                },
                {
                    dia: 'V',
                    insidencia: 'F'
                },
                {
                    dia: 'S',
                    insidencia: <Ray color='gray' />
                },
                {
                    dia: 'D',
                    insidencia: <Ray color='gray' />
                }
            ]
        },
        {
            namePerson: 'José Antonio Pérez Ruíz',
            picture: '',
            insidencias: [
                {
                    dia: 'L',
                    insidencia: 'A'
                },
                {
                    dia: 'M',
                    insidencia: 'A'
                },
                {
                    dia: 'X',
                    insidencia: 'D'
                },
                {
                    dia: 'J',
                    insidencia: 'A'
                },
                {
                    dia: 'V',
                    insidencia: 'F'
                },
                {
                    dia: 'S',
                    insidencia: <Ray color='gray' />
                },
                {
                    dia: 'D',
                    insidencia: <Ray color='gray' />
                }
            ]
        }]
    }, {
        dataName: {
            name: 'Dennis Leon',
            gerencia: 'Gerencia',
            subgerencia: 'General',
        },
        persondata: [{
            namePerson: 'José Antonio Pérez Ruíz',
            picture: '',
            insidencias: [
                {
                    dia: 'L',
                    insidencia: 'A'
                },
                {
                    dia: 'M',
                    insidencia: 'A'
                },
                {
                    dia: 'X',
                    insidencia: 'D'
                },
                {
                    dia: 'J',
                    insidencia: 'A'
                },
                {
                    dia: 'V',
                    insidencia: 'F'
                },
                {
                    dia: 'S',
                    insidencia: <Ray color='gray' />
                },
                {
                    dia: 'D',
                    insidencia: <Ray color='gray' />
                }
            ]
        },
        {
            namePerson: 'José Antonio Pérez Ruíz',
            picture: '',
            insidencias: [
                {
                    dia: 'L',
                    insidencia: 'A'
                },
                {
                    dia: 'M',
                    insidencia: 'A'
                },
                {
                    dia: 'X',
                    insidencia: 'D'
                },
                {
                    dia: 'J',
                    insidencia: 'A'
                },
                {
                    dia: 'V',
                    insidencia: 'F'
                },
                {
                    dia: 'S',
                    insidencia: <Ray color='gray' />
                },
                {
                    dia: 'D',
                    insidencia: <Ray color='gray' />
                }
            ]
        }]
    }, {
        dataName: {
            name: 'Dennis Leon',
            gerencia: 'Gerencia',
            subgerencia: 'General',
        },
        persondata: [{
            namePerson: 'José Antonio Pérez Ruíz',
            picture: '',
            insidencias: [
                {
                    dia: 'L',
                    insidencia: 'A'
                },
                {
                    dia: 'M',
                    insidencia: 'A'
                },
                {
                    dia: 'X',
                    insidencia: 'D'
                },
                {
                    dia: 'J',
                    insidencia: 'A'
                },
                {
                    dia: 'V',
                    insidencia: 'F'
                },
                {
                    dia: 'S',
                    insidencia: <Ray color='gray' />
                },
                {
                    dia: 'D',
                    insidencia: <Ray color='gray' />
                }
            ]
        },
        {
            namePerson: 'José Antonio Pérez Ruíz',
            picture: '',
            insidencias: [
                {
                    dia: 'L',
                    insidencia: 'A'
                },
                {
                    dia: 'M',
                    insidencia: 'A'
                },
                {
                    dia: 'X',
                    insidencia: 'D'
                },
                {
                    dia: 'J',
                    insidencia: 'A'
                },
                {
                    dia: 'V',
                    insidencia: 'F'
                },
                {
                    dia: 'S',
                    insidencia: '-'
                },
                {
                    dia: 'D',
                    insidencia: '-'
                }
            ]
        }]
    }])

    // Función para abrir el modal


    const openCloseModal = (id: number) => {
        setStateManagement(prevState =>
            prevState.map((item, index) =>
                index === id ? { ...item, appear: !item.appear } : item
            )
        );
    };


    const SecondPage = () => {

        setSecondAligment(true)
    }

    const getData = useCallback(async () => {
        const data = (await IncidenciasService.getIncidencias()).data.data
        setGraphData(data)

    }, [])

    useEffect(() => {
        getData()

    }, [getData])

    // Función para cerrar el modal


    const renderItem = ({ item }: { item: Data }) => {

        return (

            <View style={tw`flex-grow-1 w-full `}>
                <View style={tw`flex items-center flex-row justify-start px-4  w-[390px] h-[42px] bg-[${colorpallet.textprimary}] flex-wrap`}>
                    {/* Assuming persondata is an array and we want to display the name of the first person */}

                    <Text style={tw`font-bold uppercase text-white text-lg`}>{item.dataName.name} </Text>
                    <Text style={tw`font-bold uppercase text-white text-xl`}> | </Text>
                    <Text style={tw`font-bold uppercase text-white text-lg`}> {item.dataName.gerencia} </Text>
                    <Text style={tw`font-bold uppercase text-white text-xl`}> | </Text>
                    <Text style={tw`font-bold uppercase text-white text-lg`}> {item.dataName.subgerencia} </Text>

                </View>
                {item.persondata.map((s, t: number) => {

                    return (
                        <TouchableOpacity style={tw`flex  w-[368px] h-[100px] mx-4  bg-white rounded-lg items-center justify-around  mt-4 mb-2 shadow-lg`}
                        >
                            <View style={tw`flex w-full  items-start flex-row justify-around`} key={t}>
                                <Avatar
                                    size={10}
                                    rounded
                                    containerStyle={[tw`w-[60px] h-[60px] mx-4 `, { zIndex: 15 }]}
                                    source={require('@/assets/img/profilePicture.png')}

                                />
                                <View style={tw`flex items-center justify-center right-2 pt-1`}>

                                    <Text style={tw` text-[${colorpallet.primary}] font-semibold text-lg uppercase right-6`}>{s.namePerson}</Text>
                                    <View style={tw`flex flex-row items-center justify-between gap-4`}>
                                        {s.insidencias.map((s, index) => {
                                            let color = (s.insidencia === 'A') ? '#00ACAC' :
                                                (s.insidencia === 'D') ? '#B9B9B9' :
                                                    (s.insidencia === 'F') ? '#FF5B57' :
                                                        'white'; // Default color if none of the conditions are met

                                            return (
                                                <View style={tw`flex`}>
                                                    <Text key={index} style={tw` text-[${colorpallet.gray}] font-semibold  uppercase`}>{s.dia}</Text>

                                                    <TouchableOpacity
                                                        style={tw`flex items-center  w-[24px] h-[24px] rounded-full bg-[${color}] pr-[2px] right-2 ${color === 'white' ? ` border border-1 border-gray-400` : `border-1`}`}
                                                        onPress={() => openCloseModal(3)}>
                                                        <Text style={tw`text-white`}> {s.insidencia}</Text>



                                                    </TouchableOpacity>
                                                </View>


                                            )

                                        }

                                        )}



                                    </View>


                                </View>




                            </View>





                        </TouchableOpacity>


                    )
                })}


            </View>

        );
    };


    return (
        <SecondaryLayout text='Incidencias' inputText>
            <View style={tw`flex-1 items-center justify-start`}>
                {!secondAligment ? <View style={tw`flex w-full items-center justify-around`}>
                    <TouchableOpacity
                        style={tw`flex flex-row w-[346px] h-[41px] items-center justify-start bg-white rounded-lg mt-4`}
                        onPress={() => openCloseModal(0)}
                    >
                        <View style={tw`flex items-start justify-start px-4`}>
                            <Pipe color="#B9B9B9" />
                        </View>
                        <View style={tw`flex w-[250px]`}>
                            <Text style={tw`text-lg text-[#585858]`}>Proceso</Text>
                        </View>
                        <View style={tw`flex items-center justify-end pt-2 px-4`}>
                            <ArrowDown />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity

                        style={tw`flex flex-row w-[346px] h-[41px] items-center justify-start bg-white rounded-lg mt-2`}
                        onPress={() => openCloseModal(1)}
                    >
                        <View style={tw`flex items-start justify-start px-4`}>
                            <Pipe color="#B9B9B9" />
                        </View>
                        <View style={tw`flex w-[250px]`}>
                            <Text style={tw`text-lg text-[#585858]`}>Centro de costos</Text>
                        </View>
                        <View style={tw`flex items-center justify-end pt-2 px-4`}>
                            <ArrowDown />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={tw`flex flex-row w-[346px] h-[41px] items-center justify-start bg-white rounded-lg mt-2`}
                        onPress={() => openCloseModal(2)}
                    >
                        <View style={tw`flex items-start justify-start px-4`}>
                            <Pipe color="#B9B9B9" />
                        </View>
                        <View style={tw`flex w-[250px]`}>
                            <Text style={tw`text-lg text-[#585858]`}>Periodo</Text>
                        </View>
                        <View style={tw`flex items-center justify-end pt-2 px-4`}>
                            <ArrowDown />
                        </View>
                    </TouchableOpacity>

                    <Buttons
                        color={colorpallet.green}
                        onPress={SecondPage}
                        type='button'
                        text='Consultar'
                        style={tw`w-[350px] pt-4`}
                    />

                    {/* Modal Component */}
                    <Modals width='390' heigt='262' stateappear={stateManagement[0].appear}  >
                        <View style={tw`flex-1 justify-between`}>
                            <View style={tw`flex w-full  items-center flex-row justify-between`}>
                                <TouchableOpacity style={tw`flex items-center justify-end `} onPress={() => openCloseModal(0)}>

                                    <ArrowLeft color='black' />
                                </TouchableOpacity>

                                <View style={tw`flex items-start justify-start`}>
                                    <Text style={tw`font-bold uppercase `}>Seleccionar proceso</Text>
                                </View>
                                <View style={tw`flex w-[100px]`}></View>







                                <TouchableOpacity style={tw`flex items-center justify-end `} onPress={() => openCloseModal(0)}>
                                    <Cross color="black" />

                                </TouchableOpacity>

                            </View>

                            <View style={tw`flex w-[360px] items-center justify-center `}>
                                {graphData?.company_process_model.map((s, t) => {
                                    return (
                                        <TouchableOpacity key={t} style={tw`flex w-full flex-row py-2 px-4`}>
                                            <Text style={tw`font-semibold`}>{s.process_name}</Text>

                                        </TouchableOpacity>
                                    )
                                })}
                            </View>

                            <View style={tw`flex w-full items-center justify-around px-2 bottom-4`}>
                                <Buttons
                                    color={colorpallet.green}
                                    type='button'
                                    text='Aplicar'
                                    style={tw`w-[350px] `}
                                />

                            </View>

                        </View>

                    </Modals>

                    <Modals width='390' heigt='488' margin='350' stateappear={stateManagement[1].appear}  >
                        <View style={tw`flex-1 justify-between`}>
                            <View style={tw`flex w-full  items-center flex-row justify-between`}>
                                <TouchableOpacity style={tw`flex items-center justify-end `} onPress={() => openCloseModal(1)}>

                                    <ArrowLeft color='black' />
                                </TouchableOpacity>

                                <View style={tw`flex items-start justify-start`}>
                                    <Text style={tw`font-bold uppercase `}>seleccionar centro de costos</Text>
                                </View>



                                <TouchableOpacity style={tw`flex items-center justify-end `} onPress={() => openCloseModal(1)}>
                                    <Cross color="black" />

                                </TouchableOpacity>

                            </View>


                            <ScrollView showsVerticalScrollIndicator contentContainerStyle={tw` w-full flex-grow bg-white`}>
                                {graphData?.profit_centers.map((s, t) => {
                                    return (
                                        <TouchableOpacity key={t} style={tw`flex w-full flex-row py-2 px-4`}>
                                            <Text style={tw`font-semibold`}>{s.name}</Text>

                                        </TouchableOpacity>
                                    )
                                })}
                            </ScrollView>

                            <View style={tw`flex w-full items-center justify-around px-2 bottom-8`}>
                                <Buttons
                                    color={colorpallet.green}
                                    type='button'
                                    text='Aplicar'
                                    style={tw`w-[350px] `}
                                />

                            </View>

                        </View>

                    </Modals>


                    <Modals width='390' heigt='262' stateappear={stateManagement[2].appear}  >
                        <View style={tw`flex-1 justify-between`}>
                            <View style={tw`flex w-full  items-center flex-row justify-between`}>
                                <TouchableOpacity style={tw`flex items-center justify-end `} onPress={() => openCloseModal(2)}>

                                    <ArrowLeft color='black' />
                                </TouchableOpacity>

                                <View style={tw`flex items-start justify-start`}>
                                    <Text style={tw`font-bold uppercase `}>Seleccionar periodo</Text>
                                </View>



                                <TouchableOpacity style={tw`flex items-center justify-end `} onPress={() => openCloseModal(2)}>
                                    <Cross color="black" />

                                </TouchableOpacity>

                            </View>

                            <ScrollView showsVerticalScrollIndicator contentContainerStyle={tw`w-full flex-grow bg-white items-center justify-center`}>
                                {graphData?.dates && graphData.dates.length > 0 && graphData.dates[0] ? (
                                    graphData.dates[0].map((s, t) => (
                                        <TouchableOpacity key={t} style={tw`flex w-full flex-row py-2 px-4`}>
                                            <Text style={tw`font-semibold`}>{`${s.initial_date } - ${s.final_date}`}</Text>
                                        </TouchableOpacity>
                                    ))
                                ) : (
                                    <Text style={tw`text-center py-4`}>No data available</Text>
                                )}
                            </ScrollView>

                            <View style={tw`flex w-full items-center justify-around px-2 bottom-4`}>
                                <Buttons
                                    color={colorpallet.green}

                                    type='button'
                                    text='Aplicar'
                                    style={tw`w-[350px] `}
                                />

                            </View>

                        </View>

                    </Modals>


                </View> :


                    <View style={tw`flex w-full items-center justify-around`}>
                        <InfinityScroll
                            data={dataManagement}
                            Component={renderItem} />
                    </View>
                }

            </View>
            <Modals width='390' heigt='450' margin='400' stateappear={stateManagement[3].appear}  >
                <View style={tw`flex-1 justify-between`}>
                    <View style={tw`flex w-full  items-center flex-row justify-between`}>
                        <TouchableOpacity style={tw`flex items-center justify-end `} onPress={() => openCloseModal(3)}>

                            <ArrowLeft color='black' />
                        </TouchableOpacity>

                        <View style={tw`flex items-start justify-start`}>
                            <Text style={tw`font-bold uppercase `}>Seleccionar incidencia</Text>
                        </View>



                        <TouchableOpacity style={tw`flex items-center justify-end `} onPress={() => openCloseModal(3)}>
                            <Cross color="black" />

                        </TouchableOpacity>

                    </View>

                    <View style={tw`flex my-2`}>
                        <View style={tw`flex w-full items-center justify-around px-2 bottom-4`}>
                            <Buttons
                                color={colorpallet.green}
                                type='button'
                                text='Aplicar'
                                style={[tw`w-[350px]`, { marginBottom: 10 }]} // Añade margen inferior aquí
                            />
                        </View>
                        <View style={tw`flex w-full items-center justify-around px-2 bottom-4`}>
                            <Buttons
                                color={colorpallet.red}
                                type='button'
                                text='Limpiar'
                                style={tw`w-[350px]`}
                            />
                        </View>
                    </View>





                </View>

            </Modals>



        </SecondaryLayout>
    );
};

export default IncidenciasPrincipal;