import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const { height } = Dimensions.get('window');

export default function NavigationView() {
    const router = useRouter();

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Map Placeholder */}
            <View style={styles.mapContainer}>
                <View style={styles.mapPlaceholder}>
                    <MaterialCommunityIcons name="map" size={64} color="rgba(255,255,255,0.2)" />
                    <Text style={styles.mapPlaceholderText}>Map View</Text>
                    <Text style={styles.mapPlaceholderSubtext}>
                        Integrate react-native-maps here
                    </Text>
                </View>

                {/* Top Controls */}
                <View style={styles.topControls}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.controlButton}>
                        <MaterialCommunityIcons name="arrow-left" size={24} color="#ffffff" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.controlButton}>
                        <MaterialCommunityIcons name="crosshairs-gps" size={24} color="#f5a524" />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Bottom Sheet */}
            <View style={styles.bottomSheet}>
                {/* Drag Handle */}
                <View style={styles.dragHandle} />

                {/* ETA Card */}
                <View style={styles.etaCard}>
                    <View style={styles.etaContent}>
                        <Text style={styles.etaTime}>12</Text>
                        <Text style={styles.etaLabel}>mins</Text>
                    </View>
                    <View style={styles.etaDivider} />
                    <View style={styles.etaContent}>
                        <Text style={styles.etaDistance}>8.2</Text>
                        <Text style={styles.etaLabel}>km</Text>
                    </View>
                </View>

                {/* Destination Info */}
                <View style={styles.destinationCard}>
                    <MaterialCommunityIcons name="map-marker" size={24} color="#f5a524" />
                    <View style={styles.destinationContent}>
                        <Text style={styles.destinationLabel}>Dropoff Location</Text>
                        <Text style={styles.destinationText}>123 Delivery St, Downtown</Text>
                    </View>
                    <TouchableOpacity style={styles.callButton}>
                        <MaterialCommunityIcons name="phone" size={20} color="#f5a524" />
                    </TouchableOpacity>
                </View>

                {/* Action Buttons */}
                <View style={styles.actionButtons}>
                    <TouchableOpacity
                        style={styles.arriveButton}
                        onPress={() => router.push('/pickup-confirmation')}
                    >
                        <MaterialCommunityIcons name="check-circle" size={20} color="#181511" />
                        <Text style={styles.arriveButtonText}>ARRIVED</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#181511',
    },
    mapContainer: {
        flex: 1,
        position: 'relative',
    },
    mapPlaceholder: {
        flex: 1,
        backgroundColor: '#2a241d',
        alignItems: 'center',
        justifyContent: 'center',
    },
    mapPlaceholderText: {
        color: 'rgba(255, 255, 255, 0.3)',
        fontSize: 18,
        fontWeight: '700',
        marginTop: 16,
    },
    mapPlaceholderSubtext: {
        color: 'rgba(255, 255, 255, 0.2)',
        fontSize: 13,
        marginTop: 4,
    },
    topControls: {
        position: 'absolute',
        top: 20,
        left: 20,
        right: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    controlButton: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#181511',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 4,
    },
    bottomSheet: {
        backgroundColor: '#181511',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingHorizontal: 20,
        paddingBottom: 20,
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: '#393228',
    },
    dragHandle: {
        width: 40,
        height: 4,
        backgroundColor: '#393228',
        borderRadius: 2,
        alignSelf: 'center',
        marginBottom: 20,
    },
    etaCard: {
        flexDirection: 'row',
        backgroundColor: '#f5a524',
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
    },
    etaContent: {
        flex: 1,
        alignItems: 'center',
    },
    etaTime: {
        color: '#181511',
        fontSize: 36,
        fontWeight: '800',
    },
    etaDistance: {
        color: '#181511',
        fontSize: 36,
        fontWeight: '800',
    },
    etaLabel: {
        color: 'rgba(24, 21, 17, 0.7)',
        fontSize: 13,
        fontWeight: '600',
        textTransform: 'uppercase',
        marginTop: 4,
    },
    etaDivider: {
        width: 2,
        backgroundColor: 'rgba(24, 21, 17, 0.2)',
        marginHorizontal: 20,
    },
    destinationCard: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        backgroundColor: '#2a241d',
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#393228',
        marginBottom: 16,
    },
    destinationContent: {
        flex: 1,
    },
    destinationLabel: {
        color: 'rgba(255, 255, 255, 0.5)',
        fontSize: 11,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 4,
    },
    destinationText: {
        color: '#ffffff',
        fontSize: 15,
        fontWeight: '600',
    },
    callButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(245, 165, 36, 0.1)',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'rgba(245, 165, 36, 0.2)',
    },
    actionButtons: {
        gap: 12,
    },
    arriveButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        backgroundColor: '#f5a524',
        paddingVertical: 16,
        borderRadius: 12,
    },
    arriveButtonText: {
        color: '#181511',
        fontSize: 15,
        fontWeight: '800',
        letterSpacing: 1,
    },
});
