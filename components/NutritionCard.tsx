import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { HealthRating, NutritionData } from '../services/nutrition';
import { HealthIndicator } from './HealthIndicator';

interface NutritionCardProps {
    data: NutritionData;
    rating: HealthRating;
}

const MacroBar = ({ value, label, total, color }: { value: number; label: string; total: number; color: string }) => {
    const percentage = Math.min((value / total) * 100, 100);
    return (
        <View style={styles.macroRow}>
            <View style={styles.macroLabelContainer}>
                <Text style={styles.macroLabel}>{label}</Text>
                <Text style={styles.macroValueText}>{value}g</Text>
            </View>
            <View style={styles.barBackground}>
                <View style={[styles.barFill, { width: `${percentage}%`, backgroundColor: color }]} />
            </View>
        </View>
    );
};

export const NutritionCard: React.FC<NutritionCardProps> = ({ data, rating }) => {
    return (
        <Animated.View
            entering={FadeInDown.delay(100).springify()}
            style={styles.card}
        >
            <View style={styles.header}>
                <View style={styles.headerTop}>
                    <Text style={styles.name}>{data.name}</Text>
                    <HealthIndicator rating={rating} />
                </View>
                <View style={styles.calContainer}>
                    <Text style={styles.calories}>{data.calories}</Text>
                    <Text style={styles.calLabel}>KCAL</Text>
                </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.macrosContainer}>
                <MacroBar value={data.protein} label="Protein" total={50} color="#007AFF" />
                <MacroBar value={data.carbs} label="Carbs" total={100} color="#FF9500" />
                <MacroBar value={data.fat} label="Fat" total={40} color="#FF3B30" />
            </View>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#1C1C1E', // Dark Card
        borderRadius: 28,
        padding: 24,
        width: '100%',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.3,
        shadowRadius: 24,
        elevation: 8,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)'
    },
    header: {
        marginBottom: 20,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 6,
    },
    name: {
        fontSize: 24,
        fontWeight: '800',
        color: '#FFFFFF',
        flex: 1,
        marginRight: 12,
        letterSpacing: -0.5,
    },
    calContainer: {
        flexDirection: 'row',
        alignItems: 'baseline',
    },
    calories: {
        fontSize: 36,
        fontWeight: '900',
        color: '#FFFFFF',
        letterSpacing: -1,
    },
    calLabel: {
        fontSize: 14,
        fontWeight: '700',
        color: '#8E8E93',
        marginLeft: 6,
    },
    divider: {
        height: 1,
        backgroundColor: '#2C2C2E',
        marginBottom: 24,
    },
    macrosContainer: {
        gap: 16,
    },
    macroRow: {
        width: '100%',
    },
    macroLabelContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 6,
    },
    macroLabel: {
        fontSize: 15,
        fontWeight: '600',
        color: '#D1D1D6',
    },
    macroValueText: {
        fontSize: 15,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    barBackground: {
        height: 8,
        backgroundColor: '#2C2C2E',
        borderRadius: 4,
        overflow: 'hidden',
    },
    barFill: {
        height: '100%',
        borderRadius: 4,
    },
});
