import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const OFFERS = [
    {
        id: '1',
        pickup: 'Downtown - Joe\'s Cafe',
        dropoff: 'Airport - Terminal 2',
        distance: '8.2 km',
        earnings: '$24.50',
        estimatedTime: '25 mins',
    },
    {
        id: '2',
        pickup: 'Central Market - North Wing',
        dropoff: 'Skyview Apartments, Block C',
        distance: '5.4 km',
        earnings: '$18.00',
        estimatedTime: '18 mins',
    },
];

export default function AvailableOffers() {
    const router = useRouter();

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Available Offers</Text>
                <TouchableOpacity style={styles.filterButton}>
                    <MaterialCommunityIcons name="filter-variant" size={20} color="#f5a524" />
                </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                {OFFERS.map((offer) => (
                    <TouchableOpacity
                        key={offer.id}
                        style={styles.offerCard}
                        onPress={() => router.push(`/offer-details?id=${offer.id}`)}
                        activeOpacity={0.7}
                    >
                        {/* Earnings Badge */}
                        <View style={styles.earningsBadge}>
                            <Text style={styles.earningsText}>{offer.earnings}</Text>
                        </View>

                        {/* Pickup */}
                        <View style={styles.locationRow}>
                            <View style={styles.iconContainer}>
                                <MaterialCommunityIcons name="package-variant" size={20} color="#4ade80" />
                            </View>
                            <View style={styles.locationContent}>
                                <Text style={styles.locationLabel}>Pickup</Text>
                                <Text style={styles.locationText}>{offer.pickup}</Text>
                            </View>
                        </View>

                        {/* Connector Line */}
                        <View style={styles.connectorLine} />

                        {/* Dropoff */}
                        <View style={styles.locationRow}>
                            <View style={styles.iconContainer}>
                                <MaterialCommunityIcons name="map-marker" size={20} color="#f5a524" />
                            </View>
                            <View style={styles.locationContent}>
                                <Text style={styles.locationLabel}>Dropoff</Text>
                                <Text style={styles.locationText}>{offer.dropoff}</Text>
                            </View>
                        </View>

                        {/* Footer Info */}
                        <View style={styles.offerFooter}>
                            <View style={styles.infoChip}>
                                <MaterialCommunityIcons name="map-marker-distance" size={14} color="rgba(255,255,255,0.5)" />
                                <Text style={styles.infoText}>{offer.distance}</Text>
                            </View>
                            <View style={styles.infoChip}>
                                <MaterialCommunityIcons name="clock-outline" size={14} color="rgba(255,255,255,0.5)" />
                                <Text style={styles.infoText}>{offer.estimatedTime}</Text>
                            </View>
                        </View>

                        {/* Accept Button */}
                        <TouchableOpacity style={styles.acceptButton}>
                            <Text style={styles.acceptButtonText}>ACCEPT OFFER</Text>
                            <MaterialCommunityIcons name="chevron-right" size={18} color="#181511" />
                        </TouchableOpacity>
                    </TouchableOpacity>
                ))}

                {/* Empty State */}
                <View style={styles.emptyState}>
                    <MaterialCommunityIcons name="tag-off-outline" size={48} color="rgba(255,255,255,0.2)" />
                    <Text style={styles.emptyTitle}>Looking for more?</Text>
                    <Text style={styles.emptyText}>
                        No more offers in your immediate area. Stay tuned, we're finding the best routes for you!
                    </Text>
                </View>
            </ScrollView>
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
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 16,
    },
    headerTitle: {
        color: '#ffffff',
        fontSize: 24,
        fontWeight: '800',
    },
    filterButton: {
        width: 40,
        height: 40,
        borderRadius: 10,
        backgroundColor: 'rgba(245, 165, 36, 0.1)',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'rgba(245, 165, 36, 0.2)',
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    offerCard: {
        backgroundColor: '#2a241d',
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#393228',
    },
    earningsBadge: {
        position: 'absolute',
        top: 16,
        right: 16,
        backgroundColor: '#f5a524',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
    },
    earningsText: {
        color: '#181511',
        fontSize: 16,
        fontWeight: '800',
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 12,
        marginBottom: 12,
    },
    iconContainer: {
        width: 36,
        height: 36,
        borderRadius: 10,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    locationContent: {
        flex: 1,
    },
    locationLabel: {
        color: 'rgba(255, 255, 255, 0.5)',
        fontSize: 11,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 4,
    },
    locationText: {
        color: '#ffffff',
        fontSize: 15,
        fontWeight: '600',
    },
    connectorLine: {
        width: 2,
        height: 16,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        marginLeft: 17,
        marginBottom: 12,
    },
    offerFooter: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 16,
        marginBottom: 16,
    },
    infoChip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 6,
    },
    infoText: {
        color: 'rgba(255, 255, 255, 0.7)',
        fontSize: 12,
        fontWeight: '600',
    },
    acceptButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        backgroundColor: '#f5a524',
        paddingVertical: 14,
        borderRadius: 10,
    },
    acceptButtonText: {
        color: '#181511',
        fontSize: 14,
        fontWeight: '800',
        letterSpacing: 1,
    },
    emptyState: {
        alignItems: 'center',
        paddingVertical: 40,
        paddingHorizontal: 40,
    },
    emptyTitle: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: '700',
        marginTop: 16,
        marginBottom: 8,
    },
    emptyText: {
        color: 'rgba(255, 255, 255, 0.5)',
        fontSize: 14,
        textAlign: 'center',
        lineHeight: 20,
    },
});
