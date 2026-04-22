import React from "react";
import {
  ScrollView,
  Dimensions,
  StyleSheet,
  View,
  FlatList,
} from "react-native";
import { Text, DataTable } from "react-native-paper";
import { LineChart } from "react-native-chart-kit";

const StatsTab = () => {
  const statsGraphData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May"],
    datasets: [
      {
        data: [120, 200, 150, 300, 250],
        color: () => "#FF6384",
        label: "Revenue",
      },
      {
        data: [80, 150, 180, 250, 200],
        color: () => "#36A2EB",
        label: "Occupancy",
      },
      {
        data: [70, 100, 120, 150, 170],
        color: () => "#FFCE56",
        label: "Satisfaction",
      },
    ],
  };

  const tableData = [
    {
      month: "Jan",
      revenue: 120,
      occupancy: 80,
      satisfaction: 70,
      prediction: "Growth expected",
    },
    {
      month: "Feb",
      revenue: 200,
      occupancy: 150,
      satisfaction: 100,
      prediction: "Stable growth",
    },
    {
      month: "Mar",
      revenue: 150,
      occupancy: 180,
      satisfaction: 120,
      prediction: "Slight increase",
    },
    {
      month: "Apr",
      revenue: 300,
      occupancy: 250,
      satisfaction: 150,
      prediction: "High increase",
    },
    {
      month: "May",
      revenue: 250,
      occupancy: 200,
      satisfaction: 170,
      prediction: "Moderate growth",
    },
  ];

  return (
    <ScrollView contentContainerStyle={styles.tabContainer}>
      <Text style={styles.heading}>Hotel Growth & Services</Text>

      {/* Graph Section */}
      <View
        style={{
          borderColor: "gray",
          borderWidth: 2,
          borderRadius: 8,
          padding: 10,
        }}
      >
        <LineChart
          data={{
            labels: statsGraphData.labels,
            datasets: statsGraphData.datasets.map((dataset) => ({
              data: dataset.data,
              color: dataset.color, // Line color for each dataset
            })),
            legend: statsGraphData.datasets.map((dataset) => dataset.label),
          }}
          width={Dimensions.get("window").width - 60}
          height={220}
          chartConfig={{
            backgroundColor: "#ffffff",
            decimalPlaces: 1,
            color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
            labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
          }}
          style={styles.chart}
          bezier
        />
      </View>

      {/* Table Section */}
      <Text style={[styles.heading, { marginTop: 20 }]}>Statistics Table</Text>
      <DataTable>
        <DataTable.Header>
          <DataTable.Title>Month</DataTable.Title>
          <DataTable.Title numeric>Revenue ($)</DataTable.Title>
          <DataTable.Title numeric>Occupancy (%)</DataTable.Title>
          <DataTable.Title numeric>Satisfaction (%)</DataTable.Title>
          <DataTable.Title>Prediction</DataTable.Title>
        </DataTable.Header>

        {tableData.map((item, index) => (
          <DataTable.Row key={index}>
            <DataTable.Cell>{item.month}</DataTable.Cell>
            <DataTable.Cell numeric>{item.revenue}</DataTable.Cell>
            <DataTable.Cell numeric>{item.occupancy}</DataTable.Cell>
            <DataTable.Cell numeric>{item.satisfaction}</DataTable.Cell>
            <DataTable.Cell>{item.prediction}</DataTable.Cell>
          </DataTable.Row>
        ))}
      </DataTable>
    </ScrollView>
  );
};

export default StatsTab;

const styles = StyleSheet.create({
  container: { flex: 1 },
  tabContainer: { padding: 20 },
  heading: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  chart: { borderRadius: 8 },
  tabBar: {},
  indicator: { backgroundColor: "#ffffff" },
});
