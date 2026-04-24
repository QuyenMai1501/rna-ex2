import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function Bai2() {
  return (
    <View style={styles.container}>
        <View style={styles.view1} />
        <View style={styles.view2} />
        <View style={styles.view3} />
        <View style={styles.view4} />
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'azure',
    },
    view1: {
        flex: 1,
        backgroundColor: 'red',
    },
    view2: {
        flex: 2,
        backgroundColor: 'blue',
    },
    view3: {
        flex: 1,
        backgroundColor: 'green',
    },
    view4: {
        flex: 3,
        backgroundColor: 'yellow',
    },
})