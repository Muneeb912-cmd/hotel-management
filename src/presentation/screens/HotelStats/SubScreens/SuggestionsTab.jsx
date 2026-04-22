import React from "react";
import { View, ScrollView, StyleSheet, FlatList } from "react-native";
import { Card, Text,Divider } from "react-native-paper";

const SuggestionsTab = () => {
  // Dummy data with names and timestamps
  const suggestions = [
    { 
      id: "1", 
      name: "John Doe", 
      suggestion: "Improve room lighting.", 
      timestamp: "2024-11-28 14:32" 
    },
    { 
      id: "2", 
      name: "Jane Smith", 
      suggestion: "Add more vegetarian options in the menu.", 
      timestamp: "2024-11-27 09:10" 
    },
    { 
      id: "3", 
      name: "Alice Brown", 
      suggestion: "Provide complimentary toiletries.", 
      timestamp: "2024-11-26 17:45" 
    },
    { 
      id: "4", 
      name: "Bob Johnson", 
      suggestion: "Increase parking space availability.", 
      timestamp: "2024-11-25 20:30" 
    },
    { 
      id: "5", 
      name: "Mary Lee", 
      suggestion: "Install a swimming pool.", 
      timestamp: "2024-11-24 11:00" 
    },
    { 
      id: "6", 
      name: "Steve Martin", 
      suggestion: "Offer free airport shuttle service.", 
      timestamp: "2024-11-23 08:15" 
    },
    { 
      id: "7", 
      name: "Steve Martin", 
      suggestion: "Offer free airport shuttle service.", 
      timestamp: "2024-11-23 08:15" 
    },
    { 
      id: "8", 
      name: "Steve Martin", 
      suggestion: "Offer free airport shuttle service.", 
      timestamp: "2024-11-23 08:15" 
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Customer Suggestions</Text>
      <Divider style={{height:2,marginVertical:5}}/>
      <FlatList
        data={suggestions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <Card.Content>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.timestamp}>{item.timestamp}</Text>
              <Text style={styles.suggestionText}>Suggestion: "{item.suggestion}"</Text>
            </Card.Content>
          </Card>
        )}
      />
    </View>
  );
};

export default SuggestionsTab;

const styles = StyleSheet.create({
  container: { flex: 1,padding:20 },
  tabContainer: { padding: 20 },
  heading: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  card: {
    marginBottom: 10,
    padding: 10,
    elevation: 2,
    borderRadius: 8,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
  },
  timestamp: {
    fontSize: 12,
    marginBottom: 5,
  },
  suggestionText: {
    fontSize: 14,
  },
});
