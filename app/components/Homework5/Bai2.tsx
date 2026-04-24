import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function Bai2() {
  return (
    <View style={styles.container}>
      <View style={styles.box1} />
      <View style={styles.box2} />
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'azure',
    },
    box1: {
        flexBasis: 100,
        height : 100,
        backgroundColor: 'blue',
        flexGrow: 1,
    },
    box2: {
        width: 100,
        height: 100,
        backgroundColor: 'orange',
    }
})