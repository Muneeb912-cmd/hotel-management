import React from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { TextInput, Button, Text } from "react-native-paper";
import TagChip from "../../../components/TagChip";
import ErrorText from "../../../components/ErrorText";

const HotelInfoForm = ({ formData, formErrors, updateField }) => {
  const addItem = (key, valueKey, valueList) => {
    if (formData[valueKey].trim()) {
      updateField(valueList, [...formData[valueList], formData[valueKey]]);
      updateField(valueKey, ""); // Clear input
    }
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <TextInput
        label="Hotel Name"
        value={formData.hotel_name}
        onChangeText={(value) => updateField("hotel_name", value)}
        error={!!formErrors.hotel_name}
        style={styles.input}
        mode={"outlined"}
      />
      {!!formErrors.hotel_name && <ErrorText error_msg={formErrors.hotel_name} />}
      <TextInput
        label="Floors"
        value={formData.floors.toString()}
        onChangeText={(value) => updateField("floors", value)}
        keyboardType="number-pad"
        error={!!formErrors.floors}
        style={styles.input}
        mode={"outlined"}
      />
      {!!formErrors.floors && <ErrorText error_msg={formErrors.floors} />}
      <TextInput
        label="Starting Rent (PKR)"
        value={formData.starting_rent}
        onChangeText={(value) => updateField("starting_rent", value)}
        keyboardType="number-pad"
        error={!!formErrors.starting_rent}
        style={styles.input}
        mode={"outlined"}
      />
      {!!formErrors.starting_rent && (
        <ErrorText error_msg={formErrors.starting_rent} />
      )}
      <TextInput
        label="Hotel Land Area (sq ft)"
        value={formData.land_area}
        onChangeText={(value) => updateField("land_area", value)}
        keyboardType="number-pad"
        error={!!formErrors.land_area}
        style={styles.input}
        mode={"outlined"}
      />
      {!!formErrors.land_area && <ErrorText error_msg={formErrors.land_area} />}
      <Text style={styles.sectionTitle}>Tags</Text>
      <View style={styles.row}>
        <TextInput
          label="Add Tag"
          value={formData.tag}
          onChangeText={(value) => updateField("tag", value)}
          style={[styles.input, { flex: 1 }]}
          error={formData.tags.length <= 0}
          mode={"outlined"}
        />
        <Button
          mode="contained"
          onPress={() => addItem("tag", "tag", "tags")}
          style={styles.button}
        >
          Add
        </Button>
      </View>
      {formData.facilities.length <= 0 && (
        <ErrorText error_msg={"There should be atleast one tag"} />
      )}
      <View style={styles.chipContainer}>
        {formData.tags.map((item, index) => (
          <TagChip
            key={index}
            label={item}
            onDelete={() =>
              updateField(
                "tags",
                formData.tags.filter((t) => t !== item)
              )
            }
          />
        ))}
      </View>
      <Text style={styles.sectionTitle}>Facilities</Text>
      <View style={styles.row}>
        <TextInput
          label="Add Facility"
          value={formData.facility}
          onChangeText={(value) => updateField("facility", value)}
          style={[styles.input, { flex: 1 }]}
          error={formData.facilities.length <= 0}
          mode={"outlined"}
        />
        <Button
          mode="contained"
          onPress={() => addItem("facility", "facility", "facilities")}
          style={styles.button}
        >
          Add
        </Button>
      </View>
      {formData.facilities.length <= 0 && (
        <ErrorText error_msg={"There should be atleast one facility"} />
      )}
      <View style={styles.chipContainer}>
        {formData.facilities.map((item, index) => (
          <TagChip
            key={index}
            label={item}
            onDelete={() =>
              updateField(
                "facilities",
                formData.facilities.filter((f) => f !== item)
              )
            }
          />
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  flexContainer: {
    flex: 1,
  },
  container: {
    padding: 16,
  },
  input: {
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 16,
    marginBottom: 8,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  button: {
    marginLeft: 8,
  },
  chipContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginVertical: 8,
  },
});

export default HotelInfoForm;
