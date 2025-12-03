import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const StepIndicator = ({ currentStep, totalSteps }) => {
  return (
    <View style={styles.stepIndicatorContainer}>
      {Array.from({ length: totalSteps }).map((_, index) => {
        const stepNumber = index + 1;
        const isActive = stepNumber === currentStep;
        const isCompleted = stepNumber < currentStep;

        return (
          <React.Fragment key={index}>
            {/* Step Circle */}
            <View style={styles.stepcircleContainer}>
              <View
                style={[
                  styles.stepCircle,
                  isActive && styles.activeStep,
                  isCompleted && styles.completedStep,
                ]}
              >
                <Text
                  style={[
                    styles.stepNumber,
                    (isActive || isCompleted) && styles.activeStepText,
                  ]}
                >
                  {stepNumber}
                </Text>
              </View>
            </View>
            {stepNumber < totalSteps && (
              <View
                style={[
                  styles.stepLine,
                  isCompleted && styles.completedLine,
                ]}
              />
            )}
          </React.Fragment>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  stepIndicatorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    marginLeft:35
  },
  stepcircleContainer: {
    width: 30,
    height: 30,
    borderRadius: 25,
    backgroundColor: '#fff',
    borderWidth: 3,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  stepCircle: {
    width: 30,
    height: 30,
    borderRadius: 20,
    backgroundColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: 'rgba(0, 0, 0, 0.1)', 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  activeStep: {
    backgroundColor: '#2A4D14',
    shadowColor: 'rgba(0, 255, 0, 0.6)',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    borderWidth: 1,
    borderColor: '#4CAF50',
  },
  completedStep: {
    backgroundColor: '#2A4D14', 
    borderColor: '#2A4D14',
    borderWidth: 3,
  },
  stepNumber: {
    fontSize: 16,
    color: '#000', // Text is always black for all steps
    fontWeight: 'bold',
  },
  activeStepText: {
    borderBlockColor: '#FFF', 
    color:'#fff'
  },
  stepLine: {
    width: 50,
    height: 2,
    backgroundColor: '#ccc', // Default line color
  },
  completedLine: {
    backgroundColor: '#4CAF50',
  },
});


export default StepIndicator;
