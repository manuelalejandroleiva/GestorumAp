import React from "react";
import {
  TouchableOpacity,
  View,
  ViewProps,
  TouchableOpacityProps,
  Text,

} from "react-native";

import { useDeviceContext } from "twrnc";

import tw from "@/lib/tailwind";
import { colorpallet } from "@/src/color/color";
import ArrowFront from "@/src/Icons/ArrowFront";
import ArrowFronts from "@/src/Icons/ArrowFront";


export const CustomButton = (
  props: ViewProps &
    TouchableOpacityProps & {
      type?: "outlined" | "button" | "approve" | "reject" | "modal" | 'square';
      disabled?: boolean;
      loading?: boolean;
      color?: string;
      text_color?: string;
      text: string;
      icon?: boolean;
    }
) => {
  useDeviceContext(tw);

  const { color = colorpallet.textprimary, text_color = "#FFFFFF" } = props;

  let btnStyle;

  let textStyle;

  switch (props.type) {
    case "button":

      btnStyle = tw`border border-[${color}] border-1 bg-[${color}] h-[43px] rounded-full`;
      textStyle = tw` text-base font-semibold text-white`;

      break;

    case "square":
      btnStyle = tw`border border-[${color}] bg-[${color}] h-[49px] w-[150px] rounded-none `;
      textStyle = tw`text-base font-semibold text-white`;
      break;
      
    case "modal":
      btnStyle = tw`border border-[${color}] bg-[${color}] h-[49px] rounded-none`;
      textStyle = tw`text-base font-semibold text-white`;
      break;

    case "reject":

      btnStyle = tw`border border-[${color}] border-2 bg-[#FFFFFF] h-[43px] rounded-full`;
      textStyle = tw`text-[#000000] text-base`;

      break;
    case "approve":

      btnStyle = tw`border border-[${color}] border-1 bg-[${color}] h-[43px] rounded-full`;
      textStyle = tw` text-base`;

      break;



    default:

      btnStyle = tw`bg-btn`;

      textStyle = tw`text-[#FFFFFF] text-base`;
      break;
  }

  return (
    <View style={[tw`px-2 w-full`, props.style]}>
      <TouchableOpacity
        {...{ ...props, style: null }}
        style={[
         ! props.disabled ?btnStyle:tw` bg-[#A9A9A9] h-[43px] rounded-full`,

          tw`rounded-full  flex flex-row justify-center items-center`,
        ]}
      >

        <View style={tw`flex w-full flex-row items-center justify-center    `}>
          <Text style={textStyle}>{props.text}</Text>
          <View style={tw`flex items-end justify-end left-12 `}>
            {props.icon && <ArrowFronts />}
          </View>


        </View>
      </TouchableOpacity>
    </View>
  );
};
