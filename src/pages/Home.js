import React, { useState, useMemo } from 'react';
import { View, FlatList, Text, TouchableOpacity } from 'react-native';
import { Card, Title, Paragraph, Searchbar } from 'react-native-paper';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useDispatch } from 'react-redux';
import { setSelectedProduct } from '../features/productSlice';
import { setSelectedMachine } from '../features/otomatSlice';
import { mockProducts } from '../data/mockProducts';

export default function Home({ navigation }) {
  const dispatch = useDispatch();
  const [input, setInput] = useState(''); // anlık yazılan
  const [query, setQuery] = useState(''); // gerçek arama terimi (Enter veya ikon ile set edilecek)

  // Eğer kullanıcı arama tetiklediyse (query dolu) mock veriyi göster,
  // aksi halde liste boş kalsın (arama yapılmamış).
  const filtered = useMemo(() => {
    const q = query.trim();
    if (!q) return []; // arama yok -> sonuç yok
    return mockProducts; // arama tetiklendi -> her zaman mock sonuç göster
  }, [query, mockProducts]);

  // Her product-machine çifti için ayrı öğe oluştur ve mesafeye göre sırala (en yakın önce)
  const itemsToShow = useMemo(() => {
    if (!filtered || filtered.length === 0) return [];
    const list = filtered.flatMap((p) =>
      p.machines.map((m, idx) => ({
        id: `${p.id}-${idx}`,
        title: p.title,
        price: p.price,
        machineName: m.name,
        machineLocation: m.location,
        distance: typeof m.distance === 'number' ? m.distance : Number.MAX_SAFE_INTEGER
      }))
    );
    return list.sort((a, b) => a.distance - b.distance);
  }, [filtered]);

  // Yeni renderItem: onPress dispatch ve navigate
  const renderItem = ({ item }) => (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={() => {
        // kaydet: ürün bilgisi ve seçili otomat bilgisi
        dispatch(setSelectedProduct({ id: item.id.split('-')[0], title: item.title, price: item.price }));
        dispatch(setSelectedMachine({ name: item.machineName, location: item.machineLocation, distance: item.distance }));
        // navigate to MarketsProductSelect
        navigation.navigate('MarketsProductSelect');
      }}
    >
      <Card
        style={{
          marginTop: 12,
          borderRadius: 12,
          elevation: 4,
          overflow: 'hidden'
        }}
      >
        <Card.Content style={{ paddingVertical: 14, paddingHorizontal: 16 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Title style={{ fontSize: 18, color: '#06283D' }}>{item.title}</Title>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={{ fontWeight: '700', color: '#08a189' }}>{item.price}</Text>
              <Text style={{ fontSize: 12, color: '#6b7280', marginTop: 4 }}>{item.distance} m</Text>
            </View>
          </View>
          <Paragraph style={{ color: '#475569', marginTop: 6 }}>
            {item.machineName} — {item.machineLocation}
          </Paragraph>
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );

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
          overflow: 'hidden'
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
            transform: [{ rotate: '15deg' }]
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
            transform: [{ rotate: '-10deg' }]
          }}
        />

        <Card
          style={{
            width: '100%',
            maxWidth: 640,
            borderRadius: 20,
            elevation: 12,
            backgroundColor: 'rgba(255,255,255,0.98)',
            alignSelf: 'center',
            overflow: 'hidden'
          }}
        >
          <Card.Content style={{ paddingVertical: 18, paddingHorizontal: 20 }}>
            {/* Greeting above the searchbar */}
            <View style={{ marginBottom: 12 }}>
              <Title style={{ fontSize: 22, color: '#06283D', marginBottom: 6 }}>Merhaba Koray,</Title>
              <Paragraph style={{ color: '#475569' }}>Bugün ne almak istersin?</Paragraph>
            </View>

            {/* Searchbar */}
            <Searchbar
              placeholder="Ürün veya kategori ara..."
              onChangeText={setInput}               // sadece input'u güncelle
              value={input}
              // aramayı ikon veya Enter (submit) ile başlat
              onIconPress={() => setQuery(input)}
              onSubmitEditing={() => setQuery(input)}
              icon={() => <MaterialCommunityIcons name="magnify" size={20} color="#6b7280" />}
              style={{ borderRadius: 12, backgroundColor: '#f3f4f6' }}
            />

            {/* Results: show only when user has typed a query */}
            <View style={{ marginTop: 8, maxHeight: 360 }}>
              {query.trim() === '' ? (
                <Paragraph style={{ color: '#6b7280', marginTop: 12, textAlign: 'center' }}>
                  Bir şey aramak için üstteki alana yazın — ürünler burada görünecek.
                </Paragraph>
              ) : (
                <FlatList
                  data={itemsToShow}
                  keyExtractor={(item) => item.id}
                  renderItem={renderItem}
                  showsVerticalScrollIndicator={false}
                  ListEmptyComponent={() => (
                    <Paragraph style={{ color: '#6b7280', marginTop: 12, textAlign: 'center' }}>
                      Arama sonuçlarında ürün bulunamadı.
                    </Paragraph>
                  )}
                  contentContainerStyle={{ paddingBottom: 12 }}
                />
              )}
            </View>
          </Card.Content>
        </Card>
      </View>
    </View>
  );
}
