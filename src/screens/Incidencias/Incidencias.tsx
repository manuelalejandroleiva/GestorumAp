import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import SecondaryLayout from '@/src/layouts/SecondaryLayout';
import { PieChart } from 'react-native-gifted-charts';
import { tw } from '@/lib';
import { colorpallet } from '@/src/color/color';
import { InfinityScroll } from '@/src/components/InfinityScroll';
import IncidenciasService from '@/src/Services/Incidencias.service';
import { groupItems } from '@/src/data/group';
import { Avatar } from 'react-native-elements';
import { useAppDispatch, useAppSelector } from '@/src/Store/hooks';
import { resetIncidenciaList, setIncidenciaList } from '@/src/Store/IncidenciaList.store';
import { RootState } from '@/src/Store';
import { useToast } from 'react-native-toast-notifications';
import FontAwesome from "react-native-vector-icons/FontAwesome";

const colorMap = {
    'Vacaciones': '#B132A9',
    'Hora extra': '#D49433',
    'Retardo': '#7B3153',
    'Castigo': '#008000',
    'Registró entrada': '#5CFE0B',
    'Sin registro(F)': '#FF5733',
    'Incapacidad': '#D49433',
    'Asistencia': '#002366',
    'Jornada incompleta': '#046307',
    'Descanso': '#1E90FF',
    'Permiso Jornada': '#008000',
    // Add other incident types and their colors here
};

const Incidencias = () => {
    const [data, setData] = useState([]);
    const [copyData, setCopyData] = useState([...data])
    const [state, setState] = useState<boolean>(false);
    const dispatch = useAppDispatch()
    const toast=useToast()
    const searchData = useAppSelector((state: RootState) => state.IncidenciasListSlice);

    const transformData = (centers: any) => {
        return centers.reduce((incidentsCostCenter: any, center: any) => {
            const incidents = center.incidents.flat();

            // Generate pieData and legend based on the actual incidents
            //@ts-ignore
            const pieData = incidents.map(incident => {

                
                //@ts-ignore
                const color = colorMap[incident.name] || '#008000'; // Default to white if not found
                return {
                    value: incident.total,
                    color: color,
                    text: incident.total.toString(),
                    name: incident.name, // Track the incident name for the legend
                };
            });

            // Create the legend directly from the pieData
            //@ts-ignore
            const leyend = pieData.map(incident => ({
                color: incident.color,
                name: `${incident.name}`,
            }));

            incidentsCostCenter.push({
                name: center.name,
                pieData: pieData,
                leyend: leyend,
            });

            return incidentsCostCenter;
        }, []);
    };

    const showToast = (msg: string, type: string) => {
        toast.show(msg, {
          placement: "bottom",
          type: type,
          duration: 3000,
          successColor: colorpallet.red,
          successIcon: <FontAwesome name="check" size={18} color={"white"} />,
        });
      };

    const getData = useCallback(async () => {
        try {
            setState(true);
            const response = await IncidenciasService.IncidentsProfitCenter();
            const transformedData = transformData(response.data.data);
            setData(transformedData);
            setCopyData(transformedData)
        } catch (error) {
                showToast('Ocurrio un error a la hora de cargar los datos','error')
        } finally {
            setState(false);
        }
    }, []);

    const handleSearch = useCallback(() => {
        

        if (searchData.search && searchData.search) {
            //@ts-ignore
            const filteredIncidencias = copyData.filter(x => x.name.toLowerCase().includes(searchData.search.toLowerCase()));
            setData(filteredIncidencias);
        } else {
            setData(
                [...copyData]
            )
        }

    }, [searchData.search]);

    useEffect(() => {
        handleSearch();
    }, [handleSearch]);


    useEffect(() => {
        getData();
    }, [getData]);

    const renderItem = ({ item }: any) => (
        <View style={tw`flex w-[346px] items-center justify-around h-[300px] bg-[${colorpallet.graphcolor}] rounded-lg mt-4 shadow-md`}>
            <Text style={tw`uppercase text-lg text-white font-semibold`}>{item.name}</Text>
            <PieChart
                donut
                showText
                textColor="white"
                radius={100}
                textSize={15}
                focusOnPress
                showValuesAsLabels
                textBackgroundRadius={10}
                data={item.pieData}
            />
            <View style={tw`flex w-full flex-row ml-2 items-center justify-around`}>
                <View style={tw`flex items-center justify-around w-[290px] mx-2`}>
                    {groupItems(item.leyend, 6).map((group, groupIndex) => (
                        <View key={groupIndex} style={tw`flex flex-row justify-between w-full flex-wrap`}>
                            {group.map((s: any, index: number) => (
                                <View key={index} style={tw`flex flex-row mx-2`}>
                                    <View style={[tw`w-[12px] h-[9px] bg-[${s.color}]`, { marginTop: 4 }]} />
                                    <Text style={tw`text-white font-semibold`}>{s.name}</Text>
                                </View>
                            ))}
                        </View>
                    ))}
                </View>
            </View>
        </View>
    );

    return (
        <SecondaryLayout text='INCIDENCIAS' drop={true}>
            {!state ? (
                <InfinityScroll
                    Component={renderItem}
                    data={data}
                    SeparatorComponent={() => <View style={{ height: 20 }} />}
                    contentContainerStyle={tw`pb-40`}

                />
            ) : (
                <View style={tw`flex-1 w-full items-center justify-center py-10`}>
                    <Avatar
                        size={150}
                        rounded
                        containerStyle={[tw`w-[150px] h-[150px] mx-4 `, { zIndex: 15 }]}
                        source={require('@/assets/img/clockgestorum.gif')}

                    />
                </View>
            )}
        </SecondaryLayout>
    );
};

export default Incidencias;

const styles = StyleSheet.create({});