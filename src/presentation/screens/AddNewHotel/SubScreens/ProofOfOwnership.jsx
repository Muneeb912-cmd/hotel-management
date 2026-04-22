import React, { useState } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  useColorScheme,
} from "react-native";
import {
  TextInput,
  Avatar,
  IconButton,
  Divider,
  Text,
} from "react-native-paper";
import * as ImagePicker from "expo-image-picker";
import ErrorText from "../../../components/ErrorText";

const ProofOfOwnership = ({ formData, formErrors, updateField }) => {
  const theme = useColorScheme();
  const isDarkTheme = theme === "dark";
  const [imageData, setImageData] = useState({
    hotel_owner_image: formData.hotel_owner_image || null,
    cnic_front_image: formData.hotel_owner_cnic_images[0] || null,
    cnic_back_image: formData.hotel_owner_cnic_images[1] || null,
    property_documentation_image: formData.hotel_docmentation_images[0] || null,
  });

  const handleImageSelection = async (key) => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: "Images",
        allowsEditing: true,
        aspect: [1, 1],
        quality: 1,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const uri = result.assets[0].uri;
        console.log(`Selected image for ${key}:`, uri);

        setImageData((prev) => ({ ...prev, [key]: uri }));

        if (key === "hotel_owner_image") {
          updateField("hotel_owner_image", uri);
        } else if (key === "cnic_front_image" || key === "cnic_back_image") {
          const updatedCNICImages = [...formData.hotel_owner_cnic_images];
          if (key === "cnic_front_image") updatedCNICImages[0] = uri;
          if (key === "cnic_back_image") updatedCNICImages[1] = uri;
          updateField("hotel_owner_cnic_images", updatedCNICImages);
        } else if (key === "property_documentation_image") {
          const updatedDocs = [...formData.hotel_docmentation_images, uri];
          updateField("hotel_docmentation_images", updatedDocs);
        }
      } else {
        console.log("Image selection canceled.");
      }
    } catch (error) {
      console.error("Error selecting image:", error);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Hotel Owner Image */}
      <View style={styles.avatarContainer}>
        <TouchableOpacity
          onPress={() => handleImageSelection("hotel_owner_image")}
        >
          {imageData.hotel_owner_image ? (
            <View
              style={{
                borderRadius: 60,
                borderColor: isDarkTheme ? "white" : "black",
                borderWidth: 2,
              }}
            >
              <Image
                source={{ uri: imageData.hotel_owner_image }}
                style={styles.avatarImage}
              />
            </View>
          ) : (
            <Avatar.Image
              size={100}
              source={require("../../../../../assets/avatar_male.png")}
            />
          )}
          <IconButton
            icon="camera"
            size={15}
            style={styles.addIcon}
            onPress={() => handleImageSelection("hotel_owner_image")}
          />
        </TouchableOpacity>
      </View>

      <Divider style={styles.divider} />

      {/* Owner Details */}
      <TextInput
        label="Hotel Owner Name"
        value={formData.hotel_owner_name}
        onChangeText={(value) => updateField("hotel_owner_name", value)}
        error={!!formErrors.hotel_owner_name}
        style={styles.input}
        mode="outlined"
      />
      {!!formErrors.hotel_owner_name && (
        <ErrorText error_msg={formErrors.hotel_owner_name} />
      )}

      <TextInput
        label="Hotel Owner CNIC"
        value={formData.hotel_owner_cnic}
        onChangeText={(value) => updateField("hotel_owner_cnic", value)}
        error={!!formErrors.hotel_owner_cnic}
        style={styles.input}
        mode="outlined"
      />
      {!!formErrors.hotel_owner_cnic && (
        <ErrorText error_msg={formErrors.hotel_owner_cnic} />
      )}

      <TextInput
        label="Hotel Owner Phone"
        value={formData.hotel_owner_phone}
        onChangeText={(value) => updateField("hotel_owner_phone", value)}
        error={!!formErrors.hotel_owner_phone}
        style={styles.input}
        mode="outlined"
      />
      {!!formErrors.hotel_owner_phone && (
        <ErrorText error_msg={formErrors.hotel_owner_phone} />
      )}

      {/* CNIC Images */}

      <View
        style={{
          borderColor: "white",
          borderRadius: 8,
          borderWidth: 2,
          marginVertical: 5,
        }}
      >
        <TouchableOpacity
          style={styles.imageContainer}
          onPress={() => handleImageSelection("cnic_front_image")}
        >
          {imageData.cnic_front_image ? (
            <Image
              source={{ uri: imageData.cnic_front_image }}
              style={styles.image}
            />
          ) : (
            <Text style={styles.text}>CNIC Image (Front-Side)</Text>
          )}
        </TouchableOpacity>
      </View>
      {formData.hotel_owner_cnic_images.length > 0 && (
        <ErrorText error_msg={"Note: Owner CNIC images required!"} />
      )}

      <View
        style={{
          borderColor: "white",
          borderRadius: 8,
          borderWidth: 2,
          marginVertical: 5,
        }}
      >
        <TouchableOpacity
          style={styles.imageContainer}
          onPress={() => handleImageSelection("cnic_back_image")}
        >
          {imageData.cnic_back_image ? (
            <Image
              source={{ uri: imageData.cnic_back_image }}
              style={styles.image}
            />
          ) : (
            <Text style={styles.text}>CNIC Image (Back-Side)</Text>
          )}
        </TouchableOpacity>
      </View>
      {formData.hotel_owner_cnic_images.length > 1&& (
        <ErrorText error_msg={"Note: Owner CNIC images required!"} />
      )}

      {/* Property Documentation */}
      <View
        style={{
          borderColor: "white",
          borderRadius: 8,
          borderWidth: 2,
          marginVertical: 5,
        }}
      >
        <TouchableOpacity
          style={styles.imageContainer}
          onPress={() => handleImageSelection("property_documentation_image")}
        >
          {imageData.property_documentation_image ? (
            <Image
              source={{ uri: imageData.property_documentation_image }}
              style={styles.image}
            />
          ) : (
            <Text style={styles.text}>Property Documentation</Text>
          )}
        </TouchableOpacity>
      </View>
      {formData.hotel_docmentation_images.length > 0 && (
        <ErrorText error_msg={"Note: Property ownership documents required!"} />
      )}
    </ScrollView>
  );
};

export default ProofOfOwnership;

const styles = StyleSheet.create({
  flexContainer: {
    flex: 1,
  },
  container: {
    padding: 16,
  },
  avatarContainer: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  avatarImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  addIcon: {
    position: "absolute",
    bottom: -10,
    right: -5,
    backgroundColor: "white",
    borderRadius: 12,
    elevation: 3,
  },
  divider: {
    height: 2,
    marginVertical: 5,
  },
  input: {
    marginBottom: 12,
  },
  imageContainer: {
    height: 180,
    
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 5,
    overflow: "hidden",
  },
  text: {
    color: "#888",
    fontSize: 16,
    textAlign: "center",
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
});
