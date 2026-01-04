import React from "react";
import { View, StyleSheet, ImageBackground, TouchableOpacity } from "react-native";
import { MainStackParamList } from "../types/navigation";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Text } from "react-native-rapi-ui";

export default function ({
  navigation,
}: NativeStackScreenProps<MainStackParamList, "MainTabs">) {
  return (
    <ImageBackground
      source={require("../../media/campanas.png")}
      style={styles.container}
      resizeMode="cover"
    >
      <View style={styles.content}>
        <View style={styles.headerBadge}>
          <Text style={styles.headerText}>¡Escanear timbre!</Text>
        </View>

        <View style={styles.qrContainer}>
          <View style={styles.qrBox}>
            <Text style={styles.qrText}>QR</Text>
          </View>
        </View>

        <Text style={styles.verifyText}>
          verifique dirección:{"\n"}
          dirección: {"#"}
        </Text>

        <TouchableOpacity 
          style={styles.button}
          onPress={() => navigation.navigate("SecondScreen")}
        >
          <Text style={styles.buttonText}>Tocar</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 40,
    paddingBottom: 80,
  },
  headerBadge: {
    backgroundColor: "#C8FF6B",
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  headerText: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#000000ff",
  },
  qrContainer: {
    backgroundColor: "#FFF",
    borderRadius: 50,
    padding: 40,
  },
  qrBox: {
    width: 200,
    height: 200,
    backgroundColor: "#FFF",
    borderWidth: 8,
    borderColor: "#000",
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  qrText: {
    fontSize: 80,
    fontWeight: "bold",
    color: "#000",
  },
  verifyText: {
    fontSize: 30,
    color: "#FFF",
    textAlign: "center",
    fontWeight: "600",
  },
  button: {
    backgroundColor: "#7FFF6B",
    width: 200,
    height: 200,
    borderRadius: 100,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#7FFF6B",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
  buttonText: {
    fontSize: 40,
    fontWeight: "600",
    color: "#000000ff",
  },
});
