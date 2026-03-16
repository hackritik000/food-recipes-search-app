import NetInfo from "@react-native-community/netinfo";
import { useEffect, useState } from "react";
import NoInternetScreen from "./NoInternetScreen";

export default function NetworkProvider({ children }: any) {
  const [isConnected, setIsConnected] = useState(true);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setIsConnected(state.isConnected ?? false);
    });

    return unsubscribe;
  }, []);

  if (!isConnected) {
    return <NoInternetScreen />;
  }

  return children;
}