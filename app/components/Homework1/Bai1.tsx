import { StyleSheet, Text, View } from "react-native";
import React from "react";

export default function Bai1() {
  return (
    <View style={styles.container}>
      <View style={styles.view1} />
      <View style={styles.view2} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "azure",
  },
  view1: {
    flex: 3,
    backgroundColor: "red",
  },
  view2: {
    flex: 1,
    backgroundColor: "blue",
  },
});
