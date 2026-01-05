import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Goal } from '../services/nutrition';

interface GoalSelectorProps {
    selectedGoal: Goal;
    onSelectGoal: (goal: Goal) => void;
}

export const GoalSelector: React.FC<GoalSelectorProps> = ({ selectedGoal, onSelectGoal }) => {
    const goals: { id: Goal; label: string }[] = [
        { id: 'lose_weight', label: 'Lose Weight' },
        { id: 'build_muscle', label: 'Muscle' },
        { id: 'gain_weight', label: 'Gain Weight' },
        { id: 'maintain', label: 'Maintain' },
    ];

    return (
        <View style={styles.wrapper}>
            <Text style={styles.label}>YOUR GOAL</Text>
            <View style={styles.container}>
                {goals.map((goal) => (
                    <TouchableOpacity
                        key={goal.id}
                        style={[
                            styles.option,
                            selectedGoal === goal.id && styles.selectedOption,
                        ]}
                        onPress={() => onSelectGoal(goal.id)}
                        activeOpacity={0.8}
                    >
                        <Text
                            style={[
                                styles.optionText,
                                selectedGoal === goal.id && styles.selectedOptionText,
                            ]}
                            numberOfLines={1}
                        >
                            {goal.label}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    wrapper: {
        marginBottom: 24,
        width: '100%',
    },
    label: {
        fontSize: 12,
        color: '#8E8E93',
        marginBottom: 10,
        fontWeight: '700',
        letterSpacing: 1,
        textTransform: 'uppercase',
    },
    container: {
        flexDirection: 'row',
        backgroundColor: '#2C2C2E', // Dark Grey (System Fill Dark)
        borderRadius: 14,
        padding: 4,
        height: 54,
    },
    option: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 12,
        paddingHorizontal: 2,
    },
    selectedOption: {
        backgroundColor: '#3A3A3C', // Lighter Grey for selection
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 3,
    },
    optionText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#AEAQB2',
        textAlign: 'center',
    },
    selectedOptionText: {
        color: '#FFFFFF',
        fontWeight: '700',
    },
});
