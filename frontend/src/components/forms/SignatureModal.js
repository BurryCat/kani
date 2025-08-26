import React, { useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Dimensions,
  PanResponder,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Svg, { Path } from "react-native-svg";

const { width, height } = Dimensions.get("window");

const SignatureModal = ({ visible, onClose, onSave }) => {
  const [paths, setPaths] = useState([]);
  const [currentPath, setCurrentPath] = useState("");
  const pathRef = useRef("");

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,

    onPanResponderGrant: (event) => {
      const { locationX, locationY } = event.nativeEvent;
      const newPath = `M${locationX.toFixed(2)},${locationY.toFixed(2)}`;
      pathRef.current = newPath;
      setCurrentPath(newPath);
    },

    onPanResponderMove: (event) => {
      const { locationX, locationY } = event.nativeEvent;
      const newPath = `${pathRef.current} L${locationX.toFixed(
        2
      )},${locationY.toFixed(2)}`;
      pathRef.current = newPath;
      setCurrentPath(newPath);
    },

    onPanResponderRelease: () => {
      setPaths((prev) => [...prev, pathRef.current]);
      setCurrentPath("");
    },
  });

  const clearSignature = () => {
    setPaths([]);
    setCurrentPath("");
    pathRef.current = "";
  };

  const saveSignature = () => {
    if (paths.length > 0 || currentPath) {
      const allPaths = currentPath ? [...paths, currentPath] : paths;
      onSave(allPaths);
      onClose();
    }
  };

  const handleClose = () => {
    clearSignature();
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={false}
      onRequestClose={handleClose}
    >
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
            <Ionicons name="close" size={24} color="#666" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Digital Signature</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Instructions */}
        <View style={styles.instructionsContainer}>
          <Text style={styles.instructionsText}>
            Please sign in the box below using your finger
          </Text>
        </View>

        {/* Signature Canvas */}
        <View style={styles.signatureContainer}>
          <View style={styles.canvasContainer} {...panResponder.panHandlers}>
            <Svg style={styles.canvas} width="100%" height="100%">
              {paths.map((path, index) => (
                <Path
                  key={index}
                  d={path}
                  stroke="#000"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              ))}
              {currentPath && (
                <Path
                  d={currentPath}
                  stroke="#000"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              )}
            </Svg>

            {/* Signature line */}
            <View style={styles.signatureLine} />

            {/* Placeholder text when empty */}
            {paths.length === 0 && !currentPath && (
              <Text style={styles.placeholderText}>Sign here</Text>
            )}
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity style={styles.clearButton} onPress={clearSignature}>
            <Ionicons name="refresh" size={20} color="#666" />
            <Text style={styles.clearButtonText}>Clear</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.saveButton,
              paths.length === 0 && !currentPath && styles.saveButtonDisabled,
            ]}
            onPress={saveSignature}
            disabled={paths.length === 0 && !currentPath}
          >
            <Ionicons name="checkmark" size={20} color="white" />
            <Text style={styles.saveButtonText}>Save Signature</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
    paddingTop: 50,
  },
  closeButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
  },
  placeholder: {
    width: 34,
  },
  instructionsContainer: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: "white",
  },
  instructionsText: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
  },
  signatureContainer: {
    flex: 1,
    margin: 20,
    backgroundColor: "white",
    borderRadius: 10,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  canvasContainer: {
    flex: 1,
    margin: 20,
    position: "relative",
  },
  canvas: {
    flex: 1,
  },
  signatureLine: {
    position: "absolute",
    bottom: 50,
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: "#ddd",
  },
  placeholderText: {
    position: "absolute",
    bottom: 20,
    left: 0,
    right: 0,
    textAlign: "center",
    color: "#999",
    fontSize: 16,
    fontStyle: "italic",
  },
  actionsContainer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: "white",
    justifyContent: "space-between",
    alignItems: "center",
  },
  clearButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    backgroundColor: "white",
  },
  clearButtonText: {
    marginLeft: 8,
    fontSize: 16,
    color: "#666",
  },
  saveButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 12,
    backgroundColor: "#4CAF50",
    borderRadius: 8,
  },
  saveButtonDisabled: {
    backgroundColor: "#ccc",
  },
  saveButtonText: {
    marginLeft: 8,
    fontSize: 16,
    color: "white",
    fontWeight: "600",
  },
});

export default SignatureModal;
