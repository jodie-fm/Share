import { Animated, Easing } from 'react-native';

type IndefiniteActionProps = Record<
  'scaleBase' | 'opacityBottomOutline' | 'opacityBottomFill',
  Animated.Value
>;

const awaitAction = ({
  scaleBase,
  opacityBottomOutline,

  opacityBottomFill,
}: IndefiniteActionProps) => {
  const defaultBezier = Easing.inOut(Easing.ease); // Easing.bezier(0, 0.8, 0.2, 1);

  const animateBezier = (
    animatedValues: Animated.Value[],
    toValue: number,
    duration: number = 500,
  ) =>
    animatedValues.map(animatedValue =>
      Animated.timing(animatedValue, {
        toValue,
        duration,
        useNativeDriver: false,
        isInteraction: true,
        easing: defaultBezier,
      }),
    );

  return Animated.parallel(
    animateBezier([opacityBottomFill, opacityBottomOutline, scaleBase], 0.5),
    { stopTogether: false }
  );
};

export default awaitAction;
