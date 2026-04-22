import React from "react";
import {
  View,
  ScrollView,
  StyleSheet,
  Dimensions,
  FlatList,
} from "react-native";
import { LineChart } from "react-native-chart-kit";
import { Card, Text,Divider } from "react-native-paper";
import HotelRating from "../../../components/HotelRating";


const ReviewsTab = () => {
  const ratingData = {
    labels: ["John", "Jane", "Alice", "Mark", "Sophia", "Tom"],
    datasets: [{ data: [4.5, 3.8, 5.0, 4.0, 4.7, 3.9] }],
  };

  const reviews = [
    {
      id: "1",
      name: "Tom",
      date: "2024-11-29",
      rating: 3.9,
      comment: "Average service.",
    },
    {
      id: "2",
      name: "Sophia",
      date: "2024-11-28",
      rating: 4.7,
      comment: "Great experience!",
    },
    {
      id: "3",
      name: "Mark",
      date: "2024-11-27",
      rating: 4.0,
      comment: "Good but can improve.",
    },
    {
      id: "4",
      name: "Alice",
      date: "2024-11-26",
      rating: 5.0,
      comment: "Absolutely perfect!",
    },
    {
      id: "5",
      name: "Jane",
      date: "2024-11-25",
      rating: 3.8,
      comment: "Not bad, but expected better.",
    },
    {
      id: "6",
      name: "John",
      date: "2024-11-24",
      rating: 4.5,
      comment: "Very satisfying stay!",
    },
  ];

  // Sort reviews from latest to oldest
  const sortedReviews = reviews.sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  return (
    <View style={styles.tabContainer}>
      <Text style={styles.heading}>Customer Reviews</Text>

      {/* Graph */}
      <View
        style={{
          borderColor: "gray",
          borderWidth: 2,
          borderRadius: 8,
          padding: 10,
          marginBottom: 20,
        }}
      >
        <LineChart
          data={ratingData}
          width={Dimensions.get("window").width - 65}
          height={220}
          chartConfig={{
            decimalPlaces: 1,
            color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
            labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
          }}
          style={styles.chart}
          bezier
        />
      </View>

      {/* Reviews */}
      <Text style={[styles.heading]}>Customer Feedback</Text>
      <Divider style={{height:2,marginVertical:5}}/>
      <FlatList
        data={sortedReviews}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <Card.Content>
              <Text style={styles.reviewName}>{item.name}</Text>
              <Text style={styles.reviewDate}>{item.date}</Text>
              <Text style={styles.reviewComment}>Comment: "{item.comment}"</Text>
              <Text style={styles.reviewRating}>Rating: {item.rating}/5</Text>
              <HotelRating ratingValue={item.rating} isdisabled={true} size={15}/>
            </Card.Content>
          </Card>
        )}
      />
    </View>
  );
};

export default ReviewsTab;

const styles = StyleSheet.create({
  container: { flex: 1 },
  tabContainer: { padding: 20 },
  heading: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  chart: { borderRadius: 8 },
  card: { marginBottom: 15, elevation: 2 },
  reviewName: { fontSize: 18, fontWeight: "bold" },
  reviewDate: { fontSize: 12, color: "gray", marginBottom: 5 },
  reviewComment: { fontSize: 14, marginBottom: 5 },
  reviewRating: { fontSize: 14, fontWeight: "bold" },
});
