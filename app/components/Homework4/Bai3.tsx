import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function Bai3() {
  return (
    <View style={styles.container}>
      <View style={[styles.boxFirst, { backgroundColor: 'red' }]} />
      <View style={[styles.box, { backgroundColor: 'blue' }]} />
      <View style={[styles.box, { backgroundColor: 'green' }]} />
      <View style={[styles.box, { backgroundColor: 'yellow' }]} />
      <View style={[styles.box, { backgroundColor: 'purple' }]} />
      <View style={[styles.box, { backgroundColor: 'orange' }]} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    alignContent: 'space-around',
  },
  box: {
    width: 120,
    height: 100,
  },
  boxFirst: {
    width: 120,
    height: 250,
  },
})