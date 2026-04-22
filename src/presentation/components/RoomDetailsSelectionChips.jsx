import React from "react";
import { View, StyleSheet } from "react-native";
import { Text, Button, Chip, IconButton } from "react-native-paper";

const RoomDetailsSelectionChips = ({
  category,
  categories,
  selectedChips,
  setCurrentCategory,
  setModalVisible,
  toggleChip,
}) => {
  return (
    <View key={category} style={styles.categorySection}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Text
          variant="titleMedium"
          style={styles.sectionHeader}
          numberOfLines={1}
        >
          {category}
        </Text>
        <Button
          mode="text"
          onPress={() => {
            setCurrentCategory(category);
            setModalVisible(true);
          }}
          style={styles.addChipButton}
        >
          Add Custom {category}
        </Button>
      </View>
      <View style={styles.chipRow}>
        {categories[category].map((chip) => (
          <Chip
            key={chip}
            selected={selectedChips[category]?.includes(chip)}
            style={[
              styles.chip,
              selectedChips[category]?.includes(chip) && styles.selectedChip,
            ]}
            onPress={() => toggleChip(category, chip)}
          >
            {chip}
            {selectedChips[category]?.includes(chip) && (
              <IconButton
                icon="close"
                size={12}
                style={styles.chipCloseIcon}
                onPress={() => toggleChip(category, chip)}
              />
            )}
          </Chip>
        ))}
      </View>
    </View>
  );
};

export default RoomDetailsSelectionChips;
const styles = StyleSheet.create({
  chipContainer: {
    padding: 10,
  },
  categorySection: {
    marginBottom: 20,
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 10,
  },
  chip: {
    margin: 5,
  },
  selectedChip: {},
  chipCloseIcon: {
    marginLeft: 5,
    padding: 0,
  },
  addChipButton: {
    alignSelf: "flex-start",
  },
});
