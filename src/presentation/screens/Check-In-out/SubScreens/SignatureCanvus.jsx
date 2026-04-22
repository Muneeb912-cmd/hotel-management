import React, { useRef } from "react";
import { View, StyleSheet, Modal } from "react-native";
import { Text, Button } from "react-native-paper";
import Signature from "react-native-signature-canvas";

const SignatureCanvus = ({ visible, onClose, onSave }) => {
  const signatureRef = useRef(null); // Reference for the Signature component

  const handleClear = () => {
    signatureRef.current.clearSignature(); // Clear the signature canvas
  };

  const handleSave = () => {
    signatureRef.current.readSignature(); // Get the signature and trigger `onOK`
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <Text style={styles.title}>Sign Below</Text>
          <View style={styles.signatureContainer}>
            <Signature
              ref={signatureRef}
              onOK={(signature) => {
                onSave(signature); // Pass the signature data back to the parent
                onClose(); // Close the modal after saving
              }}
              onEmpty={() => alert("Please provide a signature.")}
              descriptionText="Sign"
              clearText="Clear"
              confirmText="Save"
              webStyle={`
                .m-signature-pad { 
                  box-shadow: none; 
                  border: 1px solid #000; 
                }
                .m-signature-pad--footer {
                  display: flex; 
                  justify-content: space-between; 
                }
              `}
            />
          </View>
          <View style={styles.buttonContainer}>
            <Button mode="outlined" onPress={onClose} style={styles.button}>
              Cancel
            </Button>
            <Button mode="outlined" onPress={handleClear} style={styles.button}>
              Clear
            </Button>
            <Button mode="outlined" onPress={handleSave} style={styles.button}>
              Save
            </Button>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default SignatureCanvus;

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    borderColor:"white",
    backgroundColor:"black",
    borderRadius: 10,
    padding: 20,
    width: "85%",
    borderWidth: 1,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  signatureContainer: {
    height: 200,
    borderRadius: 10,
    overflow: "hidden",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 10,
  },
  button: {
    marginHorizontal: 5,
  },
});
