import React, { ReactNode } from 'react';
import { StyleSheet, Text, View, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { tw } from '@/lib';
import { colorpallet } from '../color/color';
import Cross from '../Icons/Cross';
import { navigates } from '@/RootNavigation';
import { useAppDispatch } from '../Store/hooks';
import { setScanneds } from '../Store/access.store';

interface Props {
  children: ReactNode,
  text?: string,
  route: string,
  start?: string,
  option?:boolean
}

const PrincipalLayout = ({ children, text, route, start,option}: Props) => {
  const dispatch = useAppDispatch();

  return (
    <View style={tw`flex-grow-1 w-full items-center justify-around`}>
      <SafeAreaView style={[tw`flex flex-row w-full h-[100px] items-center justify-between pt-6 bg-[${colorpallet.primary}]`, { zIndex: 10 }]}>
        <View style={tw`flex flex-row w-full items-center justify-between`}>
          <View style={tw`flex flex-row items-center justify-start`}>
            <TouchableOpacity
              style={tw`flex px-4 pt-4`}
              onPress={() => {
                dispatch(setScanneds({ active: true }));
                navigates(route || 'code', {
                  start: start && start,
                  read: route,
                });
              }}
            >
              <Cross color="white" />
            </TouchableOpacity>
          </View>
          <View style={tw`flex w-full items-center ml-[-60px] pt-6 justify-center`}>
            <Text style={{ color: colorpallet.textprimary }}>{text}</Text>
          </View>
          <View style={tw`flex flex-row w-full items-center justify-end`}></View>
        </View>
      </SafeAreaView>
      <ScrollView scrollToOverflowEnabled
        contentContainerStyle={tw`flex-grow-1 relative w-full h-[750px]  items-center justify-between`} nestedScrollEnabled
      >
        {children}
      </ScrollView>
    </View>
  );
}

export default PrincipalLayout;

const styles = StyleSheet.create({});
