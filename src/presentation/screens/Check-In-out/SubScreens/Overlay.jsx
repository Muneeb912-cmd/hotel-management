import React from "react";
import { View, StyleSheet, Dimensions } from "react-native";

const { width, height } = Dimensions.get("window");
const SQUARE_SIZE = 200; // Define the size of the square

const Overlay = () => {
  return (
    <View style={styles.overlayContainer}>
      {/* Top Area */}
      <View style={[styles.overlay, { height: (height - SQUARE_SIZE) / 2 }]} />
      {/* Middle Area */}
      <View style={styles.middle}>
        <View style={styles.square} />
      </View>
      {/* Bottom Area */}
      <View style={[styles.overlay, { height: (height - SQUARE_SIZE) / 2 }]} />
    </View>
  );
};

const styles = StyleSheet.create({
  overlayContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
  },
  overlay: {
    backgroundColor: "rgba(0, 0, 0, 0.6)",
  },
  middle: {
    flexDirection: "row",
  },
  square: {
    width: SQUARE_SIZE,
    height: SQUARE_SIZE,
    borderWidth: 2,
    borderColor: "white",
    backgroundColor: "transparent",
    borderRadius:8
  },
});

export default Overlay;
