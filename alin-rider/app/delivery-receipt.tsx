import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function DeliveryReceipt() {
    const router = useRouter();

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.replace('/(tabs)')} style={styles.backButton}>
                    <MaterialCommunityIcons name="close" size={24} color="#ffffff" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Delivery Receipt</Text>
                <TouchableOpacity style={styles.shareButton}>
                    <MaterialCommunityIcons name="share-variant" size={24} color="#f5a524" />
                </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Success Icon */}
                <View style={styles.successSection}>
                    <View style={styles.successIcon}>
                        <MaterialCommunityIcons name="check-circle" size={64} color="#4ade80" />
                    </View>
                    <Text style={styles.successTitle}>Delivery Complete!</Text>
                    <Text style={styles.successSubtext}>Great job! Your earnings have been added.</Text>
                </View>

                {/* Earnings Card */}
                <View style={styles.earningsCard}>
                    <Text style={styles.earningsLabel}>You Earned</Text>
                    <Text style={styles.earningsAmount}>$24.50</Text>
                    <View style={styles.earningsBadge}>
                        <MaterialCommunityIcons name="trending-up" size={16} color="#4ade80" />
                        <Text style={styles.earningsBadgeText}>+$24.50 today</Text>
                    </View>
                </View>

                {/* Receipt Details */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Receipt Details</Text>
                    <View style={styles.receiptCard}>
                        <View style={styles.receiptRow}>
                            <Text style={styles.receiptLabel}>Order ID</Text>
                            <Text style={styles.receiptValue}>#ALN-8829</Text>
                        </View>
                        <View style={styles.divider} />
                        <View style={styles.receiptRow}>
                            <Text style={styles.receiptLabel}>Date</Text>
                            <Text style={styles.receiptValue}>Feb 16, 2026</Text>
                        </View>
                        <View style={styles.divider} />
                        <View style={styles.receiptRow}>
                            <Text style={styles.receiptLabel}>Pickup Time</Text>
                            <Text style={styles.receiptValue}>2:42 PM</Text>
                        </View>
                        <View style={styles.divider} />
                        <View style={styles.receiptRow}>
                            <Text style={styles.receiptLabel}>Delivery Time</Text>
                            <Text style={styles.receiptValue}>3:42 PM</Text>
                        </View>
                        <View style={styles.divider} />
                        <View style={styles.receiptRow}>
                            <Text style={styles.receiptLabel}>Total Duration</Text>
                            <Text style={styles.receiptValue}>1 hour</Text>
                        </View>
                    </View>
                </View>

                {/* Route Summary */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Route Summary</Text>
                    <View style={styles.routeCard}>
                        <View style={styles.routeStop}>
                            <MaterialCommunityIcons name="package-variant" size={20} color="#4ade80" />
                            <View style={styles.routeContent}>
                                <Text style={styles.routeLabel}>Pickup</Text>
                                <Text style={styles.routeAddress}>1234 Market St, San Francisco</Text>
                            </View>
                        </View>
                        <View style={styles.routeLine} />
                        <View style={styles.routeStop}>
                            <MaterialCommunityIcons name="map-marker-check" size={20} color="#f5a524" />
                            <View style={styles.routeContent}>
                                <Text style={styles.routeLabel}>Dropoff</Text>
                                <Text style={styles.routeAddress}>123 Delivery St, Downtown</Text>
                            </View>
                        </View>
                    </View>

                    <View style={styles.statsRow}>
                        <View style={styles.statItem}>
                            <MaterialCommunityIcons name="map-marker-distance" size={18} color="rgba(255,255,255,0.5)" />
                            <Text style={styles.statLabel}>Distance</Text>
                            <Text style={styles.statValue}>8.2 km</Text>
                        </View>
                        <View style={styles.statItem}>
                            <MaterialCommunityIcons name="speedometer" size={18} color="rgba(255,255,255,0.5)" />
                            <Text style={styles.statLabel}>Avg Speed</Text>
                            <Text style={styles.statValue}>32 km/h</Text>
                        </View>
                    </View>
                </View>

                {/* Earnings Breakdown */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Earnings Breakdown</Text>
                    <View style={styles.breakdownCard}>
                        <View style={styles.breakdownRow}>
                            <Text style={styles.breakdownLabel}>Base Fare</Text>
                            <Text style={styles.breakdownValue}>$18.00</Text>
                        </View>
                        <View style={styles.breakdownRow}>
                            <Text style={styles.breakdownLabel}>Distance Bonus</Text>
                            <Text style={styles.breakdownValue}>$4.50</Text>
                        </View>
                        <View style={styles.breakdownRow}>
                            <Text style={styles.breakdownLabel}>Peak Hour Bonus</Text>
                            <Text style={styles.breakdownValue}>$2.00</Text>
                        </View>
                        <View style={styles.divider} />
                        <View style={styles.breakdownRow}>
                            <Text style={styles.breakdownTotal}>Total Earnings</Text>
                            <Text style={styles.breakdownTotalValue}>$24.50</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>

            {/* Bottom Actions */}
            <View style={styles.bottomActions}>
                <TouchableOpacity
                    style={styles.secondaryButton}
                    onPress={() => router.push('/history')}
                >
                    <Text style={styles.secondaryButtonText}>View History</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.primaryButton}
                    onPress={() => router.replace('/(tabs)')}
                >
                    <Text style={styles.primaryButtonText}>BACK TO HOME</Text>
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
    shareButton: {
        width: 40,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    successSection: {
        alignItems: 'center',
        paddingVertical: 32,
    },
    successIcon: {
        marginBottom: 16,
    },
    successTitle: {
        color: '#ffffff',
        fontSize: 28,
        fontWeight: '800',
        marginBottom: 8,
    },
    successSubtext: {
        color: 'rgba(255, 255, 255, 0.5)',
        fontSize: 14,
    },
    earningsCard: {
        backgroundColor: '#f5a524',
        marginHorizontal: 20,
        padding: 28,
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
        fontSize: 52,
        fontWeight: '800',
        marginVertical: 8,
    },
    earningsBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: 'rgba(74, 222, 128, 0.2)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
    },
    earningsBadgeText: {
        color: '#181511',
        fontSize: 13,
        fontWeight: '700',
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
    receiptCard: {
        backgroundColor: '#2a241d',
        padding: 20,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#393228',
    },
    receiptRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 8,
    },
    receiptLabel: {
        color: 'rgba(255, 255, 255, 0.5)',
        fontSize: 14,
    },
    receiptValue: {
        color: '#ffffff',
        fontSize: 14,
        fontWeight: '600',
    },
    divider: {
        height: 1,
        backgroundColor: '#393228',
        marginVertical: 8,
    },
    routeCard: {
        backgroundColor: '#2a241d',
        padding: 20,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#393228',
        marginBottom: 16,
    },
    routeStop: {
        flexDirection: 'row',
        gap: 12,
    },
    routeContent: {
        flex: 1,
    },
    routeLabel: {
        color: 'rgba(255, 255, 255, 0.5)',
        fontSize: 11,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 4,
    },
    routeAddress: {
        color: '#ffffff',
        fontSize: 14,
        fontWeight: '600',
    },
    routeLine: {
        width: 2,
        height: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        marginLeft: 9,
        marginVertical: 8,
    },
    statsRow: {
        flexDirection: 'row',
        gap: 12,
    },
    statItem: {
        flex: 1,
        backgroundColor: '#2a241d',
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#393228',
        alignItems: 'center',
    },
    statLabel: {
        color: 'rgba(255, 255, 255, 0.5)',
        fontSize: 11,
        fontWeight: '600',
        textTransform: 'uppercase',
        marginTop: 8,
        marginBottom: 4,
    },
    statValue: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '700',
    },
    breakdownCard: {
        backgroundColor: '#2a241d',
        padding: 20,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#393228',
        marginBottom: 20,
    },
    breakdownRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 8,
    },
    breakdownLabel: {
        color: 'rgba(255, 255, 255, 0.6)',
        fontSize: 14,
    },
    breakdownValue: {
        color: '#ffffff',
        fontSize: 14,
        fontWeight: '600',
    },
    breakdownTotal: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '700',
    },
    breakdownTotalValue: {
        color: '#4ade80',
        fontSize: 18,
        fontWeight: '800',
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
    secondaryButton: {
        flex: 1,
        paddingVertical: 16,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#393228',
        alignItems: 'center',
        justifyContent: 'center',
    },
    secondaryButtonText: {
        color: 'rgba(255, 255, 255, 0.7)',
        fontSize: 13,
        fontWeight: '700',
    },
    primaryButton: {
        flex: 2,
        backgroundColor: '#f5a524',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    primaryButtonText: {
        color: '#181511',
        fontSize: 14,
        fontWeight: '800',
        letterSpacing: 1,
    },
});
