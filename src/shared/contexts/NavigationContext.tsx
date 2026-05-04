import {
  createContext,
  PropsWithChildren,
  ReactNode,
  useCallback,
  useContext,
  useState,
} from 'react';
import { Pressable, Text } from 'react-native';

type NavigationContextType = {
  history: string[];
  navigate: (routeName: string) => void;
  currentRouteName: string;
  Route: () => ReactNode | undefined;
};

type NavigationProviderProps<TRoutes extends Record<string, ReactNode>> =
  PropsWithChildren<{
    defaultRoute: keyof TRoutes;
    routes?: TRoutes;
  }>;

export const NavigationContext = createContext<NavigationContextType | null>(
  null,
);

const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
};

/**
 * Hook to determine if a specific route is currently focused.
 * @param routeName Route to check
 * @returns Whether the route is currently focused
 */
const useFocus = (routeName: string) => {
  const { history } = useNavigation();

  return history.at(-1) === routeName;
};

const Link = ({ to, children }: PropsWithChildren<{ to: string }>) => {
  const { navigate } = useNavigation();

  const handlePress = useCallback(() => {
    navigate(to);
  }, [navigate, to]);

  return (
    <Pressable onPress={handlePress}>
      <Text>{children}</Text>
    </Pressable>
  );
};

const NavigationProvider = <TRoutes extends Record<string, ReactNode>>({
  children,
  defaultRoute,
  routes,
}: NavigationProviderProps<TRoutes>) => {
  const [route, setRoute] = useState<keyof TRoutes>(defaultRoute);
  const [history, setHistory] = useState<(keyof TRoutes)[]>([route]);

  const navigate = useCallback(
    (routeName: keyof TRoutes | 'back') => {
      if (routeName === 'back' && history.length > 1) {
        setHistory(prev => prev.slice(0, -1));
        setRoute(history.at(-2)!);
        return;
      }

      setHistory(prev => [...prev, routeName]);
      setRoute(routeName);
    },
    [history],
  );

  console.log('NavigationContext: ', { route, history });

  return (
    <NavigationContext.Provider
      value={{
        navigate,
        history: history as string[],
        currentRouteName: String(route),
        Route: () => routes?.[route],
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
};

export { NavigationProvider, useNavigation, useFocus, Link };
