import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Earnings() {
    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>Earnings</Text>
            <Text style={styles.subtitle}>Coming soon...</Text>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#181511',
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        color: '#ffffff',
        fontSize: 24,
        fontWeight: '800',
    },
    subtitle: {
        color: 'rgba(255, 255, 255, 0.5)',
        fontSize: 14,
        marginTop: 8,
    },
});
