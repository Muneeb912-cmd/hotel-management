import { CameraView, useCameraPermissions } from "expo-camera";
import { useState, useEffect } from "react";
import {
  Button,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useColorScheme,
  Alert
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Appbar } from "react-native-paper";
import Overlay from "./Overlay";

export default function QrScan() {
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState("back");
  const navigation = useNavigation();
  const theme = useColorScheme();
  const isDarkTheme = theme === "dark";
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    requestPermission();
  }, []);

  if (!permission) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>
          We need your permission to show the camera
        </Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    );
  }

  function toggleCameraFacing() {
    setFacing((current) => (current === "back" ? "front" : "back"));
  }

  function handleBarCodeScanned({ data }) {
    setScanned(true);
    Alert.alert("QR Code Scanned", `Content: ${data}`, [
      { text: "OK", onPress: () => setScanned(false) },
    ]);
  }

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.BackAction
          onPress={() => {
            navigation.pop();
          }}
          color={isDarkTheme ? "white" : "black"}
        />
        <Appbar.Content title="Scan QR Code" />
      </Appbar.Header>
      <CameraView
        style={styles.camera}
        facing={facing}
        onBarcodeScanned={({ data }) => {
          if (scanned) return;

          setScanned(true);
          Alert.alert("QR Code Scanned", `Content: ${data}`, [
            {
              text: "OK",
              onPress: () => {
                setTimeout(() => {
                  navigation.pop();
                }, 500); // 500ms delay before popping the screen
              },
            },
          ]);
        }}
      >
        <Overlay />
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  message: {
    textAlign: "center",
    paddingBottom: 10,
  },
  camera: {
    flex: 1,
  },
  buttonContainer: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "transparent",
    margin: 64,
  },
  button: {
    flex: 1,
    alignSelf: "flex-end",
    alignItems: "center",
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
  },
});
