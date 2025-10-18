import React, { useState } from 'react';
import { View, KeyboardAvoidingView, Platform } from 'react-native';
import { Card, TextInput, Button, Title, Paragraph } from 'react-native-paper';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function Login({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleSubmit() {
    navigation.navigate('Home');
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{ flex: 1 }}
    >
      {/* Background / decorative layer */}
      <View
        style={{
          flex: 1,
          backgroundColor: '#071733',
          position: 'relative',
          padding: 24,
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden' // prevent decorative elements from causing scroll
        }}
      >
        {/* decorative circles */}
        <View
          style={{
            position: 'absolute',
            width: 320,
            height: 320,
            borderRadius: 160,
            backgroundColor: 'rgba(16,185,129,0.12)', // teal-ish
            top: -80,
            left: -60,
            transform: [{ rotate: '15deg' }]
          }}
        />
        <View
          style={{
            position: 'absolute',
            width: 260,
            height: 260,
            borderRadius: 130,
            backgroundColor: 'rgba(124,58,237,0.10)', // purple-ish
            bottom: -90,
            right: -40,
            transform: [{ rotate: '-10deg' }]
          }}
        />

        {/* Center card */}
        <Card
          style={{
            width: '100%',
            maxWidth: 460,
            borderRadius: 20,
            elevation: 12,
            backgroundColor: 'rgba(255,255,255,0.96)',
            alignSelf: 'center',
            overflow: 'hidden'
          }}
        >
          <Card.Content style={{ paddingVertical: 28, paddingHorizontal: 22 }}>
            <View style={{ alignItems: 'center', marginBottom: 8 }}>
              <Title style={{ fontSize: 24, color: '#06283D' }}> Tükkan'a Giriş</Title>
              <Paragraph style={{ color: '#475569', marginTop: 6, textAlign: 'center' }}>
                Hesabınıza hızlıca giriş yapın veya demo için devam edin.
              </Paragraph>
            </View>

            <View style={{ marginTop: 12 }}>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="ornek@ornek.com"
                keyboardType="email-address"
                autoCapitalize="none"
                mode="outlined"
                left={
                  <TextInput.Icon
                    icon={() => <MaterialCommunityIcons name="email-outline" size={20} color="#6b7280" />}
                  />
                }
                style={{ backgroundColor: '#fff', borderRadius: 12 }}
              />

              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Parolanız"
                secureTextEntry
                mode="outlined"
                left={
                  <TextInput.Icon
                    icon={() => <MaterialCommunityIcons name="lock-outline" size={20} color="#6b7280" />}
                  />
                }
                style={{ backgroundColor: '#fff', borderRadius: 12, marginTop: 12 }}
              />

              <Button
                mode="contained"
                onPress={handleSubmit}
                buttonColor="#071733" /* match background midnight */
                contentStyle={{ paddingVertical: 10 }}
                style={{ borderRadius: 14, marginTop: 18 }}
                labelStyle={{ fontWeight: '700', fontSize: 16, color: '#ffffff' }}
              >
                Giriş Yap
              </Button>

              {/* Mock Google sign-in button (visual only) */}
              <Button
                mode="contained"
                onPress={() => {
                  console.log('Mock: Google sign-in clicked');
                }}
                icon={() => <MaterialCommunityIcons name="google" size={18} color="#ffffff" />}
                buttonColor="#071733"
                contentStyle={{ paddingVertical: 8 }}
                style={{ borderRadius: 14, marginTop: 12 }}
                labelStyle={{ color: '#ffffff', fontWeight: '600' }}
              >
                Google ile giriş yap
              </Button>
            </View>
          </Card.Content>
        </Card>

        {/* small footer flair */}
        <View style={{ position: 'absolute', bottom: 18, alignItems: 'center' }}>
          <Paragraph style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12 }}>
            Built with ❤️
          </Paragraph>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
