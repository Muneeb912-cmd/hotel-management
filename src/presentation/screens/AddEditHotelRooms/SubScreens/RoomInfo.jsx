import React, { useState } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  Modal,
  TouchableOpacity,
  FlatList,
  Image,
  useColorScheme,
} from "react-native";
import {
  Text,
  Button,
  TextInput,
  Divider,
  IconButton,
  Appbar,
} from "react-native-paper";
import RoomInfoCard from "../../../components/RoomInfoCard";
import RoomDetailsSelectionChips from "../../../components/RoomDetailsSelectionChips";
import * as ImagePicker from "expo-image-picker";
import { useNavigation, useRoute } from "@react-navigation/native";

const RoomInfo = () => {
  const theme = useColorScheme();
  const isDarkTheme = theme === "dark";
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);
  const [customChipInput, setCustomChipInput] = useState("");
  const [currentCategory, setCurrentCategory] = useState("");
  const route = useRoute();
  const { context, data } = route.params;
  const editContext = context;

  const defaultRoomData = {
    room_id: null,
    room_facilities: [],
    room_tags: [],
    room_booked_by: "",
    user_name: "",
    booking_id: null,
    room_rent: 0,
    room_category: [],
    room_capacity: "",
    user_id: null,
    user_cnic: null,
    user_phone: null,
    user_check_in: "",
    user_check_out: "",
    user_expense_tab: [],
    room_add_ons: [],
    room_images: [],
    room_status: "",
  };
  const roomData = context === "edit" ? data : defaultRoomData;
  const [selectedChips, setSelectedChips] = useState({
    "Room Category":
      roomData.room_category && roomData.room_category.length > 0
        ? roomData.room_category
        : ["Standard Room"],
    Facilities:
      roomData.room_facilities && roomData.room_facilities.length > 0
        ? roomData.room_facilities
        : ["WiFi"],
    Tags:
      roomData.room_tags && roomData.room_tags.length > 0
        ? roomData.room_tags
        : ["Family"],
    Rent: roomData.room_rent !== null ? [roomData.room_rent] : ["Not Selected"],
    "Room Capacity": roomData.room_capacity
      ? [roomData.room_capacity]
      : ["1 Person"],
  });

  const [categories, setCategories] = useState({
    "Room Category": ["Standard Room", "Deluxe Room", "Suite"],
    Facilities: ["WiFi", "Air Conditioning", "TV"],
    Tags: ["Family", "Couple", "Business"],
    Rent: ["10000 PKR", "4000 PRK"],
    "Room Capacity": ["1 Person", "2 Persons", "3 Persons"],
  });

  const toggleChip = (category, chip) => {
    setSelectedChips((prev) => {
      const currentCategory = prev[category] || [];
      if (currentCategory.includes(chip)) {
        return {
          ...prev,
          [category]: currentCategory.filter((c) => c !== chip),
        };
      } else {
        return { ...prev, [category]: [...currentCategory, chip] };
      }
    });
  };
  const addCustomChip = () => {
    if (customChipInput.trim()) {
      setCategories((prevCategories) => ({
        ...prevCategories,
        [currentCategory]: [
          ...(prevCategories[currentCategory] || []),
          customChipInput,
        ],
      }));
      setCustomChipInput("");
      setModalVisible(false);
    }
  };

  const [selectedImages, setSelectedImages] = useState([]);

  const handleAddImage = async () => {
    if (selectedImages.length >= 5) return;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      allowsMultipleSelection: true,
      quality: 1,
      selectionLimit: 5 - selectedImages.length,
    });

    if (!result.canceled) {
      const updatedImages = [
        ...selectedImages,
        ...result.assets.map((asset) => asset.uri),
      ];
      setSelectedImages(updatedImages);
    }
  };

  const handleRemoveImage = (uri) => {
    setSelectedImages((prev) => prev.filter((imageUri) => imageUri !== uri));
  };

  const renderImageItem = ({ item }) => (
    <View style={styles.imageContainer}>
      <IconButton
        icon={"delete"}
        style={{
          color: "white",
          position: "relative",
          zIndex: 100,
          alignSelf: "flex-end",
          top: -10,
          right: -10,
        }}
        onPress={() => handleRemoveImage(item)}
      />
      <Image
        source={{ uri: item }}
        style={[styles.image, { position: "absolute" }]}
      />
    </View>
  );

  return (
    <View style={{ flex: 1 }}>
      {editContext && (
        <>
          <Appbar.Header>
            <Appbar.BackAction
              onPress={() => {
                navigation.pop();
              }}
              color={isDarkTheme ? "white" : "black"}
            />
            <Appbar.Content title="Edit Rooom Data" />
          </Appbar.Header>
        </>
      )}
      <View style={styles.container}>
        <View style={styles.topHalf}>
          <RoomInfoCard selectedChips={selectedChips} />
          <View>
            <Text
              style={{ fontSize: 16, fontWeight: "bold", marginVertical: 10 }}
            >
              Images:
            </Text>
            <FlatList
              data={[...selectedImages, "add"]}
              horizontal
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item }) =>
                item === "add" && selectedImages.length < 5 ? (
                  <TouchableOpacity
                    style={styles.addButtonContainer}
                    onPress={handleAddImage}
                  >
                    <Text style={styles.addButtonText}>+</Text>
                  </TouchableOpacity>
                ) : (
                  renderImageItem({ item })
                )
              }
              contentContainerStyle={styles.imageList}
              showsHorizontalScrollIndicator={false}
            />
          </View>
        </View>
        <View style={styles.bottomHalf}>
          <View style={{ paddingHorizontal: 10 }}>
            <Text style={{ fontSize: 20, fontWeight: "bold" }}>
              Room Details Selection:{" "}
            </Text>
            <Divider style={{ height: 2 }} />
          </View>
          <ScrollView contentContainerStyle={styles.chipContainer}>
            {Object.keys(categories).map((category) => (
              <RoomDetailsSelectionChips
                category={category}
                categories={categories}
                selectedChips={selectedChips}
                setCurrentCategory={setCurrentCategory}
                setModalVisible={setModalVisible}
                toggleChip={toggleChip}
              />
            ))}
          </ScrollView>
        </View>
        <Modal
          visible={modalVisible}
          transparent
          animationType="slide"
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <Text variant="titleMedium">Add Custom {currentCategory}</Text>
              <TextInput
                style={styles.input}
                placeholder={`Enter new ${currentCategory}`}
                value={customChipInput}
                onChangeText={setCustomChipInput}
              />
              <View style={styles.modalActions}>
                <Button mode="text" onPress={() => setModalVisible(false)}>
                  Cancel
                </Button>
                <Button mode="contained" onPress={addCustomChip}>
                  Add
                </Button>
              </View>
            </View>
          </View>
        </Modal>
      </View>
    </View>
  );
};

export default RoomInfo;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  topHalf: {
    flex: 1,
    marginBottom: 10,
  },

  bottomHalf: {
    flex: 1,
  },
  chipContainer: {
    padding: 10,
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    width: "80%",
    backgroundColor: "black",
    borderWidth: 1,
    borderColor: "white",
    borderRadius: 10,
    padding: 20,
    alignItems: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    width: "100%",
    marginVertical: 10,
  },
  modalActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  imageContainer: {
    width: 100,
    height: 100,
    marginRight: 10,
    borderRadius: 8,
    overflow: "hidden",
    backgroundColor: "#f0f0f0",
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },

  addButtonContainer: {
    width: 100,
    height: 100,
    marginRight: 10,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
    backgroundColor: "#ddd",
    borderWidth: 1,
    borderColor: "#ccc",
  },
  addButtonText: {
    fontSize: 24,
    color: "#888",
  },
});
