import React from "react";
import { View, StyleSheet, ImageBackground, TouchableOpacity } from "react-native";
import { MainStackParamList } from "../types/navigation";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Text } from "react-native-rapi-ui";

export default function ({
  navigation,
}: NativeStackScreenProps<MainStackParamList, "SecondScreen">) {
  return (
    <ImageBackground
      source={require("../../media/telefonos.png")}
      style={styles.container}
      resizeMode="cover"
    >
      <View style={styles.content}>
        <View style={styles.headerBadge}>
          <Text style={styles.headerText}>¡llamando!</Text>
        </View>

        {/* <View style={styles.qrContainer}>
          <View style={styles.qrBox}>
            <Text style={styles.qrText}>QR</Text>
          </View>
        </View> */}

        <TouchableOpacity 
          style={styles.button}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.buttonText}>Colgar</Text>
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
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
  },
  headerText: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#000",
  },
  button: {
    backgroundColor: "#FF4444",
    width: 200,
    height: 200,
    borderRadius: 100,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#FF4444",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
  buttonText: {
    fontSize: 40,
    fontWeight: "600",
    color: "#FFF",
  },
});
