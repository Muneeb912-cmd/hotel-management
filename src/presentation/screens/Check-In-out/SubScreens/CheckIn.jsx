import React, { useState } from "react";
import {
  Platform,
  StyleSheet,
  TouchableOpacity,
  View,
  Image,
  ScrollView,
  Modal
} from "react-native";
import { Text, TextInput, Divider, IconButton,Button } from "react-native-paper";
import DateTimePicker from "@react-native-community/datetimepicker";
import * as ImagePicker from "expo-image-picker";
import { useNavigation } from "@react-navigation/native";
import SignatureCanvas from "./SignatureCanvus";

const CheckIn = ({item}) => {
  const navigation = useNavigation();
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [showPicker, setShowPicker] = useState(false);
  const [pickerType, setPickerType] = useState("start");
  const [imageData, setImageData] = useState({
    cnicFrontImage: null,
    cnicBackImage: null,
  });
  

  const handleDateChange = (event, selectedDate) => {
    if (event.type === "dismissed") {
      setShowPicker(false);
      return;
    }

    if (pickerType === "start") {
      setStartDate(selectedDate || startDate);
    } else {
      setEndDate(selectedDate || endDate);
    }
    setShowPicker(false);
  };

  const openDatePicker = (type) => {
    setPickerType(type);
    setShowPicker(true);
  };

  const formatDate = (date) => {
    if (!date) return "Select date";
    return date.toLocaleDateString();
  };

  const pickImage = async (imageType) => {
    // Request media library permissions
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert(
        "Permission Denied",
        "You need to grant permission to pick images."
      );
      return;
    }

    // Launch image picker
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      const selectedUri = result.assets[0].uri;
      setImageData((prevState) => ({
        ...prevState,
        [imageType]: selectedUri,
      }));
    }
  };

  const [modalVisible, setModalVisible] = useState(false);
  const [signature, setSignature] = useState(null);

  const handleSaveSignature = (signatureData) => {
    setSignature(signatureData);
    console.log("Saved Signature:", signatureData); // You can send this to the backend or use it as needed
  };

  return (
    <View style={styles.container}>
      <ScrollView>
        <View style={styles.row}>
          <Text style={styles.heading}>Selected Room: {item.room_id}</Text>
          <IconButton icon={"qrcode-scan"} onPress={()=>{navigation.navigate("ScanQr")}}/>
        </View>
        <Divider style={{ height: 2, marginVertical: 5 }} />
        <View style={styles.row}>
          <TouchableOpacity
            onPress={() => openDatePicker("start")}
            style={[styles.datePicker, { marginRight: 5 }]}
          >
            <Text>{`Check-In Date: ${formatDate(startDate)}`}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => openDatePicker("end")}
            style={[styles.datePicker, { marginLeft: 5 }]}
          >
            <Text>{`Check-Out Date: ${formatDate(endDate)}`}</Text>
          </TouchableOpacity>
        </View>
        {showPicker && (
          <DateTimePicker
            value={
              pickerType === "start"
                ? startDate || new Date()
                : endDate || new Date()
            }
            mode="date"
            display={Platform.OS === "ios" ? "spinner" : "default"}
            onChange={handleDateChange}
          />
        )}
        <TextInput label="Name" style={styles.input} mode="outlined" />
        <TextInput
          label="Phone"
          keyboardType="number-pad"
          style={styles.input}
          mode="outlined"
        />
        <TextInput
          label="CNIC"
          keyboardType="number-pad"
          style={styles.input}
          mode="outlined"
        />
        <TextInput
          label="Email (Optional)"
          keyboardType="email-address"
          style={styles.input}
          mode="outlined"
        />
        <Divider style={{ height: 2, marginVertical: 5 }} />
        {/* CNIC Images */}
        <TouchableOpacity
          style={styles.imageContainer}
          onPress={() => pickImage("cnicFrontImage")}
        >
          {imageData.cnicFrontImage ? (
            <Image
              source={{ uri: imageData.cnicFrontImage }}
              style={styles.image}
            />
          ) : (
            <Text style={styles.text}>CNIC Image (Front-Side)</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.imageContainer}
          onPress={() => pickImage("cnicBackImage")}
        >
          {imageData.cnicBackImage ? (
            <Image
              source={{ uri: imageData.cnicBackImage }}
              style={styles.image}
            />
          ) : (
            <Text style={styles.text}>CNIC Image (Back-Side)</Text>
          )}
        </TouchableOpacity>
        <Button mode="outlined" style={{marginVertical:5}} onPress={() => setModalVisible(true)}>Done</Button>
      </ScrollView>
      <SignatureCanvas
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSave={handleSaveSignature}
      />
    </View>
  );
};

export default CheckIn;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  heading: {
    fontSize: 20,
  },
  input: {
    marginVertical: 5,
  },
  datePicker: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center",
  },
  imageContainer: {
    height: 180,
    borderWidth: 2,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 5,
    overflow: "hidden",
    borderColor: "white",
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "stretch",
  },
});
