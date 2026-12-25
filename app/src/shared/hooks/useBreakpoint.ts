import React, { useEffect, useLayoutEffect, useState } from 'react';
import { Dimensions, View, type ScaledSize } from 'react-native';
import { useApp } from '../contexts/AppContext';

type Breakpoint = 'xs' | 's' | 'm' | 'l' | 'xl';

type ReturnTypeUseBreakpointProps = Record<`${Breakpoint}Breakpoint`, boolean>;

/** Defined breakpoints in pixels */
const BREAKPOINTS: Record<Breakpoint, number> = {
  xs: 480,
  s: 768,
  m: 1024,
  l: 1280,
  xl: 1440,
};

const matchBreakpoint = (breakpoint: Breakpoint, width: number) => {
  return width >= BREAKPOINTS[breakpoint];
};

const getBreakpoints = (width: number) => {
  return Object.keys(BREAKPOINTS).reduce<ReturnTypeUseBreakpointProps>(
    (acc, key) => {
      acc[`${key}Breakpoint` as `${Breakpoint}Breakpoint`] = matchBreakpoint(
        key as Breakpoint,
        width,
      );
      return acc;
    },
    {} as ReturnTypeUseBreakpointProps,
  );
};

/**
 * Hook to determine if the current app width matches a specified breakpoint.
 * @see {@link BREAKPOINTS} for the defined breakpoints in pixels.
 * @returns True for breakpoints that are bigger than or equal to the current app width
 */
const useBreakpoint = (): ReturnTypeUseBreakpointProps => {
  const appLayout = useApp().appLayout;
  const [breakpoints, setIsBreakpoint] = useState<ReturnTypeUseBreakpointProps>(
    getBreakpoints(appLayout?.width ?? Dimensions.get('window').width),
  );

  useLayoutEffect(() => {
    setIsBreakpoint(
      getBreakpoints(appLayout?.width ?? Dimensions.get('window').width),
    );
  }, [appLayout?.width]);

  return breakpoints;
};

export default useBreakpoint;
