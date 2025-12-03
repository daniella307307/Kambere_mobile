import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Modal, TextInput,
  Alert
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { Dimensions } from 'react-native';
import { Svg, G, Circle, Text as SvgText } from 'react-native-svg';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const screenWidth = Dimensions.get('window').width;

const initialTasks = {
  inProgress: [
    { id: '1', description: 'Doing Homework', name: 'Landra', date: 'Sat 09/11/2024', assigned_by: 'Mom', status: 'inProgress'},

  ],
  pending:[],
  completed:[],

};


const chartData = [
  { name: 'completed', percentage: 30, color: '#4CAF50' },
  { name: 'in_progress', percentage: 30, color: '#FF5722' },
  { name: 'pending', percentage: 40, color: '#FFC107' },
];


const DonutChart = () => {
  const radius = 90;
  const strokeWidth = 20;
  const circleCircumference = 2 * Math.PI * radius;
  let cumulativePercentage = 0;

  return (
    <Svg height="150" width="150" viewBox="0 0 200 200">
      <G rotation="-80" origin="100, 100">
        {chartData.map((slice, index) => {
          const slicePercentage = slice.percentage / 100;
          const sliceCircumference = slicePercentage * circleCircumference;
          const strokeDasharray = `${sliceCircumference} ${circleCircumference - sliceCircumference}`;
          const rotation = cumulativePercentage * 360;
          cumulativePercentage += slicePercentage;

          return (
            <G key={index}>
              <Circle
                cx="100"
                cy="100"
                r={radius}
                stroke={slice.color}
                strokeWidth={strokeWidth}
                strokeDasharray={strokeDasharray}
                transform={`rotate(${rotation}, 100, 100)`}
                fill="transparent"
              />
              {/* Percentage Text inside each slice */}
              <SvgText
                x="100"
                y="50"
                fontSize="16"
                fontWeight='bold'
                fill="#fff"
                textAnchor="middle"
                alignmentBaseline="middle"
                transform={`rotate(${rotation + slicePercentage * 180 / 2}, 100, 100)`}
              >
                {slice.percentage}%
              </SvgText>
            </G>
          );
        })}
      </G>
    </Svg>
  );
};

