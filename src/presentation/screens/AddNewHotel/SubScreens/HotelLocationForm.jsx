import React, {
  useCallback,
  useMemo,
  useState,
  useRef,
  useEffect,
} from "react";
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Modal,
  ScrollView,
} from "react-native";
import { Text, Chip, Button, TextInput } from "react-native-paper";
import MapView, { Marker } from "react-native-maps";
import { useNavigation, CommonActions } from "@react-navigation/native";
import TagChip from "../../../components/TagChip";
import { useFocusEffect } from "@react-navigation/native";
import ErrorText from "../../../components/ErrorText";

const HotelLocationForm = ({ formData, updateField, formErrors }) => {
  const mapRef = useRef(null);
  const addItem = (key, valueKey, valueList) => {
    if (formData[valueKey].trim()) {
      updateField(valueList, [...formData[valueList], formData[valueKey]]);
      updateField(valueKey, ""); // Clear input
    }
  };
  const [selectedLocation, setSelectedLocation] = useState(null);
  const navigation = useNavigation();
  const [mapRegion, setMapRegion] = useState(null);

  const updateMap = useCallback(() => {
    if (formData.map_location !== null) {
      const { latitude, longitude } = formData.map_location;
      const initialRegion = {
        latitude: latitude,
        longitude: longitude,
        latitudeDelta: 0.015,
        longitudeDelta: 0.015,
      };
      mapRef.current.animateToRegion(initialRegion, 1000);
      setMapRegion(initialRegion);
    }
  }, [formData.map_location]);

  useFocusEffect(
    useCallback(() => {
      updateMap();
    }, [updateMap])
  );

  return (
    <ScrollView style={styles.container}>
      {/* Address Fields */}
      <TextInput
        label="Street Address"
        value={formData.street_address}
        onChangeText={(value) => updateField("street_address", value)}
        error={!!formErrors.street_address}
        style={styles.input}
        mode={"outlined"}
      />
      {!!formErrors.street_address && (
        <ErrorText error_msg={formErrors.street_address} />
      )}
      <TextInput
        label="City"
        value={formData.city}
        onChangeText={(value) => updateField("city", value)}
        error={!!formErrors.city}
        style={styles.input}
        mode={"outlined"}
      />
      {!!formErrors.city && <ErrorText error_msg={formErrors.city} />}

      <View style={styles.row}>
        <TextInput
          label="Add Nearby Places (Optional)"
          value={formData.nearby_place}
          onChangeText={(value) => updateField("nearby_place", value)}
          style={[styles.input, { flex: 1 }]}
          mode={"outlined"}
        />
        <Button
          mode="contained"
          onPress={() =>
            addItem("nearby_place", "nearby_place", "nearby_places")
          }
          style={styles.button}
        >
          Add
        </Button>
      </View>
      <View style={styles.chipContainer}>
        {formData.nearby_places.map((item, index) => (
          <TagChip
            key={index}
            label={item}
            onDelete={() =>
              updateField(
                "nearby_places",
                formData.nearby_places.filter((f) => f !== item)
              )
            }
          />
        ))}
      </View>
      <View style={styles.row}>
        <TextInput
          label="Add Landmarks (Optional)"
          value={formData.landmark}
          onChangeText={(value) => updateField("landmark", value)}
          style={[styles.input, { flex: 1 }]}
          error={formData.facilities.length <= 0}
          mode={"outlined"}
        />
        <Button
          mode="contained"
          onPress={() => addItem("landmark", "landmark", "landmarks")}
          style={styles.button}
        >
          Add
        </Button>
      </View>
      <View style={styles.chipContainer}>
        {formData.landmarks.map((item, index) => (
          <TagChip
            key={index}
            label={item}
            onDelete={() =>
              updateField(
                "landmarks",
                formData.landmarks.filter((f) => f !== item)
              )
            }
          />
        ))}
      </View>

      {/* Map Preview */}
      <View style={styles.row}>
        <Text style={{ flex: 1, fontSize: 18 }}>Map Location</Text>
        {formData.map_location && (
          <TouchableOpacity
            onPress={() => {
              navigation.navigate("LocationPickerScreen", {
                initialLocation: formData.map_location,
                onLocationSelected: (selectedLocation) => {
                  updateField("map_location", selectedLocation);
                  setSelectedLocation(selectedLocation);
                },
              });
            }}
          >
            <Text
              style={[styles.updateText, { textDecorationLine: "underline" }]}
            >
              Update Location
            </Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.mapPreviewContainer}>
        {formData.map_location ? (
          <View pointerEvents="none" style={styles.map}>
            <MapView
              ref={mapRef}
              style={styles.map}
              showsUserLocation={true}
              showsMyLocationButton={true}
              initialRegion={mapRegion}
              pointerEvents="none"
            />

            <Text
              style={{
                fontSize: 40,
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: [{ translateX: -15 }, { translateY: -30 }],
              }}
            >
              📍
            </Text>
          </View>
        ) : (
          <TouchableOpacity
            style={styles.overlay}
            onPress={() => {
              navigation.navigate("LocationPickerScreen", {
                initialLocation: formData.map_location,
                onLocationSelected: (selectedLocation) => {
                  updateField("map_location", selectedLocation);
                  setSelectedLocation(selectedLocation);
                },
              });
            }}
          >
            <Text style={styles.overlayText}>Tap here to add Location</Text>
          </TouchableOpacity>
        )}
      </View>
      {formData.map_location && (
        <>
          <Text>Selected Location Coordinates:</Text>
          <Text>Latitude: {formData.map_location.latitude.toFixed(6)}</Text>
          <Text>Longitude: {formData.map_location.longitude.toFixed(6)}</Text>
        </>
      )}
      {!!formErrors.map_location && (
        <Text style={styles.errorText}>{formErrors.map_location}</Text>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginVertical: 10,
  },
  input: {
    marginVertical: 5,
  },
  chipContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginVertical: 5,
  },
  mapPreviewContainer: {
    height: 200,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    overflow: "hidden",
    position: "relative",
    marginVertical: 10,
  },
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  overlayText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  errorText: {
    color: "red",
    fontSize: 12,
    marginTop: -5,
    marginBottom: 10,
  },
  bottomSheetContainer: {
    padding: 10,
  },
  searchInput: {
    marginVertical: 10,
    paddingHorizontal: 10,
    height: 40,
    borderWidth: 1,
    borderRadius: 5,
  },
  map: {
    flex: 1,
    height: "100%",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  chipContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginVertical: 8,
  },
  button: {
    marginLeft: 8,
  },
  contentContainer: {
    flex: 1,
    alignItems: "center",
  },
});

export default HotelLocationForm;
