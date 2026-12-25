import { Animated, Easing } from 'react-native';

type IndefiniteActionProps = Record<
  | 'scaleTopOutline'
  | 'opacityTopOutline'
  | 'scaleMiddleOutline'
  | 'opacityMiddleOutline'
  | 'scaleBase'
  | 'opacityBottomOutline'
  | 'opacityBottomFill',
  Animated.Value
>;

const indefiniteAction = ({
  scaleTopOutline,
  opacityTopOutline,

  scaleMiddleOutline,
  opacityMiddleOutline,

  scaleBase,
  opacityBottomOutline,

  opacityBottomFill,
}: IndefiniteActionProps) => {
  // const defaultBezier = Easing.bezier(0, 0.8, 0.2, 1);
  const easeInOut = Easing.inOut(Easing.ease);

  // const animateBezier = (
  //   animatedValues: Animated.Value[],
  //   toValue: number,
  //   duration: number = 750,
  // ) =>
  //   animatedValues.map(animatedValue =>
  //     Animated.timing(animatedValue, {
  //       toValue,
  //       duration,
  //       useNativeDriver: false,
  //       easing: defaultBezier,
  //     }),
  //   );
  const animateEaseInOut = (
    animatedValues: Animated.Value[],
    toValue: number,
    duration: number = 750,
  ) =>
    animatedValues.map(animatedValue =>
      Animated.timing(animatedValue, {
        toValue,
        duration,
        useNativeDriver: false,
        easing: easeInOut,
      }),
    );

  // return Animated.sequence([
  // Animated.parallel(
  //   animateBezier(
  //     [
  //       scaleTopOutline,
  //       scaleMiddleOutline,
  //       scaleBase,
  //       opacityTopOutline,
  //       opacityMiddleOutline,
  //       opacityBottomOutline,
  //       opacityBottomFill,
  //     ],
  //     1,
  //   ),
  // ),
  return Animated.loop(
    Animated.sequence([
      Animated.stagger(0.1, [
        ...animateEaseInOut(
          [
            opacityTopOutline,
            opacityMiddleOutline,
            scaleTopOutline,
            scaleMiddleOutline,
          ],
          0,
        ),
        ...animateEaseInOut([opacityBottomOutline, scaleBase], 0.8),
      ]),
      Animated.stagger(400, [
        Animated.parallel(
          animateEaseInOut([opacityMiddleOutline, scaleMiddleOutline], 1),
        ),
        Animated.parallel(
          animateEaseInOut([opacityTopOutline, scaleTopOutline], 1),
        ),
        Animated.parallel(
          animateEaseInOut([opacityBottomOutline, scaleBase], 1),
        ),
      ]),
    ]),
  );
  // ]);
};

export default indefiniteAction;
