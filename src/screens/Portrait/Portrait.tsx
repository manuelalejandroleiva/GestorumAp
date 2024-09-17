import { ActivityIndicator, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import SecondaryLayout from '@/src/layouts/SecondaryLayout';
import { tw } from '@/lib';
import { Avatar } from 'react-native-elements';
import { colorpallet } from '@/src/color/color';
import { ArrowFront } from '@/src/Icons/ButtonArrowFront';
import { PieChart } from 'react-native-gifted-charts';
import { navigates } from '@/RootNavigation';
import { useAppDispatch, useAppSelector } from '@/src/Store/hooks';
import { setScanneds } from '@/src/Store/access.store';
import { RootState } from '@/src/Store';
import { Modals } from '@/src/components/Modal';
import ArrowLeft from '@/src/Icons/ArrowLeft';
import Cross from '@/src/Icons/Cross';
import { CustomButton as Buttons } from '@/src/components/Common/Button';
import IncidenciasService from '@/src/Services/Incidencias.service';
import Exclamation from '@/src/Icons/Exclamation';
import { Lines } from '@/src/Icons/Line';
import { resetFacial, setFacial } from '@/src/Store/facial.store';
import { groupItems } from '@/src/data/group';
import { black } from 'react-native-paper/lib/typescript/styles/themes/v2/colors';
import { ScrollView } from 'react-native-gesture-handler';

interface PieDataItem {
  value: number;
  color: string;
  text: string;
}

const Portrait = () => {
  const dispatch = useAppDispatch();
  const data = useAppSelector((state: RootState) => state.userSlice);
  const facialData = useAppSelector((state: RootState) => state.facialSlice);
  const [state, setState] = useState<boolean>(false);
  const [stateManagement, setStateManagement] = useState([
    { appear: false },
    { appear: false },
    { appear: false },
    { appear: false },
  ]);

  const openCloseModal = (id: number) => {
    setStateManagement(prevState =>
      prevState.map((item, index) =>
        index === id ? { ...item, appear: !item.appear } : item
      )
    );
  };

  const [pieData, setPieData] = useState<PieDataItem[]>([]);
  const [leyend, setLeyend] = useState<any[]>([]);

  const error = useCallback(() => {
    if (facialData.error === 0) {
      openCloseModal(2);
    } else if (facialData.error === 1) {
      openCloseModal(1);
    }
  }, [facialData.error]);

  const getData = async () => {
    try {
      setState(true); // Cambia el estado antes de hacer la llamada async
      const response = await IncidenciasService.IncidentsProfitCenter();
      const data = response.data.data.map(s => s.incidents);

      // Procesamiento de datos
      const result = data.flat().reduce((incidentdashboard: any, item) => {
        const { name, total } = item;
        if (!incidentdashboard[name]) {
          incidentdashboard[name] = 0;
        }
        incidentdashboard[name] += total;
        return incidentdashboard;
      }, {});

      const colors = [
        '#FF5733', // Vibrant orange
        '#33FF57', // Bright green
        '#3357FF', // Bright blue
        '#FF33A8', // Bright pink
        '#FFFF33', // Bright yellow
        '#00FFFF', // Cyan
        '#FF6600', // Bright orange
        '#00FF00', // Lime green
        '#FF0000', // Red
        '#00FF7F', // Spring green
        '#FF1493', // Deep pink
        '#FFD700', // Gold
        '#ADFF2F', // Green yellow
        '#8A2BE2', // Blue violet
        '#FF6347', // Tomato
        '#4682B4', // Steel blue
    ];

      const pieData = Object.entries(result).map(([name, total], index) => ({
        value: total as number,
        color: colors[index % colors.length],
        text: total && total.toString(),
      }));

      const incidencias = Object.entries(result).map(([name], index) => ({
        color: colors[index % colors.length],
        name: name.toString(),
      }));

      setPieData(pieData as PieDataItem[]);
      setLeyend(incidencias);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setState(false); // Cambia el estado después de la llamada async
    }
  };

  useEffect(() => {
    error();
    getData();
  }, [facialData.error]);

  return (
    <SecondaryLayout text="INICIO">
       <ScrollView showsVerticalScrollIndicator contentContainerStyle={tw` w-full flex-grow `}>
        <View style={tw`flex w-full items-center justify-around py-4`}>
          <View
            style={tw`flex-grow-1 w-[346px] h-[160px] bg-white rounded-lg items-center justify-around pt-2 shadow-lg`}
          >
            <Avatar
              size={20}
              rounded
              containerStyle={[tw`w-[114px] h-[130px] bottom-8`, { zIndex: 15 }]}
              source={{ uri: `https://${data.photo}` }}
            />
            <View style={tw`flex w-full items-center justify-around mb-4`}>
              <Text style={tw`text-[${colorpallet.primary}] font-semibold text-lg`}>
                Bienvenido  
              </Text>
              <Text style={tw`text-[${colorpallet.primary}] font-semibold text-lg`}>
              {data.fullname}
              </Text>
              
            </View>
          </View>
          <View
            style={tw`flex w-[346px] flex-row items-center justify-around h-[60px] bg-[${colorpallet.textprimary}] rounded-lg mt-4 shadow-md`}
          >
            <Text style={tw`text-base font-semibold text-white`}>REGISTRAR ASISTENCIA</Text>
            <TouchableOpacity onPress={() => openCloseModal(0)}>
              <ArrowFront color="#5A646E" />
            </TouchableOpacity>
          </View>

          {!state ? (
            <View
              style={tw`flex w-[346px] items-center justify-between max-h-[490px] bg-[${colorpallet.graphcolor}] rounded-lg mt-4 pb-4 shadow-md`}
            >
              <PieChart
                donut
                showText
                textColor="white"
                radius={80}
                textSize={15}
                focusOnPress
                showValuesAsLabels
                textBackgroundRadius={15}
                data={pieData}
              />
              <View style={tw`flex w-full flex-row ml-2 items-center justify-between`}>
                <View style={tw`flex items-start justify-around w-[290px] mx-2`}>
                  {groupItems(leyend, 6).map((group, groupIndex) => (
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
                <TouchableOpacity
                  style={tw`flex items-end justify-between mt-8 mr-4 pt-4`}
                  onPress={() => navigates('Incidenciass')}
                >
                  <ArrowFront background={colorpallet.textprimary} color={colorpallet.graphcolor} />
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <View style={tw`w-full items-center justify-center py-10`}>
              <Avatar
                            size={150}
                            rounded
                            containerStyle={[tw`w-[250px] h-[250px] mx-4 `, { zIndex: 15 }]}
                            source={require('@/assets/img/clockgestorum.gif')}

                        />
            </View>
          )}
        </View>
        
      </ScrollView>

      {/* Modal para seleccionar si es facial o QR */}
      <Modals width="390" heigt="262" stateappear={stateManagement[0].appear}>
        <View style={tw`flex-1 justify-between`}>
          <View style={tw`flex w-full items-center flex-row justify-between`}>
            <TouchableOpacity style={tw`flex items-center justify-end`} onPress={() => openCloseModal(0)}>
              <ArrowLeft color="black" />
            </TouchableOpacity>
            <View style={tw`flex items-start justify-start`}>
              <Text style={tw`font-bold uppercase`}>Registro de incidencia</Text>
            </View>
            <TouchableOpacity style={tw`flex items-center justify-end`} onPress={() => openCloseModal(0)}>
              <Cross color="black" />
            </TouchableOpacity>
          </View>
          <View style={tw`flex w-[350px] items-center justify-between`}>
            <Text style={tw`font-semibold text-lg`}>Selecciona el método de registro para la incidencia</Text>
          </View>
          <View style={tw`flex w-full items-center justify-around px-2 bottom-4`}>
            <Buttons
              color={colorpallet.textprimary}
              type="button"
              text="Facial"
              style={tw`w-[350px]`}
              onPress={() => {
                dispatch(setScanneds({ active: true }));
                openCloseModal(0);
                navigates('code', { start: 'Facial', read: true });
              }}
            />
            <Buttons
              color={colorpallet.blue}
              type="button"
              text="CÓDIGO QR"
              style={tw`w-[350px] pt-2`}
              onPress={() => {
                dispatch(setScanneds({ scanned: true }));
                openCloseModal(0);
                navigates('code', { start: 'Facial', read: false });
              }}
            />
          </View>
        </View>
      </Modals>

      {/* Modal de Error */}
      <Modals width="354" heigt="285" stateappear={stateManagement[1].appear}>
        <View style={tw`flex-1 justify-between`}>
          <View style={tw`flex w-full items-center flex-row justify-between`}>
            <TouchableOpacity style={tw`flex items-center justify-end`} onPress={() => openCloseModal(1)}>
              <Cross color="black" />
            </TouchableOpacity>
          </View>
          <View style={tw`flex w-full items-center justify-between`}>
            <Text style={tw`font-semibold text-lg`}>¡Ocurrió un error!</Text>
          </View>
          <View style={tw`flex w-full items-center justify-between`}>
            <Exclamation color="red" />
          </View>
          <View style={tw`flex w-full items-center justify-between`}>
            <Text>Por favor, inténtalo nuevamente.</Text>
          </View>
        </View>
      </Modals>
    </SecondaryLayout>
  );
};

export default Portrait;