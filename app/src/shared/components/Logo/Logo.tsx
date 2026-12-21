import React, { useEffect, useState } from 'react';
import styled from 'styled-components/native';
import { Pressable } from 'react-native';
import useCenterTransform from '../../hooks/useCenterTransform';

import topOutline from '../../assets/img/logo/top_outline.png';
import middleOutline from '../../assets/img/logo/middle_outline.png';
import bottomOutline from '../../assets/img/logo/bottom_outline.png';
import bottomFill from '../../assets/img/logo/bottom_fill.png';
import { Animated } from 'react-native';
import { useAnimatedValue } from 'react-native-windows';
import indefiniteAction from './animations/indefiniteAction';
import awaitAction from './animations/awaitAction';
// import StaticServer from '@dr.pogodin/react-native-static-server';
// import fs from '@dr.pogodin/react-native-fs';

type LogoProps = {
  /** The current state of the logo animation. @default 'idle' */
  state?: 'idle' | 'awaiting' | 'indefinite' | 'static';
  /** Callback function invoked when the logo is pressed. */
  onPress?: () => void;
};

const Style_LogoContainer = styled(Pressable)`
  flex: 1;
  width: 100%;
  align-items: center;
  justify-content: center;
`;

const Style_ScaleLayer = styled(Animated.View)`
  width: 100%;
  height: 100%;
  position: relative;
  align-items: center;
  justify-content: center;
`;

const Style_Layer = styled(Animated.Image)`
  width: 100%;
  height: 100%;
  position: absolute;
  object-fit: contain;
`;

const Logo = ({ state = 'idle', onPress }: LogoProps) => {
  const [layerSize, setLayerSize] = useState({ width: 0, height: 0 });
  const centerTransform = useCenterTransform({
    width: layerSize.width,
    height: layerSize.height,
  });

  const scaleTopOutline = useAnimatedValue(0);
  const scaleMiddleOutline = useAnimatedValue(0);
  const scaleBase = useAnimatedValue(0);
  const opacityTopOutline = useAnimatedValue(0);
  const opacityMiddleOutline = useAnimatedValue(0);
  const opacityBottomOutline = useAnimatedValue(0);
  const opacityBottomFill = useAnimatedValue(0);

  const awaitActionAnimation = awaitAction({
    scaleBase,
    opacityBottomOutline,
    opacityBottomFill,
  });
  const indefiniteAnimation = indefiniteAction({
    scaleTopOutline,
    opacityTopOutline,
    scaleMiddleOutline,
    opacityMiddleOutline,
    scaleBase,
    opacityBottomOutline,
    opacityBottomFill,
  });

  useEffect(() => {
    switch (state) {
      case 'awaiting':
        awaitActionAnimation.start();
        break;
      case 'indefinite':
        indefiniteAnimation.start();
        break;
      case 'static':
        scaleBase.setValue(1);
        scaleTopOutline.setValue(1);
        scaleMiddleOutline.setValue(1);
        opacityTopOutline.setValue(1);
        opacityMiddleOutline.setValue(1);
        opacityBottomOutline.setValue(0.8);
        opacityBottomFill.setValue(1);
        break;
      default:
        Animated.parallel([
          Animated.timing(scaleBase, {
            toValue: 0,
            duration: 1000,
            useNativeDriver: false,
          }),
          Animated.timing(opacityBottomOutline, {
            toValue: 0,
            duration: 1000,
            useNativeDriver: false,
          }),
          Animated.timing(opacityBottomFill, {
            toValue: 0,
            duration: 1000,
            useNativeDriver: false,
          }),
        ]).start();
    }
  }, [
    awaitActionAnimation,
    indefiniteAnimation,
    opacityBottomFill,
    opacityBottomOutline,
    opacityMiddleOutline,
    opacityTopOutline,
    scaleBase,
    scaleMiddleOutline,
    scaleTopOutline,
    state,
  ]);

  return (
    <Style_LogoContainer onPress={onPress}>
      <Style_ScaleLayer
        onLayout={({
          nativeEvent: {
            layout: { width, height },
          },
        }) => {
          setLayerSize(previous =>
            previous.width === width && previous.height === height
              ? previous
              : { width, height },
          );
        }}
        style={{
          // Windows applies the transform matrix without the default center pivot.
          transform: centerTransform([
            { rotate: '-30deg' },
            {
              scale: scaleBase.interpolate({
                inputRange: [0, 1],
                outputRange: [0.9, 1],
              }),
            },
          ]),
        }}
      >
        <Style_Layer
          source={topOutline}
          style={[
            {
              opacity: opacityTopOutline.interpolate({
                inputRange: [0, 1],
                outputRange: [0, 0.3],
              }),
              transform: centerTransform([
                {
                  scale: scaleTopOutline.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.88, 1],
                  }),
                },
              ]),
            },
          ]}
        />
        <Style_Layer
          source={middleOutline}
          style={[
            {
              opacity: opacityMiddleOutline.interpolate({
                inputRange: [0, 1],
                outputRange: [0, 0.6],
              }),
              transform: centerTransform([
                {
                  scale: scaleMiddleOutline.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.94, 1],
                  }),
                },
              ]),
            },
          ]}
        />
        <Style_Layer
          source={bottomOutline}
          style={[
            {
              opacity: opacityBottomOutline.interpolate({
                inputRange: [0, 1],
                outputRange: [0.6, 0.025],
              }),
            },
          ]}
        />
        <Style_Layer
          source={bottomFill}
          style={[{ opacity: opacityBottomFill }]}
        />
      </Style_ScaleLayer>
    </Style_LogoContainer>
  );
};

export default Logo;
