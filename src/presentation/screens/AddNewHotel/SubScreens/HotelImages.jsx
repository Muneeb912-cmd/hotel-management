import React, { useState } from "react";
import {
  StyleSheet,
  View,
  Dimensions,
  FlatList,
  TouchableOpacity,
  Image,
  useColorScheme,
} from "react-native";
import { Appbar, IconButton, FAB, Text, Divider } from "react-native-paper";
import Carousel from "react-native-reanimated-carousel";
import * as ImagePicker from "expo-image-picker";

const { width } = Dimensions.get("window");

const UploadImagesScreen = ({ formData, formErrors,updateField }) => {
  const theme = useColorScheme();
  const isDarkTheme = theme === "dark";
  const [images, setImages] = useState(formData.hotel_images || []);
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: true,
      selectionLimit: 5 - images.length,
    });

    if (!result.canceled) {
      const updatedImages = [...images, ...result.assets.map((asset) => asset.uri)];
      setImages(updatedImages);
      updateField("hotel_images", updatedImages); // Sync with parent formData
    }
  };

  // Function to delete an image
  const deleteImage = (index) => {
    const updatedImages = images.filter((_, i) => i !== index);
    setImages(updatedImages);
    updateField("hotel_images", updatedImages); // Sync with parent formData
  };

  return (
    <View style={[styles.container]}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginVertical: 5,
        }}
      >
        <View
          style={{ flex: 1, flexDirection: "column", justifyContent: "center" }}
        >
          <Text
            style={{
              fontSize: 20,
              fontWeight: "bold",
            }}
          >
            Upload Hotel Images
          </Text>
          {images.length <= 0 && (
            <Text style={{ color: "red" }}>Note: Add atleast one image!</Text>
          )}
        </View>
        <IconButton
          icon={"folder-image"}
          mode="contained-tonal"
          onPress={pickImage}
          iconColor={isDarkTheme ? "white" : "black"}
        />
      </View>
      <Divider style={{ height: 2 }} />

      <View style={{ flex: 1, flexDirection: "column" }}>
        <View style={{ position: "relative", flex: 1 }}>
          {/* Carousel for Selected Images */}
          {images.length > 0 ? (
            <View style={{ marginTop: 20 }}>
              <Carousel
                loop
                width={width}
                height={250}
                autoPlay={true}
                data={images}
                pagingEnabled={true}
                snapEnabled={true}
                scrollAnimationDuration={800}
                renderItem={({ item }) => (
                  <Image
                    source={{ uri: item }}
                    style={styles.carouselImage}
                    resizeMode="contain"
                  />
                )}
              />
            </View>
          ) : (
            <Text
              style={{
                textAlign: "center",
                alignSelf: "center",
                marginTop: 20,
              }}
            >
              Add Images to Preview
            </Text>
          )}
        </View>
        <Divider style={{ height: 2, marginVertical: 5 }} />
        <View style={{ position: "relative", flex: 1 }}>
          {/* Image Grid */}
          {images.length > 0 ? (
            <FlatList
              data={images}
              keyExtractor={(item, index) => index.toString()}
              numColumns={2}
              contentContainerStyle={styles.gridContainer}
              renderItem={({ item, index }) => (
                <View style={styles.imageWrapper}>
                  <Image source={{ uri: item }} style={styles.image} />
                  <IconButton
                    icon="delete"
                    size={20}
                    style={styles.deleteIcon}
                    onPress={() => deleteImage(index)}
                    iconColor={"gray"}
                  />
                </View>
              )}
            />
          ) : (
            <Text
              style={{
                textAlign: "center",
                alignSelf: "center",
                marginTop: 20,
              }}
            >
              No Image Selected
            </Text>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    backgroundColor: "#6200ee",
  },

  carouselImage: {
    width: "100%",
    height: 250,
    borderRadius: 10,
  },
  gridContainer: {},
  imageWrapper: {
    position: "relative",
    margin: 8,
    flex: 1,
  },
  image: {
    width: "100%",
    height: 150,
    borderRadius: 8,
  },
  deleteIcon: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "rgba(0,0,0,0.6)",
  },
  fab: {
    position: "absolute",
    margin: 16,
    right: 0,
    bottom: 0,
  },
});

export default UploadImagesScreen;
