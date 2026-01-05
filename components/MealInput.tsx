import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';

interface MealInputProps {
    onSearch: (query: string) => void;
    isLoading?: boolean;
    onImageSelected?: (uri: string) => void;
}

export const MealInput: React.FC<MealInputProps> = ({ onSearch, isLoading, onImageSelected }) => {
    const [text, setText] = useState('');

    const handleSearch = () => {
        if (text.trim().length > 0) {
            onSearch(text);
        }
    };

    const handleCamera = async () => {
        const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (permissionResult.granted === false) {
            Alert.alert("Permission Required", "You need to allow access to your photos to use this feature.");
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            aspect: [4, 3],
            quality: 0.5,
        });

        if (!result.canceled && result.assets && result.assets.length > 0 && onImageSelected) {
            onImageSelected(result.assets[0].uri);
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.inputContainer}>
                <Ionicons name="search" size={20} color="#8E8E93" style={styles.icon} />
                <TextInput
                    style={styles.input}
                    placeholder="What did you eat?"
                    placeholderTextColor="#636366"
                    value={text}
                    onChangeText={setText}
                    onSubmitEditing={handleSearch}
                    returnKeyType="search"
                />
                {isLoading ? (
                    <ActivityIndicator size="small" color="#0A84FF" style={styles.loader} />
                ) : (
                    <View style={styles.actions}>
                        <TouchableOpacity onPress={handleCamera} style={styles.iconButton}>
                            <Ionicons name="camera-outline" size={24} color="#0A84FF" />
                        </TouchableOpacity>
                        {text.length > 0 && (
                            <TouchableOpacity onPress={handleSearch} style={styles.iconButton}>
                                <Ionicons name="arrow-forward-circle" size={28} color="#0A84FF" />
                            </TouchableOpacity>
                        )}
                    </View>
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
        backgroundColor: '#1C1C1E', // Dark Card
        borderRadius: 20,
        paddingHorizontal: 20,
        height: 64,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.2,
        shadowRadius: 16,
        elevation: 6,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)'
    },
    icon: {
        marginRight: 12,
        color: '#8E8E93',
    },
    input: {
        flex: 1,
        fontSize: 17,
        color: '#FFFFFF',
        fontWeight: '600',
    },
    loader: {
        marginLeft: 10,
    },
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    iconButton: {
        padding: 4,
    }
});
