import React, { useState } from 'react';
import styled from 'styled-components/native';
import { Pressable } from 'react-native';
import useCenterTransform from '../../hooks/useCenterTransform';

import topOutline from '../../assets/img/logo/top_outline.png';
import middleOutline from '../../assets/img/logo/middle_outline.png';
import bottomOutline from '../../assets/img/logo/bottom_outline.png';
import bottomFill from '../../assets/img/logo/bottom_fill.png';
import { Animated, Easing } from 'react-native';
import { useAnimatedValue } from 'react-native-windows';
// import StaticServer from '@dr.pogodin/react-native-static-server';
// import fs from '@dr.pogodin/react-native-fs';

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

const Logo = () => {
  const [layerSize, setLayerSize] = useState({ width: 0, height: 0 });
  const centerTransform = useCenterTransform({
    width: layerSize.width,
    height: layerSize.height,
  });
  const animatedBottom = useAnimatedValue(0);
  const animatedMiddleOutline = useAnimatedValue(0);
  const animatedTopOutline = useAnimatedValue(0);

  const scaleTopOutline = animatedTopOutline.interpolate({
    inputRange: [0, 1],
    outputRange: [0.88, 1],
  });
  const opacityTopOutline = animatedTopOutline.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 0.3],
  });

  const scaleMiddleOutline = animatedMiddleOutline.interpolate({
    inputRange: [0, 1],
    outputRange: [0.94, 1],
  });
  const opacityMiddleOutline = animatedMiddleOutline.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 0.6],
  });

  const scale = animatedBottom.interpolate({
    inputRange: [0, 1],
    outputRange: [0.9, 1],
  });
  const rotation = animatedBottom.interpolate({
    inputRange: [0, 1],
    outputRange: ['-30deg', '-30deg'],
  });
  const opacityOutline = animatedBottom.interpolate({
    inputRange: [0, 1],
    outputRange: [0.6, 0.025],
  });

  const animation = Animated.sequence([
    Animated.parallel([
      Animated.timing(animatedBottom, {
        toValue: 1,
        duration: 500,
        useNativeDriver: false,
        easing: Easing.bezier(0, 0.8, 0.2, 1),
      }),
      Animated.timing(animatedMiddleOutline, {
        toValue: 1,
        duration: 300,
        useNativeDriver: false,
        easing: Easing.bezier(0, 0.8, 0.2, 1),
      }),
      Animated.timing(animatedTopOutline, {
        toValue: 1,
        duration: 300,
        useNativeDriver: false,
        easing: Easing.bezier(0, 0.8, 0.2, 1),
      }),
    ]),
    Animated.loop(
      Animated.sequence([
        Animated.stagger(1, [
          Animated.timing(animatedMiddleOutline, {
            toValue: 0,
            duration: 500,
            useNativeDriver: false,
            easing: Easing.inOut(Easing.ease),
          }),
          Animated.timing(animatedTopOutline, {
            toValue: 0,
            duration: 500,
            useNativeDriver: false,
            easing: Easing.inOut(Easing.ease),
          }),
          Animated.timing(animatedBottom, {
            toValue: 0.8,
            duration: 500,
            useNativeDriver: false,
            easing: Easing.inOut(Easing.ease),
          }),
        ]),
        Animated.stagger(300, [
          Animated.timing(animatedMiddleOutline, {
            toValue: 1,
            duration: 500,
            useNativeDriver: false,
            easing: Easing.inOut(Easing.ease),
          }),
          Animated.timing(animatedTopOutline, {
            toValue: 1,
            duration: 500,
            useNativeDriver: false,
            easing: Easing.inOut(Easing.ease),
          }),
          Animated.timing(animatedBottom, {
            toValue: 1,
            duration: 500,
            useNativeDriver: false,
            easing: Easing.inOut(Easing.ease),
          }),
        ])
      ])
    ),
  ]);

  const startAnimation = () => {
    animatedBottom.setValue(0);
    animatedMiddleOutline.setValue(0);
    animatedTopOutline.setValue(0);
    animation.start();

    // const path = fs.CachesDirectoryPath + '/shared_files';

    // fs.mkdir(path);

    // console.log(path)

    // const server = new StaticServer({ port: 8080, fileDir: path });
    // server.start().then(url => {
    //   console.log(`Server started at ${url}`);
    // });
  };

  return (
    <Style_LogoContainer onPress={startAnimation}>
      <Style_ScaleLayer
        onLayout={({ nativeEvent: { layout } }) => {
          setLayerSize(previous =>
            previous.width === layout.width && previous.height === layout.height
              ? previous
              : { width: layout.width, height: layout.height },
          );
        }}
        style={{
          // Windows applies the transform matrix without the default center pivot.
          transform: centerTransform([{ rotate: rotation }, { scale: scale }]),
        }}
      >
        <Style_Layer
          source={topOutline}
          style={[
            {
              opacity: opacityTopOutline,
              transform: centerTransform([{ scale: scaleTopOutline }]),
            },
          ]}
        />
        <Style_Layer
          source={middleOutline}
          style={[
            {
              opacity: opacityMiddleOutline,
              transform: centerTransform([{ scale: scaleMiddleOutline }]),
            },
          ]}
        />
        <Style_Layer
          source={bottomOutline}
          style={[{ opacity: opacityOutline }]}
        />
        <Style_Layer
          source={bottomFill}
          style={[{ opacity: animatedBottom }]}
        />
      </Style_ScaleLayer>
    </Style_LogoContainer>
  );
};

export default Logo;
