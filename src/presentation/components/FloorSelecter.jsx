import React from "react";
import { View, StyleSheet } from "react-native";
import { Text, Menu, Button } from "react-native-paper";

const FloorSelector = ({
  selectedFloor,
  totalFloors,
  menuVisible,
  setMenuVisible,
  setSelectedFloor,
}) => (
  <View style={styles.row}>
    <Text variant="titleMedium" style={styles.title}>
      Selected Floor:
    </Text>
    {totalFloors > 1 ? (
      <Menu
        visible={menuVisible}
        onDismiss={() => setMenuVisible(false)}
        anchor={
          <Button mode="outlined" onPress={() => setMenuVisible(true)}>
            Floor {selectedFloor}
          </Button>
        }
      >
        {[...Array(totalFloors)].map((_, floor) => (
          <Menu.Item
            key={floor}
            onPress={() => {
              setSelectedFloor(floor + 1);
              setMenuVisible(false);
            }}
            title={`Floor ${floor + 1}`}
          />
        ))}
      </Menu>
    ) : (
      <Text>Floor {selectedFloor}</Text>
    )}
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  title: {
    fontWeight: "bold",
  },
});

export default FloorSelector;
