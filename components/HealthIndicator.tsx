import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { HealthRating } from '../services/nutrition';

interface HealthIndicatorProps {
    rating: HealthRating;
}

export const HealthIndicator: React.FC<HealthIndicatorProps> = ({ rating }) => {
    const getColors = () => {
        switch (rating) {
            case 'good':
                return { bg: '#E8F5E9', text: '#2E7D32', border: '#C8E6C9' }; // Green
            case 'okay':
                return { bg: '#FFF3E0', text: '#EF6C00', border: '#FFE0B2' }; // Orange/Yellow
            case 'bad':
                return { bg: '#FFEBEE', text: '#C62828', border: '#FFCDD2' }; // Red
            default:
                return { bg: '#F5F5F5', text: '#757575', border: '#E0E0E0' };
        }
    };

    const colors = getColors();
    const label = rating === 'good' ? 'Healthy Choice' : rating === 'okay' ? 'Moderate' : 'Not Recommended';

    return (
        <View style={[styles.container, { backgroundColor: colors.bg, borderColor: colors.border }]}>
            <View style={[styles.dot, { backgroundColor: colors.text }]} />
            <Text style={[styles.text, { color: colors.text }]}>{label}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 12,
        borderWidth: 1,
        alignSelf: 'flex-start',
        marginBottom: 16,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 8,
    },
    text: {
        fontSize: 14,
        fontWeight: '700',
        textTransform: 'uppercase',
    },
});
