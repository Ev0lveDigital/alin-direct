import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const TIMELINE_STEPS = [
    { id: 1, label: 'Order Accepted', time: '2:15 PM', status: 'completed', icon: 'check-circle' },
    { id: 2, label: 'En Route to Pickup', time: '2:18 PM', status: 'completed', icon: 'car' },
    { id: 3, label: 'Arrived at Pickup', time: '2:35 PM', status: 'completed', icon: 'map-marker-check' },
    { id: 4, label: 'Package Collected', time: '2:42 PM', status: 'active', icon: 'package-variant' },
    { id: 5, label: 'En Route to Dropoff', time: 'In Progress', status: 'pending', icon: 'truck-delivery' },
    { id: 6, label: 'Delivery Complete', time: 'Pending', status: 'pending', icon: 'check-all' },
];

export default function ActiveJobTimeline() {
    const router = useRouter();

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <MaterialCommunityIcons name="arrow-left" size={24} color="#ffffff" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Order #ALN-8829</Text>
                <TouchableOpacity style={styles.helpButton}>
                    <MaterialCommunityIcons name="help-circle" size={24} color="#f5a524" />
                </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Current Status Banner */}
                <View style={styles.statusBanner}>
                    <MaterialCommunityIcons name="package-variant" size={32} color="#f5a524" />
                    <View style={styles.statusContent}>
                        <Text style={styles.statusLabel}>Current Status</Text>
                        <Text style={styles.statusText}>Package Collected</Text>
                        <Text style={styles.statusSubtext}>Ready for delivery</Text>
                    </View>
                </View>

                {/* Timeline */}
                <View style={styles.timelineSection}>
                    <Text style={styles.sectionTitle}>Delivery Timeline</Text>
                    {TIMELINE_STEPS.map((step, index) => (
                        <View key={step.id} style={styles.timelineItem}>
                            {/* Connector Line */}
                            {index < TIMELINE_STEPS.length - 1 && (
                                <View
                                    style={[
                                        styles.connectorLine,
                                        step.status === 'completed' && styles.connectorLineActive,
                                    ]}
                                />
                            )}

                            {/* Icon */}
                            <View
                                style={[
                                    styles.timelineIcon,
                                    step.status === 'completed' && styles.timelineIconCompleted,
                                    step.status === 'active' && styles.timelineIconActive,
                                ]}
                            >
                                <MaterialCommunityIcons
                                    name={step.icon}
                                    size={20}
                                    color={
                                        step.status === 'pending'
                                            ? 'rgba(255,255,255,0.3)'
                                            : step.status === 'active'
                                                ? '#f5a524'
                                                : '#4ade80'
                                    }
                                />
                            </View>

                            {/* Content */}
                            <View style={styles.timelineContent}>
                                <Text
                                    style={[
                                        styles.timelineLabel,
                                        step.status === 'pending' && styles.timelineLabelPending,
                                    ]}
                                >
                                    {step.label}
                                </Text>
                                <Text
                                    style={[
                                        styles.timelineTime,
                                        step.status === 'active' && styles.timelineTimeActive,
                                    ]}
                                >
                                    {step.time}
                                </Text>
                            </View>
                        </View>
                    ))}
                </View>

                {/* Delivery Info */}
                <View style={styles.infoSection}>
                    <Text style={styles.sectionTitle}>Delivery Information</Text>
                    <View style={styles.infoCard}>
                        <View style={styles.infoRow}>
                            <MaterialCommunityIcons name="map-marker" size={20} color="#f5a524" />
                            <View style={styles.infoContent}>
                                <Text style={styles.infoLabel}>Dropoff Address</Text>
                                <Text style={styles.infoText}>123 Delivery St, Downtown</Text>
                            </View>
                        </View>

                        <View style={styles.divider} />

                        <View style={styles.infoRow}>
                            <MaterialCommunityIcons name="clock-outline" size={20} color="#f5a524" />
                            <View style={styles.infoContent}>
                                <Text style={styles.infoLabel}>Estimated Arrival</Text>
                                <Text style={styles.infoText}>12 minutes</Text>
                            </View>
                        </View>

                        <View style={styles.divider} />

                        <View style={styles.infoRow}>
                            <MaterialCommunityIcons name="package-variant-closed" size={20} color="#f5a524" />
                            <View style={styles.infoContent}>
                                <Text style={styles.infoLabel}>Package Type</Text>
                                <Text style={styles.infoText}>Small Package (5 lbs)</Text>
                            </View>
                        </View>
                    </View>
                </View>
            </ScrollView>

            {/* Bottom Actions */}
            <View style={styles.bottomActions}>
                <TouchableOpacity
                    style={styles.secondaryButton}
                    onPress={() => router.push('/issue-report')}
                >
                    <MaterialCommunityIcons name="alert-circle" size={18} color="#ef4444" />
                    <Text style={styles.secondaryButtonText}>Report Issue</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.primaryButton}
                    onPress={() => router.push('/navigation')}
                >
                    <MaterialCommunityIcons name="navigation" size={18} color="#181511" />
                    <Text style={styles.primaryButtonText}>NAVIGATE</Text>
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
    helpButton: {
        width: 40,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    statusBanner: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        backgroundColor: 'rgba(245, 165, 36, 0.1)',
        marginHorizontal: 20,
        marginTop: 8,
        padding: 20,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'rgba(245, 165, 36, 0.2)',
    },
    statusContent: {
        flex: 1,
    },
    statusLabel: {
        color: 'rgba(255, 255, 255, 0.5)',
        fontSize: 11,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 4,
    },
    statusText: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 2,
    },
    statusSubtext: {
        color: 'rgba(255, 255, 255, 0.6)',
        fontSize: 13,
    },
    timelineSection: {
        paddingHorizontal: 20,
        marginTop: 28,
    },
    sectionTitle: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 20,
    },
    timelineItem: {
        flexDirection: 'row',
        position: 'relative',
        paddingBottom: 24,
    },
    connectorLine: {
        position: 'absolute',
        left: 19,
        top: 40,
        bottom: 0,
        width: 2,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
    },
    connectorLineActive: {
        backgroundColor: '#4ade80',
    },
    timelineIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#2a241d',
        borderWidth: 2,
        borderColor: '#393228',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    timelineIconCompleted: {
        backgroundColor: 'rgba(74, 222, 128, 0.1)',
        borderColor: '#4ade80',
    },
    timelineIconActive: {
        backgroundColor: 'rgba(245, 165, 36, 0.1)',
        borderColor: '#f5a524',
    },
    timelineContent: {
        flex: 1,
        paddingTop: 4,
    },
    timelineLabel: {
        color: '#ffffff',
        fontSize: 15,
        fontWeight: '600',
        marginBottom: 4,
    },
    timelineLabelPending: {
        color: 'rgba(255, 255, 255, 0.4)',
    },
    timelineTime: {
        color: 'rgba(255, 255, 255, 0.5)',
        fontSize: 13,
    },
    timelineTimeActive: {
        color: '#f5a524',
        fontWeight: '600',
    },
    infoSection: {
        paddingHorizontal: 20,
        marginTop: 28,
        marginBottom: 20,
    },
    infoCard: {
        backgroundColor: '#2a241d',
        padding: 20,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#393228',
    },
    infoRow: {
        flexDirection: 'row',
        gap: 12,
    },
    infoContent: {
        flex: 1,
    },
    infoLabel: {
        color: 'rgba(255, 255, 255, 0.5)',
        fontSize: 12,
        fontWeight: '600',
        marginBottom: 4,
    },
    infoText: {
        color: '#ffffff',
        fontSize: 15,
        fontWeight: '600',
    },
    divider: {
        height: 1,
        backgroundColor: '#393228',
        marginVertical: 16,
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
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        paddingVertical: 16,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: 'rgba(239, 68, 68, 0.3)',
    },
    secondaryButtonText: {
        color: '#ef4444',
        fontSize: 13,
        fontWeight: '700',
    },
    primaryButton: {
        flex: 2,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        backgroundColor: '#f5a524',
        paddingVertical: 16,
        borderRadius: 12,
    },
    primaryButtonText: {
        color: '#181511',
        fontSize: 14,
        fontWeight: '800',
        letterSpacing: 1,
    },
});
