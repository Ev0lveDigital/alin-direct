import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function OfferDetails() {
    const router = useRouter();
    const params = useLocalSearchParams();

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <MaterialCommunityIcons name="arrow-left" size={24} color="#ffffff" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Offer Details</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Earnings Card */}
                <View style={styles.earningsCard}>
                    <Text style={styles.earningsLabel}>You'll Earn</Text>
                    <Text style={styles.earningsAmount}>$24.50</Text>
                    <Text style={styles.earningsSubtext}>Estimated earnings for this delivery</Text>
                </View>

                {/* Route Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Route Details</Text>

                    {/* Pickup */}
                    <View style={styles.locationCard}>
                        <View style={styles.locationHeader}>
                            <MaterialCommunityIcons name="package-variant" size={24} color="#4ade80" />
                            <Text style={styles.locationLabel}>Pickup</Text>
                        </View>
                        <Text style={styles.addressText}>1234 Market St</Text>
                        <Text style={styles.addressSubtext}>San Francisco, CA 94103</Text>
                        <Text style={styles.instructionsText}>Restaurant Entrance</Text>
                    </View>

                    {/* Distance Indicator */}
                    <View style={styles.distanceIndicator}>
                        <View style={styles.dottedLine} />
                        <View style={styles.distanceChip}>
                            <MaterialCommunityIcons name="map-marker-distance" size={14} color="#f5a524" />
                            <Text style={styles.distanceText}>8.2 km • 25 mins</Text>
                        </View>
                    </View>

                    {/* Dropoff */}
                    <View style={styles.locationCard}>
                        <View style={styles.locationHeader}>
                            <MaterialCommunityIcons name="map-marker" size={24} color="#f5a524" />
                            <Text style={styles.locationLabel}>Dropoff</Text>
                        </View>
                        <Text style={styles.addressText}>5678 Mission St</Text>
                        <Text style={styles.addressSubtext}>San Francisco, CA 94110</Text>
                    </View>
                </View>

                {/* Package Details */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Package Details</Text>
                    <View style={styles.detailsGrid}>
                        <View style={styles.detailItem}>
                            <MaterialCommunityIcons name="package-variant-closed" size={20} color="rgba(255,255,255,0.5)" />
                            <View style={styles.detailContent}>
                                <Text style={styles.detailLabel}>Parcel Type</Text>
                                <Text style={styles.detailValue}>Small Package</Text>
                                <Text style={styles.detailSubtext}>Approx. 5 lbs</Text>
                            </View>
                        </View>

                        <View style={styles.detailItem}>
                            <MaterialCommunityIcons name="car-side" size={20} color="rgba(255,255,255,0.5)" />
                            <View style={styles.detailContent}>
                                <Text style={styles.detailLabel}>Vehicle</Text>
                                <Text style={styles.detailValue}>Standard Sedan</Text>
                                <Text style={styles.detailSubtext}>or Hatchback</Text>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Rider Notes */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Rider Notes</Text>
                    <View style={styles.notesCard}>
                        <MaterialCommunityIcons name="information" size={20} color="#f5a524" />
                        <View style={styles.notesContent}>
                            <Text style={styles.notesText}>Fragile contents, handle with care.</Text>
                            <Text style={styles.notesText}>Gate code: #1234</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>

            {/* Bottom Actions */}
            <View style={styles.bottomActions}>
                <TouchableOpacity style={styles.declineButton}>
                    <Text style={styles.declineButtonText}>DECLINE</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.acceptButton}
                    onPress={() => router.push('/active-job')}
                >
                    <Text style={styles.acceptButtonText}>ACCEPT OFFER</Text>
                    <MaterialCommunityIcons name="check" size={20} color="#181511" />
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#181511',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 16,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 10,
        backgroundColor: '#2a241d',
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerTitle: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: '700',
    },
    earningsCard: {
        backgroundColor: '#f5a524',
        marginHorizontal: 20,
        marginTop: 8,
        padding: 24,
        borderRadius: 16,
        alignItems: 'center',
    },
    earningsLabel: {
        color: 'rgba(24, 21, 17, 0.7)',
        fontSize: 13,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    earningsAmount: {
        color: '#181511',
        fontSize: 48,
        fontWeight: '800',
        marginVertical: 8,
    },
    earningsSubtext: {
        color: 'rgba(24, 21, 17, 0.6)',
        fontSize: 13,
    },
    section: {
        paddingHorizontal: 20,
        marginTop: 28,
    },
    sectionTitle: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 16,
    },
    locationCard: {
        backgroundColor: '#2a241d',
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#393228',
    },
    locationHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginBottom: 12,
    },
    locationLabel: {
        color: 'rgba(255, 255, 255, 0.5)',
        fontSize: 12,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    addressText: {
        color: '#ffffff',
        fontSize: 17,
        fontWeight: '700',
        marginBottom: 4,
    },
    addressSubtext: {
        color: 'rgba(255, 255, 255, 0.6)',
        fontSize: 14,
        marginBottom: 8,
    },
    instructionsText: {
        color: '#f5a524',
        fontSize: 13,
        fontWeight: '600',
    },
    distanceIndicator: {
        alignItems: 'center',
        paddingVertical: 16,
        position: 'relative',
    },
    dottedLine: {
        position: 'absolute',
        left: '50%',
        top: 0,
        bottom: 0,
        width: 2,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderStyle: 'dashed',
    },
    distanceChip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: 'rgba(245, 165, 36, 0.1)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: 'rgba(245, 165, 36, 0.2)',
    },
    distanceText: {
        color: '#f5a524',
        fontSize: 13,
        fontWeight: '600',
    },
    detailsGrid: {
        gap: 12,
    },
    detailItem: {
        flexDirection: 'row',
        gap: 12,
        backgroundColor: '#2a241d',
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#393228',
    },
    detailContent: {
        flex: 1,
    },
    detailLabel: {
        color: 'rgba(255, 255, 255, 0.5)',
        fontSize: 11,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 4,
    },
    detailValue: {
        color: '#ffffff',
        fontSize: 15,
        fontWeight: '700',
        marginBottom: 2,
    },
    detailSubtext: {
        color: 'rgba(255, 255, 255, 0.5)',
        fontSize: 13,
    },
    notesCard: {
        flexDirection: 'row',
        gap: 12,
        backgroundColor: 'rgba(245, 165, 36, 0.08)',
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(245, 165, 36, 0.15)',
    },
    notesContent: {
        flex: 1,
        gap: 6,
    },
    notesText: {
        color: 'rgba(255, 255, 255, 0.8)',
        fontSize: 14,
        lineHeight: 20,
    },
    bottomActions: {
        flexDirection: 'row',
        gap: 12,
        paddingHorizontal: 20,
        paddingVertical: 16,
        backgroundColor: '#221b10',
        borderTopWidth: 1,
        borderTopColor: '#393228',
    },
    declineButton: {
        flex: 1,
        paddingVertical: 16,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#393228',
        alignItems: 'center',
        justifyContent: 'center',
    },
    declineButtonText: {
        color: 'rgba(255, 255, 255, 0.7)',
        fontSize: 14,
        fontWeight: '800',
        letterSpacing: 1,
    },
    acceptButton: {
        flex: 2,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        backgroundColor: '#f5a524',
        paddingVertical: 16,
        borderRadius: 12,
    },
    acceptButtonText: {
        color: '#181511',
        fontSize: 14,
        fontWeight: '800',
        letterSpacing: 1,
    },
});
