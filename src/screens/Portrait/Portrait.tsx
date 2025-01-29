import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { ReactNode, useCallback, useEffect, useMemo, useState } from 'react';
import SecondaryLayout from '@/src/layouts/SecondaryLayout';
import { tw } from '@/lib';
import { Avatar } from 'react-native-elements';
import { colorpallet } from '@/src/color/color';
import { ArrowFront } from '@/src/Icons/ButtonArrowFront';
import {  BarChart } from 'react-native-gifted-charts';
import { navigates } from '@/RootNavigation';
import { useAppDispatch, useAppSelector } from '@/src/Store/hooks';
import { setScanneds } from '@/src/Store/access.store';
import { RootState } from '@/src/Store';
import { Modals } from '@/src/components/Modal';
import ArrowLeft from '@/src/Icons/ArrowLeft';
import Cross from '@/src/Icons/Cross';
import { CustomButton as Buttons } from '@/src/components/Common/Button';
import IncidenciasService from '@/src/Services/Incidencias.service';
import { setPictureMarked } from '@/src/Store/PictureMarked.store';


interface PieDataItem {
  value: number;
  label: string;
  topLabelComponent: () => ReactNode
  frontColor: string;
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
        '#FF5734', // Vibrant orange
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
        label: name.toString(),
        topLabelComponent: () =>
        (
          <Text style={{ color: 'white', fontSize: 18, marginTop: 16}}>{total as number}</Text>
        ),
        frontColor: colors[index % colors.length]

       
      }));
      setPieData(pieData as PieDataItem[]);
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
      <ScrollView showsVerticalScrollIndicator contentContainerStyle={tw`flex-grow-1 w-full  `}>
        <View style={tw`flex w-full items-center justify-around py-4`}>
          <View
            style={tw`relative w-[346px] h-[160px] bg-white rounded-lg items-start justify-around pt-2 shadow-lg`}
          >
            {/* Avatar positioned absolutely to overlap */}
            <View style={tw`flex w-full  items-center justify-center     z-100`}>
            
              <Avatar
                size={120}
                rounded
                containerStyle={[

                  { zIndex: 20 }  // Ensure the avatar has a high zIndex
                ]}
                source={data.photo ? { uri: `https://${data.photo}` } : require('@/assets/img/ic_launcher_round.png')}
              />
            </View>

            {/* Rest of the content */}
            <View style={tw`flex w-full items-center justify-around mb-4 mt-10`}>
              <Text style={tw`text-[${colorpallet.primary}] font-semibold text-lg`}>Bienvenido</Text>
              <Text style={tw`text-[${colorpallet.primary}] font-semibold `}>{data.fullname}</Text>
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
           style={tw`flex w-[346px] items-center justify-between max-h-[490px] bg-[${colorpallet.primary}] rounded-lg mt-4 pb-4 shadow-md`}
         >
           <View style={tw`flex-grow-1 w-full items-center justify-center pt-4`}>
             <BarChart
               data={pieData}
               xAxisLabelTextStyle={tw`text-white`}               
               yAxisTextStyle={tw`text-white`}
               adjustToWidth
               isAnimated
               hideRules
               barWidth={35}               
               
               
             />
           </View>
         
           <View style={tw`flex w-full flex-row ml-2 items-end justify-end`}>
             <TouchableOpacity
               style={tw`flex items-end justify-between pt-2 pr-4`}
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
                containerStyle={[tw`w-[150px] h-[150px] mx-4 `, { zIndex: 15 }]}
                source={require('@/assets/img/clockgestorum.gif')}
              />
            </View>
          )}
        </View>
      </ScrollView>

      {/* Modal para seleccionar si es facial o QR */}
      <Modals heigt="60" stateappear={stateManagement[0].appear}>
        <View style={tw`flex-1 justify-between`}>
          <View style={tw`flex w-full h-[50px] items-center flex-row justify-between`}>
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
          <View style={tw`flex w-[340px] h-[140px] items-center justify-around`}>

          <Buttons
              color={colorpallet.textprimary}
              type="button"
              text="Evidencia Facial"
              style={tw`w-[350px] `}
              onPress={() => {
                dispatch(setScanneds({ scanned: true,active:true }));
                openCloseModal(0);
                navigates('code', {  read: 'Inicio',start:'FacialRead' });
                // navigates('Working', {  read: 'Inicio',start:'Inicio' });
              }}
            />
         
            
            <Buttons
              color={colorpallet.blue}
              type="button"
              text="CÓDIGO QR"
              style={tw`w-[350px] bottom-4 `}
              onPress={() => {
                dispatch(setScanneds({ active: true }));
                openCloseModal(0);
                dispatch(setPictureMarked({ ref:'P' }));
                navigates('code', { start: 'QR', read: 'Inicio' });
              }}
            />


          </View>
        </View>
      </Modals>
    </SecondaryLayout>
  );
};

export default Portrait;