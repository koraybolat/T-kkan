import React from 'react';
import { View } from 'react-native';
import { Card, Title, Paragraph, Button } from 'react-native-paper';

export default function NotFound({ navigation }) {
  return (
    <View style={{ flex: 1 }}>
      <View
        style={{
          flex: 1,
          backgroundColor: '#071733',
          position: 'relative',
          padding: 24,
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {/* decorative circles */}
        <View
          style={{
            position: 'absolute',
            width: 320,
            height: 320,
            borderRadius: 160,
            backgroundColor: 'rgba(16,185,129,0.12)',
            top: -80,
            left: -60,
            transform: [{ rotate: '15deg' }],
          }}
        />
        <View
          style={{
            position: 'absolute',
            width: 260,
            height: 260,
            borderRadius: 130,
            backgroundColor: 'rgba(124,58,237,0.10)',
            bottom: -90,
            right: -40,
            transform: [{ rotate: '-10deg' }],
          }}
        />

        <Card
          style={{
            width: '100%',
            maxWidth: 520,
            borderRadius: 20,
            elevation: 12,
            backgroundColor: 'rgba(255,255,255,0.98)',
            alignSelf: 'center',
            overflow: 'hidden',
          }}
        >
          <Card.Content
            style={{
              paddingVertical: 28,
              paddingHorizontal: 22,
              alignItems: 'center',
            }}
          >
            <Title
              style={{
                fontSize: 22,
                color: '#06283D',
                marginBottom: 6,
              }}
            >
              Sayfa bulunamadı
            </Title>
            <Paragraph
              style={{
                color: '#475569',
                textAlign: 'center',
                marginBottom: 12,
              }}
            >
              Aradığınız sayfa mevcut değil.
            </Paragraph>

            <Button
              mode="contained"
              onPress={() => navigation.navigate('Login')}
              buttonColor="#08a189"
              contentStyle={{ paddingVertical: 10 }}
              style={{ borderRadius: 14, marginTop: 6 }}
            >
              Girişe Dön
            </Button>
          </Card.Content>
        </Card>
      </View>
    </View>
  );
}
