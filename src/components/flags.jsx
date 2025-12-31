import { StyleSheet, Text, View, Pressable } from 'react-native';
import React from 'react';

export default function Flags({ onItemPressed }) {
    const rates = {
        USD: 0.011, EUR: 0.0095, RUS: 0.89,
        UK: 0.0082, UAE: 0.041, CN: 0.078,
        SK: 16.04, NK: 10.02, CAD: 0.015
    };

    return (
        <View style={styles.container}>
            {Object.keys(rates).map((currency) => (
                <Pressable 
                    key={currency} 
                    style={styles.card}
                    onPress={() => onItemPressed(rates[currency])}
                >
                    <Text style={styles.countryName}>{currency}</Text>
                </Pressable>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        padding: 10,
    },
    card: {
        backgroundColor: '#ffffff20',
        margin: 6,
        paddingHorizontal: 15,
        paddingVertical: 15,
        borderRadius: 8,
        minWidth: 90,
        alignItems: 'center',
    },
    countryName: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '600',
    }
});