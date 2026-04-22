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
  Button,
  Appbar,
} from "react-native-paper";
import * as ImagePicker from "expo-image-picker";
import ErrorText from "../../components/ErrorText";
import {
  validateName,
  validateEmail,
  validatePhone,
  validateCNIC,
} from "./validators";
import { useNavigation, useRoute } from "@react-navigation/native";

const EditProfile = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { userData } = route.params;
  const theme = useColorScheme();
  const isDarkTheme = theme === "dark";

  const [formData, setFormData] = useState({
    name: userData.user_name,
    email: userData.user_email,
    phone: userData.user_phone,
    cnic: userData.user_cnic,
  });
  const [formErrors, setFormErrors] = useState({});
  const [imageData, setImageData] = useState({
    profile_image: userData.user_profile_photo || null,
    cnic_front_image: userData.user_cnic_photos[0] || null,
    cnic_back_image: userData.user_cnic_photos[1] || null,
  });

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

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

        setImageData((prev) => ({ ...prev, [key]: uri }));
        if (key === "profile_image") {
          updateField("profile_image", uri);
        } else {
          const updatedCNICImages = { ...formData.cnic_images };
          if (key === "cnic_front_image") updatedCNICImages.frontSide = uri;
          if (key === "cnic_back_image") updatedCNICImages.backSide = uri;
          updateField("cnic_images", updatedCNICImages);
        }
      }
    } catch (error) {
      console.error("Error selecting image:", error);
    }
  };

  const validateForm = () => {
    const errors = {};
    errors.name = validateName(formData.name);
    errors.email = validateEmail(formData.email);
    errors.phone = validatePhone(formData.phone);
    errors.cnic = validateCNIC(formData.cnic);

    setFormErrors(errors);

    return Object.values(errors).every((err) => !err);
  };

  const handleSave = () => {
    if (validateForm()) {
      console.log("Form data is valid, save the profile:", formData);
    } else {
      console.log("Form validation failed:", formErrors);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <Appbar.Header>
        <Appbar.BackAction
          onPress={() => {
            navigation.pop();
          }}
          color={isDarkTheme ? "white" : "black"}
        />
        <Appbar.Content title="Edit Profile" />
      </Appbar.Header>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.avatarContainer}>
          <TouchableOpacity
            onPress={() => handleImageSelection("profile_image")}
          >
            {imageData.profile_image ? (
              <Image
                source={{ uri: imageData.profile_image }}
                style={styles.avatarImage}
              />
            ) : (
              <Avatar.Image
                size={100}
                source={require("../../../../assets/avatar_male.png")}
              />
            )}
          </TouchableOpacity>
          <IconButton
            icon="camera"
            size={20}
            style={styles.addIcon}
            onPress={() => handleImageSelection("profile_image")}
          />
        </View>

        <Divider style={styles.divider} />

        <TextInput
          label="Name"
          value={formData.name}
          onChangeText={(value) => updateField("name", value)}
          error={!!formErrors.name}
          style={styles.input}
          mode="outlined"
        />
        {!!formErrors.name && <ErrorText error_msg={formErrors.name} />}

        <TextInput
          label="Email"
          value={formData.email}
          onChangeText={(value) => updateField("email", value)}
          error={!!formErrors.email}
          style={styles.input}
          mode="outlined"
        />
        {!!formErrors.email && <ErrorText error_msg={formErrors.email} />}

        <TextInput
          label="Phone"
          value={formData.phone}
          onChangeText={(value) => updateField("phone", value)}
          error={!!formErrors.phone}
          style={styles.input}
          mode="outlined"
        />
        {!!formErrors.phone && <ErrorText error_msg={formErrors.phone} />}

        <TextInput
          label="CNIC"
          value={formData.cnic}
          onChangeText={(value) => updateField("cnic", value)}
          error={!!formErrors.cnic}
          style={styles.input}
          mode="outlined"
        />
        {!!formErrors.cnic && <ErrorText error_msg={formErrors.cnic} />}

        <Divider style={styles.divider} />

        <View style={styles.imageSection}>
          <TouchableOpacity
            onPress={() => handleImageSelection("cnic_front_image")}
          >
            {imageData.cnic_front_image ? (
              <Image
                source={{ uri: imageData.cnic_front_image }}
                style={styles.image}
              />
            ) : (
              <Text style={styles.text}>Upload CNIC Front</Text>
            )}
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => handleImageSelection("cnic_back_image")}
          >
            {imageData.cnic_back_image ? (
              <Image
                source={{ uri: imageData.cnic_back_image }}
                style={styles.image}
              />
            ) : (
              <Text style={styles.text}>Upload CNIC Back</Text>
            )}
          </TouchableOpacity>
        </View>

        <Button mode="contained" onPress={handleSave} style={styles.saveButton}>
          Save
        </Button>
      </ScrollView>
    </View>
  );
};

export default EditProfile;

const styles = StyleSheet.create({
  container: { padding: 16 },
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
    top: 60,
    left:200,
    backgroundColor: "white",
    borderRadius: 12,
    elevation: 3,
  },
  input: { marginBottom: 12 },
  divider: { height: 1, marginVertical: 10 },
  imageSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  image: { width: 100, height: 100, borderRadius: 8 },
  text: { textAlign: "center", color: "#888" },
  saveButton: { marginTop: 20 },
});
