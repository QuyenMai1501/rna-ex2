import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const FlexDirections = () => {
  const [index, setIndex] = useState(0);

  type FlexDirection = 'row' | 'row-reverse' | 'column' | 'column-reverse';

  const configurations: {direction: FlexDirection; order: string; label: string}[] = [
    { 
      direction: 'row', 
      order: '1 → 2 → 3',
      label: 'row'
    },
    { 
      direction: 'row-reverse', 
      order: '3 → 2 → 1',
      label: 'row-reverse'
    },
    { 
      direction: 'column', 
      order: '1 → 2 → 3',
      label: 'column'
    },
    { 
      direction: 'column-reverse', 
      order: '3 → 2 → 1',
      label: 'column-reverse'
    },
  ];

  const current = configurations[index];

  const changeDirection = () => {
    setIndex((prev) => (prev + 1) % 4);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>FlexDirection</Text>

        {/* Thông tin hiện tại */}
        <Text style={styles.currentInfo}>
          flexDirection: <Text style={styles.highlight}>{current.label}</Text>
        </Text>
        <Text style={styles.orderInfo}>
          Thứ tự hiển thị: {current.order}
        </Text>

        {/* Container chính - CHỈ CÓ 1 */}
        <View style={styles.demoBox}>
          <View style={[styles.flexContainer, { flexDirection: current.direction }]}>
            <View style={[styles.box, styles.redBox]}>
              <Text style={styles.number}>1</Text>
            </View>
            <View style={[styles.box, styles.greenBox]}>
              <Text style={styles.number}>2</Text>
            </View>
            <View style={[styles.box, styles.blueBox]}>
              <Text style={styles.number}>3</Text>
            </View>
          </View>
        </View>

        {/* Nút đổi */}
        <TouchableOpacity style={styles.button} onPress={changeDirection}>
          <Text style={styles.buttonText}>Đổi flexDirection</Text>
        </TouchableOpacity>

        <Text style={styles.note}>
          Nhấn nút để xem lần lượt 4 trạng thái
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  container: {
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  currentInfo: {
    fontSize: 18,
    marginBottom: 5,
  },
  highlight: {
    fontWeight: 'bold',
    color: '#e91e63',
  },
  orderInfo: {
    fontSize: 16,
    color: '#555',
    marginBottom: 25,
  },
  demoBox: {
    width: '100%',
    maxWidth: 340,
    height: 320,
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#333',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  flexContainer: {
    width: 260,
    height: 260,
    borderWidth: 2,
    borderColor: '#666',
    borderStyle: 'dashed',
    backgroundColor: '#fafafa',
    justifyContent: 'center',
    alignItems: 'center',
  },
  box: {
    width: 80,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#222',
  },
  redBox: {
    backgroundColor: '#f44336',
  },
  greenBox: {
    backgroundColor: '#4caf50',
  },
  blueBox: {
    backgroundColor: '#2196f3',
  },
  number: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#212121',
    paddingVertical: 16,
    paddingHorizontal: 50,
    borderRadius: 10,
    width: '85%',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  note: {
    marginTop: 20,
    color: '#777',
    fontSize: 14,
  },
});

export default FlexDirections;