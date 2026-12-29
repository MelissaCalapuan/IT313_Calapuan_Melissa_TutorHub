
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { decode } from 'base64-arraybuffer';
import { supabase } from '../lib/supabase';

export default function ProfileScreen() {
  const [email, setEmail] = useState('');
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    void loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const { data, error } = await supabase.auth.getUser();

      if (error) throw error;
      if (!data.user) throw new Error('Please sign in first.');

      setEmail(data.user.email ?? '');

      const path = `${data.user.id}/avatar.jpg`;

      const { data: imageData } = supabase.storage
        .from('avatars')
        .getPublicUrl(path);

      setPhotoUrl(`${imageData.publicUrl}?t=${Date.now()}`);
    } catch (error) {
      Alert.alert(
        'Profile Error',
        error instanceof Error ? error.message : 'Unable to load profile.'
      );
    }
  };

  const uploadPhoto = async () => {
    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert('Permission Required', 'Please allow photo access.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
        base64: true,
      });

      if (result.canceled || !result.assets[0]) return;

      const asset = result.assets[0];

      if (!asset.base64) {
        throw new Error('Unable to read selected image.');
      }

      setLoading(true);

      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      if (userError) throw userError;

      const user = userData.user;

      if (!user) throw new Error('Please sign in first.');

      const filePath = `${user.id}/avatar.jpg`;
      const imageBuffer = decode(asset.base64);

      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(filePath, imageBuffer, {
          contentType: 'image/jpeg',
          upsert: true,
        });

      if (uploadError) throw uploadError;

      const { data: publicData } = supabase.storage
        .from('avatars')
        .getPublicUrl(filePath);

      setPhotoUrl(`${publicData.publicUrl}?t=${Date.now()}`);

      Alert.alert(
        'Success',
        'Profile photo uploaded successfully!'
      );
    } catch (error) {
      Alert.alert(
        'Upload Error',
        error instanceof Error ? error.message : 'Unable to upload photo.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Profile</Text>

      <View style={styles.profileCard}>
        {photoUrl ? (
          <Image
            source={{ uri: photoUrl }}
            style={styles.avatar}
            onError={() => setPhotoUrl(null)}
          />
        ) : (
          <View style={styles.avatarPlaceholder}>
            <Text style={styles.avatarText}>?</Text>
          </View>
        )}

        <TouchableOpacity
          style={styles.photoButton}
          onPress={() => void uploadPhoto()}
          disabled={loading}
        >
          <Text style={styles.photoButtonText}>
            {loading ? 'Uploading...' : 'Change Profile Photo'}
          </Text>
        </TouchableOpacity>

        {loading && (
          <ActivityIndicator size="small" color="#6246C7" />
        )}

        <Text style={styles.label}>Email Address</Text>
        <Text style={styles.email}>{email}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F3FA',
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#6246C7',
    marginBottom: 25,
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 25,
    alignItems: 'center',
  },
  avatar: {
    width: 130,
    height: 130,
    borderRadius: 65,
    marginBottom: 15,
  },
  avatarPlaceholder: {
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: '#E5DFFC',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  avatarText: {
    fontSize: 45,
    color: '#6246C7',
  },
  photoButton: {
    backgroundColor: '#6246C7',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginBottom: 25,
  },
  photoButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  label: {
    alignSelf: 'flex-start',
    fontWeight: 'bold',
    color: '#555555',
    marginBottom: 8,
  },
  email: {
    alignSelf: 'flex-start',
    color: '#333333',
    fontSize: 16,
  },
});
