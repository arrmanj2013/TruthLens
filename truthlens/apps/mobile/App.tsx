import React from "react";
import { SafeAreaView, StatusBar } from "react-native";
import { HomeScreen } from "./src/screens/HomeScreen";

export default function App(): React.JSX.Element {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#07090D" }}>
      <StatusBar barStyle="light-content" />
      <HomeScreen />
    </SafeAreaView>
  );
}
