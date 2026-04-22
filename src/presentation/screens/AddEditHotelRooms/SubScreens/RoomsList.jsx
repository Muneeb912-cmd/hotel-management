import React, { useState } from "react";
import {
  View,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Modal,
} from "react-native";
import * as DocumentPicker from "expo-document-picker";
import * as FileSystem from "expo-file-system";
import * as CSV from "papaparse";
import * as XLSX from "xlsx";
import { Text, Button, Divider, Card, IconButton } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";

const RoomsList = () => {
  const navigation = useNavigation();
  const [rooms, setRooms] = useState([
    { name: "Room 1", capacity: 10, type: "Conference", location: "1st Floor" },
    { name: "Room 2", capacity: 5, type: "Meeting", location: "2nd Floor" },
    { name: "Room 3", capacity: 20, type: "Training", location: "3rd Floor" },
  ]);
  const [modalVisible, setModalVisible] = useState(false);

  const handleRemoveRoom = (room) => {
    setRooms((prev) => prev.filter((r) => r !== room));
  };

  const handleFilePick = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "*/*",
        copyToCacheDirectory: true,
      });

      if (result.type === "success") {
        const { uri, name } = result;

        if (name.endsWith(".csv")) {
          const fileContent = await FileSystem.readAsStringAsync(uri);
          const parsedData = CSV.parse(fileContent, { header: true });
          if (parsedData.errors.length === 0) {
            setRooms(parsedData.data);
          } else {
            alert("Error parsing CSV file.");
          }
        } else if (name.endsWith(".xlsx")) {
          const fileContent = await FileSystem.readAsStringAsync(uri);
          const wb = XLSX.read(fileContent, { type: "binary" });
          const sheetName = wb.SheetNames[0];
          const ws = wb.Sheets[sheetName];
          const jsonData = XLSX.utils.sheet_to_json(ws);
          setRooms(jsonData);
        } else {
          alert("Invalid file format. Please upload CSV or XLSX.");
        }
      }
    } catch (error) {
      alert("Error picking file.");
      console.error(error);
    }
  };

  const renderRoomItem = ({ item }) => (
    <Card style={{ marginVertical: 3 }}>
      <Card.Content>
        <View style={styles.roomItemContainer}>
          <Text style={styles.roomItemText}>{item.name}</Text>
          <Text style={styles.roomItemText}>{item.location}</Text>
          <IconButton icon={"delete"} onPress={() => handleRemoveRoom(item)} />
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Text style={styles.title} numberOfLines={1}>
          Rooms List
        </Text>
        <Button onPress={() => setModalVisible(true)}>
          Upload Rooms (CSV/XLSX)
        </Button>
      </View>
      <Divider style={{ height: 2 }} />
      <FlatList
        data={rooms}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderRoomItem}
      />
      <Divider style={{ height: 2, marginBottom: 10 }} />
      <Button
        mode="outlined"
        onPress={() => {
          navigation.pop();
        }}
      >
        Submit List
      </Button>
      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Select a CSV or XLSX file</Text>
            <View style={{ flexDirection: "row" }}>
              <Button
                onPress={handleFilePick}
                mode="outlined"
                style={{ marginHorizontal: 3 }}
              >
                Select File
              </Button>
              <Button
                onPress={() => setModalVisible(false)}
                mode="outlined"
                style={{ marginHorizontal: 3 }}
              >
                Close
              </Button>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  addButton: {
    padding: 10,
    borderRadius: 5,
    alignItems: "center",
    marginTop: 20,
  },
  addButtonText: {
    color: "#fff",
    fontSize: 16,
  },
  roomItemContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  roomItemText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  removeButton: {
    padding: 5,
    borderRadius: 15,
  },
  removeButtonText: {
    fontSize: 18,
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
    width: 300,
    backgroundColor: "black",
    borderColor: "white",
    borderWidth: 1,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 20,
  },
});

export default RoomsList;
