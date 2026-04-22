import React, { useState } from "react";
import { StyleSheet, View, useColorScheme } from "react-native";
import { Text, Divider, Button } from "react-native-paper";
import StepperIndicator from "../../components/StepperIndicator";
import { validateField } from "./Validators";
import { useNavigation } from "@react-navigation/native";
import HotelInfoForm from "./SubScreens/HotelInfoForm";
import HotelLocationForm from "./SubScreens/HotelLocationForm";
import { Appbar } from "react-native-paper";
import HotelImages from "./SubScreens/HotelImages";
import ProofOfOwnership from "./SubScreens/ProofOfOwnership";
import { useRoute } from "@react-navigation/native";

const AddHotel = () => {
  const theme = useColorScheme();
  const isDarkTheme = theme === "dark";
  const navigation = useNavigation();
  const [currentStep, setCurrentStep] = useState(1);
  const route = useRoute();
  const { item } = route.params;
  const [formData, setFormData] = useState(
    item || {
      hotel_name: "",
      total_rooms: "",
      floors: "",
      starting_rent: "",
      land_area: "",
      tag: "",
      facility: "",
      tags: ["Beachfront", "Pet-Friendly"],
      facilities: ["Free WiFi", "Swimming Pool"],
      street_address: "",
      city: "",
      nearby_places: [],
      nearby_place: "",
      landmarks: [],
      map_location: null,
      landmark: "",
      hotel_images: [],
      hotel_owner_name: "",
      hotel_owner_cnic: "",
      hotel_owner_phone: "",
      hotel_owner_image: "",
      hotel_owner_cnic_images: [],
      hotel_docmentation_images: [],
    }
  );

  const [formErrors, setFormErrors] = useState({});

  const updateField = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setFormErrors((prev) => ({ ...prev, [key]: validateField(key, value) }));
  };

  const validateForm = () => {
    const errors = {};
    Object.keys(formData).forEach((key) => {
      if (
        key !== "tags" &&
        key !== "facilities" &&
        key !== "tag" &&
        key !== "facility"
      ) {
        const error = validateField(key, formData[key]);
        if (error) {
          errors[key] = error;
        }
      }
    });
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNext = () => {
    // if (validateForm()) {
    //   setCurrentStep((prev) => prev + 1);
    // }
    setCurrentStep((prev) => prev + 1);
  };

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.BackAction
          onPress={() => {
            navigation.pop();
          }}
          color={isDarkTheme ? "white" : "black"}
        />
        <Appbar.Content title={item===null?"Add Hotel":"Edit Hotel"} />
      </Appbar.Header>
      <View style={{ flex: 1, paddingHorizontal: 20 }}>
        {currentStep === 1 && (
          <HotelInfoForm
            formData={formData}
            formErrors={formErrors}
            updateField={updateField}
          />
        )}

        {currentStep === 2 && (
          <HotelLocationForm
            formData={formData}
            formErrors={formErrors}
            updateField={updateField}
          />
        )}
        {currentStep === 3 && (
          <HotelImages
            formData={formData}
            formErrors={formErrors}
            updateField={updateField}
          />
        )}

        {currentStep === 4 && (
          <ProofOfOwnership
            formData={formData}
            formErrors={formErrors}
            updateField={updateField}
          />
        )}
      </View>

      <View>
        <Divider style={{ marginBottom: 5, height: 2 }} />
        <StepperIndicator currentStep={currentStep} totalSteps={4} />
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            padding: 10,
          }}
        >
          {currentStep > 1 ? (
            <Button
              mode="outlined"
              onPress={() => setCurrentStep((prev) => prev - 1)}
              style={styles.button}
            >
              Back
            </Button>
          ) : null}
          {currentStep <= 3 ? (
            <Button mode="contained" onPress={handleNext} style={styles.button}>
              Next
            </Button>
          ) : null}
          {currentStep === 4 ? (
            <Button mode="contained" style={styles.button}>
              Finish
            </Button>
          ) : null}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headingContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  heading: {
    flex: 1,
    textAlign: "center",
    fontSize: 24,
    fontWeight: "bold",
    marginStart: -50,
  },
  button: {
    flex: 1,
    marginHorizontal: 2,
  },
});

export default AddHotel;
