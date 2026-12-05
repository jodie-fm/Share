import { Platform, TransformsStyle } from 'react-native';

type UseCenterTransformProps = {
  width: number;
  height: number;
};

/**
 * Workaround for Windows transform pivot issue by centering the transform pivot. 
 * 
 * On other platforms, the transform is applied normally without any adjustments.
 */
const useCenterTransform = ({ width, height }: UseCenterTransformProps) => {
  return (
    transform: TransformsStyle['transform'],
  ): TransformsStyle['transform'] =>
    Platform.OS === 'windows'
      ? [
          { translateX: width / 2 },
          { translateY: height / 2 },
          ...(Array.isArray(transform) ? transform : [transform]),
          { translateX: -width / 2 },
          { translateY: -height / 2 },
        ]
      : transform;
};

export default useCenterTransform;
