import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';

export default function DeliveryConfirmation() {
    const router = useRouter();
    const [signature, setSignature] = useState(false);
    const [photo, setPhoto] = useState(false);
    const [notes, setNotes] = useState('');

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <MaterialCommunityIcons name="arrow-left" size={24} color="#ffffff" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Delivery Confirmation</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Success Banner */}
                <View style={styles.successBanner}>
                    <MaterialCommunityIcons name="check-circle" size={48} color="#4ade80" />
                    <Text style={styles.successTitle}>Almost Done!</Text>
                    <Text style={styles.successSubtext}>
                        Complete the verification steps to finish this delivery
                    </Text>
                </View>

                {/* Delivery Info */}
                <View style={styles.orderCard}>
                    <Text style={styles.orderLabel}>Order #ALN-8829</Text>
                    <View style={styles.locationRow}>
                        <MaterialCommunityIcons name="map-marker-check" size={20} color="#f5a524" />
                        <View style={styles.locationContent}>
                            <Text style={styles.locationLabel}>Delivery Location</Text>
                            <Text style={styles.locationText}>123 Delivery St</Text>
                            <Text style={styles.locationSubtext}>Downtown, CA 94103</Text>
                        </View>
                    </View>
                </View>

                {/* Verification Steps */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Verification Required</Text>

                    {/* Photo Verification */}
                    <TouchableOpacity
                        style={[styles.verificationCard, photo && styles.verificationCardComplete]}
                        onPress={() => setPhoto(!photo)}
                    >
                        <View style={styles.verificationIcon}>
                            <MaterialCommunityIcons
                                name={photo ? 'check-circle' : 'camera'}
                                size={24}
                                color={photo ? '#4ade80' : '#f5a524'}
                            />
                        </View>
                        <View style={styles.verificationContent}>
                            <Text style={styles.verificationTitle}>Proof of Delivery Photo</Text>
                            <Text style={styles.verificationSubtext}>
                                {photo ? 'Photo captured ✓' : 'Tap to capture delivery photo'}
                            </Text>
                        </View>
                        <MaterialCommunityIcons
                            name="chevron-right"
                            size={20}
                            color="rgba(255,255,255,0.3)"
                        />
                    </TouchableOpacity>

                    {/* Signature */}
                    <TouchableOpacity
                        style={[styles.verificationCard, signature && styles.verificationCardComplete]}
                        onPress={() => setSignature(!signature)}
                    >
                        <View style={styles.verificationIcon}>
                            <MaterialCommunityIcons
                                name={signature ? 'check-circle' : 'draw'}
                                size={24}
                                color={signature ? '#4ade80' : '#f5a524'}
                            />
                        </View>
                        <View style={styles.verificationContent}>
                            <Text style={styles.verificationTitle}>Recipient Signature</Text>
                            <Text style={styles.verificationSubtext}>
                                {signature ? 'Signature obtained ✓' : 'Tap to collect signature'}
                            </Text>
                        </View>
                        <MaterialCommunityIcons
                            name="chevron-right"
                            size={20}
                            color="rgba(255,255,255,0.3)"
                        />
                    </TouchableOpacity>
                </View>

                {/* Delivery Notes */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Delivery Notes (Optional)</Text>
                    <TextInput
                        style={styles.notesInput}
                        placeholder="Add any notes about the delivery..."
                        placeholderTextColor="rgba(255, 255, 255, 0.3)"
                        value={notes}
                        onChangeText={setNotes}
                        multiline
                        numberOfLines={4}
                        textAlignVertical="top"
                    />
                </View>

                {/* Delivery Summary */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Delivery Summary</Text>
                    <View style={styles.summaryCard}>
                        <View style={styles.summaryRow}>
                            <MaterialCommunityIcons name="clock-outline" size={18} color="rgba(255,255,255,0.5)" />
                            <Text style={styles.summaryLabel}>Delivery Time</Text>
                            <Text style={styles.summaryValue}>3:42 PM</Text>
                        </View>
                        <View style={styles.summaryRow}>
                            <MaterialCommunityIcons name="map-marker-distance" size={18} color="rgba(255,255,255,0.5)" />
                            <Text style={styles.summaryLabel}>Distance Traveled</Text>
                            <Text style={styles.summaryValue}>8.2 km</Text>
                        </View>
                        <View style={styles.summaryRow}>
                            <MaterialCommunityIcons name="cash" size={18} color="rgba(255,255,255,0.5)" />
                            <Text style={styles.summaryLabel}>Earnings</Text>
                            <Text style={[styles.summaryValue, styles.earningsValue]}>$24.50</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>

            {/* Bottom Action */}
            <View style={styles.bottomActions}>
                <TouchableOpacity
                    style={[styles.confirmButton, (!photo || !signature) && styles.confirmButtonDisabled]}
                    disabled={!photo || !signature}
                    onPress={() => router.push('/delivery-receipt')}
                >
                    <MaterialCommunityIcons name="check-all" size={20} color="#181511" />
                    <Text style={styles.confirmButtonText}>COMPLETE DELIVERY</Text>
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
    successBanner: {
        alignItems: 'center',
        paddingVertical: 32,
        paddingHorizontal: 20,
    },
    successTitle: {
        color: '#ffffff',
        fontSize: 24,
        fontWeight: '800',
        marginTop: 16,
        marginBottom: 8,
    },
    successSubtext: {
        color: 'rgba(255, 255, 255, 0.5)',
        fontSize: 14,
        textAlign: 'center',
    },
    orderCard: {
        backgroundColor: '#2a241d',
        marginHorizontal: 20,
        padding: 20,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#393228',
    },
    orderLabel: {
        color: '#f5a524',
        fontSize: 13,
        fontWeight: '700',
        letterSpacing: 1,
        marginBottom: 16,
    },
    locationRow: {
        flexDirection: 'row',
        gap: 12,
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
        fontSize: 16,
        fontWeight: '700',
        marginBottom: 2,
    },
    locationSubtext: {
        color: 'rgba(255, 255, 255, 0.6)',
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
    verificationCard: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        backgroundColor: '#2a241d',
        padding: 16,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#393228',
        marginBottom: 12,
    },
    verificationCardComplete: {
        borderColor: '#4ade80',
        backgroundColor: 'rgba(74, 222, 128, 0.05)',
    },
    verificationIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: 'rgba(245, 165, 36, 0.1)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    verificationContent: {
        flex: 1,
    },
    verificationTitle: {
        color: '#ffffff',
        fontSize: 15,
        fontWeight: '700',
        marginBottom: 4,
    },
    verificationSubtext: {
        color: 'rgba(255, 255, 255, 0.5)',
        fontSize: 13,
    },
    notesInput: {
        backgroundColor: '#2a241d',
        borderWidth: 1,
        borderColor: '#393228',
        borderRadius: 12,
        padding: 16,
        color: '#ffffff',
        fontSize: 15,
        minHeight: 100,
    },
    summaryCard: {
        backgroundColor: '#2a241d',
        padding: 20,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#393228',
        gap: 16,
    },
    summaryRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    summaryLabel: {
        flex: 1,
        color: 'rgba(255, 255, 255, 0.6)',
        fontSize: 14,
    },
    summaryValue: {
        color: '#ffffff',
        fontSize: 15,
        fontWeight: '700',
    },
    earningsValue: {
        color: '#4ade80',
        fontSize: 16,
    },
    bottomActions: {
        paddingHorizontal: 20,
        paddingVertical: 16,
        backgroundColor: '#221b10',
        borderTopWidth: 1,
        borderTopColor: '#393228',
    },
    confirmButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        backgroundColor: '#f5a524',
        paddingVertical: 16,
        borderRadius: 12,
    },
    confirmButtonDisabled: {
        backgroundColor: '#393228',
        opacity: 0.5,
    },
    confirmButtonText: {
        color: '#181511',
        fontSize: 15,
        fontWeight: '800',
        letterSpacing: 1,
    },
});
