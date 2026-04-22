import React from "react";
import { View, StyleSheet } from "react-native";
import { Card, Text, Divider } from "react-native-paper";

const RoomInfoCard = ({ selectedChips }) => {
  return (
    <Card style={styles.card}>
      <Card.Content>
        <Text variant="titleLarge" style={styles.title}>
          Room Information
        </Text>
        <Divider style={{ height: 2 }} />
        <View style={styles.selectedDataContainer}>
          {Object.keys(selectedChips).map((category, index) => (
            <View
              key={category}
              style={[
                styles.selectedDataColumn,
                index % 2 === 0 ? styles.leftColumn : styles.rightColumn,
              ]}
            >
              <Text style={styles.selectedCategory}>{category}:</Text>
              <Text style={styles.selectedChipsText}>
                {selectedChips[category].join(", ") || "None"}
              </Text>
            </View>
          ))}
        </View>
      </Card.Content>
    </Card>
  );
};

export default RoomInfoCard;
const styles = StyleSheet.create({
  card: {
    borderRadius: 10,
    overflow: "hidden",
  },
  title: {
    fontWeight: "bold",
    marginBottom: 5,
  },
  selectedData: {
    marginVertical: 3,
  },
  selectedCategory: {
    fontWeight: "bold",
    fontSize: 18,
  },
  selectedDataContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 10,
  },
  selectedDataColumn: {
    width: "48%", // Adjust width to ensure proper spacing
    marginBottom: 10,
  },
  leftColumn: {
    alignSelf: "flex-start",
  },
  rightColumn: {
    alignSelf: "flex-end",
  },
  selectedCategory: {
    fontWeight: "bold",
    marginBottom: 5,
  },
  selectedChipsText: {
    color: "gray",
  },
});
