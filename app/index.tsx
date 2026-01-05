import { GoalSelector } from '@/components/GoalSelector';
import { MealInput } from '@/components/MealInput';
import { NutritionCard } from '@/components/NutritionCard';
import { Goal, identifyFoodFromImage, NutritionData, rateFood, searchFood } from '@/services/nutrition';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
    const [goal, setGoal] = useState<Goal>('maintain');
    const [loading, setLoading] = useState(false);
    const [nutrition, setNutrition] = useState<NutritionData | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleSearch = async (query: string) => {
        setLoading(true);
        setError(null);
        setNutrition(null);

        try {
            const data = await searchFood(query);
            if (data) {
                setNutrition(data);
            } else {
                setError("We couldn't find that meal. Try 'Chicken', 'Pizza', or 'Salad'.");
            }
        } catch (e) {
            setError("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleImageSelection = async (uri: string) => {
        setLoading(true);
        setError(null);

        try {
            const detectedFood = await identifyFoodFromImage(uri);
            // Automatically search for the detected food
            await handleSearch(detectedFood);
        } catch (e) {
            setError("Failed to analyze image.");
            setLoading(false);
        }
    };

    const rating = nutrition ? rateFood(nutrition, goal) : 'okay';

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardAvoid}
            >
                <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
                    <View style={styles.header}>
                        <Text style={styles.appTitle}>NutriHorizon</Text>
                        <Text style={styles.subtitle}>Know what you eat.</Text>
                    </View>

                    <GoalSelector selectedGoal={goal} onSelectGoal={setGoal} />

                    <MealInput onSearch={handleSearch} isLoading={loading} onImageSelected={handleImageSelection} />

                    {error && (
                        <View style={styles.errorContainer}>
                            <Text style={styles.errorText}>{error}</Text>
                        </View>
                    )}

                    {nutrition && (
                        <View style={styles.resultContainer}>
                            <Text style={styles.sectionTitle}>Result</Text>
                            <NutritionCard data={nutrition} rating={rating} />
                        </View>
                    )}

                    {!nutrition && !loading && !error && (
                        <View style={styles.emptyState}>
                            <Text style={styles.emptyStateText}>Try searching for "Grilled Chicken"</Text>
                        </View>
                    )}

                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000000', // Deep Black/Charcoal
    },
    keyboardAvoid: {
        flex: 1,
    },
    scrollContent: {
        padding: 24,
        paddingBottom: 40,
    },
    header: {
        marginTop: 20,
        marginBottom: 30,
    },
    appTitle: {
        fontSize: 34,
        fontWeight: '800',
        color: '#FFFFFF',
        letterSpacing: -1,
    },
    subtitle: {
        fontSize: 18,
        color: '#8E8E93',
        marginTop: 4,
        fontWeight: '500',
    },
    resultContainer: {
        marginTop: 20,
        width: '100%',
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        marginBottom: 16,
        color: '#FFFFFF',
    },
    errorContainer: {
        padding: 16,
        backgroundColor: 'rgba(255, 69, 58, 0.15)', // Transparent red
        borderRadius: 12,
        marginTop: 20,
    },
    errorText: {
        color: '#FF453A',
        fontSize: 16,
        textAlign: 'center',
        fontWeight: '600',
    },
    emptyState: {
        marginTop: 40,
        alignItems: 'center',
    },
    emptyStateText: {
        color: '#48484A',
        fontSize: 16,
        fontWeight: '500'
    }
});