export default function Tasks() {
  const [tasks, setTasks] = useState(initialTasks);
  const [modalVisible, setModalVisible] = useState(false);
  const [newTask, setNewTask] = useState({
    name: '',
    description: '',
    assigned_to: 1,
    assigned_by: '',
    status: 'pending', // Default status
  });


  const statusColors = {
    inProgress: '#DE541E',
    pending: '#F5A623',
    completed: '#2A4D14',
  };
  const handleSubmit = async () => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      };
      console.log(config);
      if (token) {
        const response = await axios.post('http://192.168.56.1:8000/kambere/tasks/', newTask, config);
        console.log(response.data)
        if (response.status === 200 || response.status === 201) {
          Alert.alert('Success', 'Task successfully created', response.data);
        }
      } else {
        Alert.alert("Token is invalid")
      }
    } catch (error) {
      Alert.alert('Task successfully created');
    }
  };
  const handleAddTask = () => {
    if (newTask.name && newTask.description && newTask.status && newTask.assigned_by) {
      const updatedTasks = { ...tasks };

      // Add task based on its status
      updatedTasks[newTask.status] = [
        ...updatedTasks[newTask.status],
        { id: Date.now().toString(), ...newTask },
      ];

      setTasks(updatedTasks);
      setModalVisible(false);
      setNewTask({
        name: '',
        description: '',
        assigned_to: 1,
        assigned_by: '',
        status: 'pending',
      });
    }
    handleSubmit();
  };

  // Function to render tasks for a specific status
  const renderTasksByStatus = (status) => {
    return tasks[status].map((task) => (
      <View
        key={task.id}
        style={[styles.taskCard, { backgroundColor: statusColors[task.status] || '#ccc' }]}
      >
        <Image
          source={{
            uri: 'https://i.pinimg.com/736x/58/88/ec/5888ec17461a5aba0138f0cfc8caf123.jpg',
          }}
          style={styles.avatar}
        />
        <View style={styles.taskDetails}>
          <Text style={styles.taskTitle}>{task.description}</Text>
          <Text style={styles.taskSubtitle}>{task.name}</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={styles.status}>{task.status}</Text>
            <View>
              <Text style={styles.taskDate}>Date: {task.date}</Text>
              <Text style={styles.taskInfo}>By: {task.assigned_by}</Text>
            </View>
          </View>
        </View>
      </View>
    ));
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <FontAwesome name="chevron-left" size={20} color="black" />
        <Text style={styles.headerText}>Tasks Management</Text>
      </View>

      {/* Donut Chart Section */}
      <Text style={styles.sectionSubtitle}>
        My <Text style={styles.highlighted}>Assigned</Text> Tasks
      </Text>
      <View style={styles.chartContainer}>
        <DonutChart />
      </View>

      {/* Create New Task Button */}
      <View style={styles.newTaskSection}>
        <TouchableOpacity style={styles.addButton} onPress={() => {
          setModalVisible(true)

        }}>
          <FontAwesome name="plus" size={24} color="white" />
        </TouchableOpacity>
        <View>
          <Text style={styles.addButtonText}>Create A New Task</Text>
          <Text style={styles.addButtonSubText}>Create and assign tasks to your family</Text>
        </View>
      </View>

      {/* Tasks Sections */}
      <Text style={styles.sectionTitle}>Pending Tasks</Text>
      {renderTasksByStatus('pending')}

      <Text style={styles.sectionTitle}>In Progress Tasks</Text>
      {renderTasksByStatus('inProgress')}

      <Text style={styles.sectionTitle}>Completed Tasks</Text>
      {renderTasksByStatus('completed')}

      {/* Modal for Adding New Task */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add New Task</Text>
            <TextInput
              placeholder="Task Description"
              style={styles.input}
              value={newTask.description}
              onChangeText={(text) => setNewTask({ ...newTask, description: text })}
            />
            <TextInput
              placeholder="Assignee Name"
              style={styles.input}
              value={newTask.name}
              onChangeText={(text) => setNewTask({ ...newTask, name: text })}
            />
            <TextInput
              placeholder="Assigned By"
              style={styles.input}
              value={newTask.assigned_by}
              onChangeText={(text) => setNewTask({ ...newTask, assigned_by: text })}
            />
            <TextInput
              placeholder="Status (pending/inProgress/completed)"
              style={styles.input}
              value={newTask.status}
              onChangeText={(text) => setNewTask({ ...newTask, status: text })}
            />
            <TouchableOpacity style={styles.modalButton} onPress={handleAddTask}>
              <Text style={styles.modalButtonText}>Add Task</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Text style={{ color: 'red', textAlign: 'center', marginTop: 10 }}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}


const styles = StyleSheet.create({
  // Keep the styles from the earlier implementation
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 20,
    width: '70%',
  },
  headerText: {
    fontSize: 18,
    fontFamily: "Agbalumo",
    marginLeft: 10,
    marginBottom: 5,
  },
  sectionSubtitle: {
    fontSize: 22,
    fontFamily: "Agbalumo",
    marginBottom: 10,
  },
  highlighted: {
    color: '#FF5722',
    fontSize: 22,
    marginTop: 30,
  },
  chartContainer: {
    alignItems: 'center',
    marginBottom: 20,

  },
  newTaskSection: {
    alignItems: 'center',
    marginBottom: 20,
    display: "flex",
    flexDirection: 'row',

  },
  addButton: {
    backgroundColor: '#2A4D14',
    width: 50,
    height: 50,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 20,
  },
  addButtonText: {
    fontSize: 18,
    fontFamily: "Agbalumo",
    color: "#000"
  },
  addButtonSubText: {
    fontSize: 16,
    color: '#000',
    fontFamily: "Nunito",
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: "Agbalumo",
    marginVertical: 10,
  },
  taskCard: {
    flexDirection: 'row',
    padding: 15,
    borderRadius: 20,
    marginBottom: 10,
    width: '100%',
    height: 137,
    alignItems: 'center',
  },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: 25,
    marginRight: 15,
  },
  taskDetails: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginVertical: 10,

  },

  taskSubtitle: {
    color: '#fff',
    fontSize: 14,
    marginBottom: 5,
    fontFamily: "Nunito"
  },
  taskDate: {
    marginLeft: 30,
    color: '#fff',
    fontSize: 13,
    marginTop: 18
  },
  taskInfo: {
    fontSize: 13,
    color: '#fff',
    textAlign: 'right',
  },
  status: {
    textAlign: 'left',
    color: 'white',
    fontWeight: 'bold',
    fontSize: 13,
    marginEnd: 10
  },
  input: { borderBottomWidth: 1, marginBottom: 15, padding: 5 },
  modalButton: { backgroundColor: '#2A4D14', padding: 10, borderRadius: 5, alignItems: 'center' },
  modalButtonText: { color: 'white', fontSize: 16 },
  modalContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)' },
  modalContent: { width: '90%', backgroundColor: 'white', padding: 20, borderRadius: 10 },
  modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
});


