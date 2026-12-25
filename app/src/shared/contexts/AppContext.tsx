import { createContext, type PropsWithChildren, useContext } from 'react';
import { LayoutChangeEvent, View } from 'react-native';

export type AppContextType = {
  /** Reference to the app container element in the app layout */
  appLayout: LayoutChangeEvent['nativeEvent']['layout'] | undefined;
};

export type AppProviderProps = PropsWithChildren<AppContextType>;

const AppContext = createContext<AppContextType | null>(null);

const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

const AppProvider = ({ children, appLayout }: AppProviderProps) => {
  return (
    <AppContext.Provider
      value={{
        appLayout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export { AppProvider, useApp };
