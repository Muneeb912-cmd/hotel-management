import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  View,
  StyleSheet,
  Alert,
  PermissionsAndroid,
  Platform,
  Image,
} from "react-native";
import { Button, Text } from "react-native-paper";
import MapView from "react-native-maps";
import Geolocation from "react-native-geolocation-service";
import { SafeAreaView } from "react-native-safe-area-context";
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";
import "react-native-get-random-values";
import { v4 as uuidv4 } from "uuid";
import { useFocusEffect } from "@react-navigation/native";

const LocationPickerScreen = ({ navigation, route }) => {
  const [location, setLocation] = useState(null); // Initial location for the map center
  const [markerPosition, setMarkerPosition] = useState(null); // Marker position (center of the map)
  const [isMarkerMoved, setIsMarkerMoved] = useState(false); // To check if the marker was moved
  const mapRef = useRef(null);
  const [mapRegion, setMapRegion] = useState(null);

  const GOOGLE_API_KEY = "AIzaSyCyH4jwt_xVIU7dOzylxlLR8wksZe_Cy9Y";

  // Request location permissions
  const requestLocationPermission = async () => {
    if (Platform.OS === "android") {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
    return true;
  };

  const fetchUserLocation = async () => {
    const hasPermission = await requestLocationPermission();
    if (!hasPermission) {
      Alert.alert(
        "Permission Denied",
        "Location access is required to select your location."
      );
      return;
    }

    // If initial location is provided via route params, use it
    if (route.params?.initialLocation !== null) {
      const { latitude, longitude } = route.params.initialLocation;
      setMarkerPosition({ latitude, longitude });
      const initialRegion = {
        latitude,
        longitude,
        latitudeDelta: 0.015,
        longitudeDelta: 0.015,
      };
      mapRef.current.animateToRegion(initialRegion, 1000);
      setMapRegion(initialRegion);
    }
    
    Geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const initialRegion = {
          latitude,
          longitude,
          latitudeDelta: 0.015,
          longitudeDelta: 0.015,
        };
        if (mapRef.current) {
          mapRef.current.animateToRegion(initialRegion, 1000); // Smoothly animate to new region
        }
        setMapRegion(initialRegion); // Update map region
        setMarkerPosition({ latitude, longitude }); // Update marker position
      },
      (error) => {
        console.error("Location fetch failed:", error);
        Alert.alert("Error", "Unable to fetch location. Try again later.");
      },
      
    );
  };

  // Call `fetchUserLocation` whenever the screen comes into focus
  useFocusEffect(
    useCallback(() => {
      fetchUserLocation();
    }, [])
  );

  // Confirm location selection
  const onConfirmLocation = () => {
    if (markerPosition) {
      navigation.goBack();
      route.params?.onLocationSelected({
        latitude: markerPosition.latitude,
        longitude: markerPosition.longitude,
      });
    } else {
      Alert.alert(
        "No Location Selected",
        "Please move the map to set a location."
      );
    }
  };

  // Handle map region change to update marker coordinates
  const onRegionChangeComplete = (region) => {
    setMarkerPosition({
      latitude: region.latitude,
      longitude: region.longitude,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Google Places Search Bar */}
      <GooglePlacesAutocomplete
        placeholder="Search for a location"
        fetchDetails={true}
        minLength={3}
        onPress={(data, details = null) => {
          const { lat, lng } = details.geometry.location;
          const newRegion = {
            latitude: lat,
            longitude: lng,
            latitudeDelta: 0.015,
            longitudeDelta: 0.015,
          };
          setLocation(newRegion);
          setMarkerPosition({ latitude: lat, longitude: lng }); // Update marker position
          if (mapRef.current) {
            mapRef.current.animateToRegion(newRegion, 1000);
          }
        }}
        query={{
          key: GOOGLE_API_KEY,
          language: "en",
        }}
        styles={{
          container: styles.autocompleteContainer,
          textInput: styles.autocompleteInput,
        }}
      />

      {/* Map View */}
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={location}
        showsUserLocation={true}
        showsMyLocationButton={true}
        onRegionChangeComplete={onRegionChangeComplete}
        scrollEnabled={true}
        zoomEnabled={true}
        pitchEnabled={true}
        rotateEnabled={true}
      >
        {/* The marker icon is now a custom icon fixed in the center */}
      </MapView>

      {/* Overlay Icon (centered marker symbol) */}
      {markerPosition && (
        <View
          style={[
            styles.iconContainer,
            {
              left: "50%",
              top: "50%",
              transform: [{ translateX: -20 }, { translateY: -65 }],
            },
          ]}
        >
          <Text style={{ fontSize: 40 }}>📍</Text>
        </View>
      )}

      {/* Confirm Button */}
      <View style={{ position: "relative" }}>
        <Text style={{ textAlign: "center", marginVertical: 10 }}>
          Longitude: {markerPosition?.longitude || "Not Selected"} | Latitude:{" "}
          {markerPosition?.latitude || "Not Selected"}
        </Text>
        <Button
          mode="contained"
          style={styles.confirmButton}
          onPress={onConfirmLocation}
        >
          Confirm Location
        </Button>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  autocompleteContainer: {
    position: "absolute",
    top: 35,
    left: 10,
    right: 60,
    zIndex: 1,
  },
  autocompleteInput: {
    backgroundColor: "#fff",
    borderRadius: 5,
    paddingHorizontal: 10,
    height: 50,
    elevation: 5,
  },
  map: {
    flex: 1,
  },
  iconContainer: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10, // Ensure the icon is above the map
  },
  icon: {
    width: 50,
    height: 50,
    resizeMode: "contain",
  },
  confirmButton: {
    margin: 20,
  },
});

export default LocationPickerScreen;
