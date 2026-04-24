import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function Bai2() {
  return (
    <View style={styles.container}>
      <View style={styles.box1} />
      <View style={styles.box2} />
      <View style={styles.box3} />
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'azure',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    box1: {
        width: 80,
        height: 80,
        backgroundColor: 'red',
    },
    box2: {
        width: 80,
        height: 80,
        backgroundColor: 'green',
    },
    box3: {
        width: 80,
        height: 80,
        backgroundColor: 'blue',
    },
})