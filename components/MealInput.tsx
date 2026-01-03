import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ActivityIndicator, StyleSheet, TextInput, View } from 'react-native';

interface MealInputProps {
    onSearch: (query: string) => void;
    isLoading?: boolean;
}

export const MealInput: React.FC<MealInputProps> = ({ onSearch, isLoading }) => {
    const [text, setText] = useState('');

    const handleSearch = () => {
        if (text.trim().length > 0) {
            onSearch(text);
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.inputContainer}>
                <Ionicons name="search" size={24} color="#A0A0A0" style={styles.icon} />
                <TextInput
                    style={styles.input}
                    placeholder="What are you eating?"
                    placeholderTextColor="#A0A0A0"
                    value={text}
                    onChangeText={setText}
                    onSubmitEditing={handleSearch}
                    returnKeyType="search"
                />
                {isLoading && (
                    <ActivityIndicator size="small" color="#007AFF" style={styles.loader} />
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginVertical: 16,
        width: '100%',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        paddingHorizontal: 20,
        height: 64,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.08,
        shadowRadius: 16,
        elevation: 6,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.02)'
    },
    icon: {
        marginRight: 12,
    },
    input: {
        flex: 1,
        fontSize: 17,
        color: '#1C1C1E',
        fontWeight: '600',
    },
    loader: {
        marginLeft: 10,
    },
});
