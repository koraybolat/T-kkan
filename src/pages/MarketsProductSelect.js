import React, { useMemo, useState } from 'react';
import { View, FlatList } from 'react-native';
import { Card, Title, Paragraph, Button, List, Badge, Searchbar, IconButton, Text } from 'react-native-paper';
import { useSelector } from 'react-redux';
import { mockProducts } from '../data/mockProducts';

export default function MarketsProductSelect({ navigation }) {
  const selectedProduct = useSelector((s) => s.product.selectedProduct);
  const selectedMachine = useSelector((s) => s.otomat.selectedMachine);
  const [filter, setFilter] = useState('');

  // Local list of selected products (start with redux-selected one if present)
  const [selectedProducts, setSelectedProducts] = useState(() =>
    selectedProduct ? [{ id: selectedProduct.id, title: selectedProduct.title, price: selectedProduct.price }] : []
  );

  // find products available in the selected machine
  const productsInMachine = useMemo(() => {
    if (!selectedMachine) return [];
    return mockProducts
      .filter((p) => p.machines.some((m) => m.name === selectedMachine.name))
      .map((p) => {
        // find distance from that machine entry
        const m = p.machines.find((mm) => mm.name === selectedMachine.name);
        return {
          id: p.id,
          title: p.title,
          price: p.price,
          distance: m?.distance ?? null
        };
      })
      .sort((a, b) => (a.title > b.title ? 1 : -1));
  }, [selectedMachine]);

  // apply filter and exclude already selectedProducts (so they disappear from the list below)
  const ordered = useMemo(() => {
    const q = (filter || '').trim().toLowerCase();
    const visible = q ? productsInMachine.filter((p) => p.title.toLowerCase().includes(q)) : productsInMachine;
    const selectedIds = new Set(selectedProducts.map((p) => p.id));
    // exclude selectedProducts from visible list
    return visible.filter((p) => !selectedIds.has(p.id));
  }, [productsInMachine, selectedProducts, filter]);

  // add item to selectedProducts (called when tapping an item in the list)
  function addToSelected(item) {
    setSelectedProducts((prev) => {
      if (prev.some((p) => p.id === item.id)) return prev;
      return [...prev, { id: item.id, title: item.title, price: item.price }];
    });
  }

  // remove from selectedProducts (drop)
  function removeFromSelected(id) {
    setSelectedProducts((prev) => prev.filter((p) => p.id !== id));
  }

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
            {/* header: back button (sol), title ortada */}
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
              <IconButton
                icon="arrow-left"
                size={20}
                onPress={() => navigation.navigate('Home')}
                style={{ margin: 0 }}
              />
              <View style={{ flex: 1, alignItems: 'center' }}>
                <Title style={{ fontSize: 20, color: '#06283D' }}>
                  {selectedMachine ? `${selectedMachine.name} — ${selectedMachine.location}` : 'Otomat seçilmedi'}
                </Title>
                <Paragraph style={{ color: '#475569', marginTop: 2 }}>
                  {selectedMachine ? 'Bu otomat içindeki ürünler:' : 'Önce bir otomat seçin.'}
                </Paragraph>
              </View>
              {/* boş alan sağda denge için */}
              <View style={{ width: 40 }} />
            </View>

            {/* Selected products area (chips-like) */}
            <View style={{ marginBottom: 12, flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {selectedProducts.map((p) => (
                <View
                  key={p.id}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    backgroundColor: 'rgba(8,161,137,0.06)',
                    paddingHorizontal: 8,
                    paddingVertical: 6,
                    borderRadius: 14,
                    marginRight: 8,
                    marginBottom: 8
                  }}
                >
                  {/* red drop icon (left) */}
                  <IconButton
                    icon="close-circle"
                    size={18}
                    iconColor="#ef4444"
                    onPress={() => removeFromSelected(p.id)}
                    style={{ margin: 0 }}
                  />
                  <Text style={{ marginHorizontal: 6, color: '#06283D', fontWeight: '600' }}>{p.title}</Text>
                  {/* green cute icon (right) */}
                  <IconButton icon="checkbox-marked-circle" size={18} iconColor="#08a189" onPress={() => {}} style={{ margin: 0 }} />
                </View>
              ))}
            </View>

            {/* minimal searchbar */}
            <View style={{ marginBottom: 8 }}>
              <Searchbar
                placeholder="Ürün adıyla filtrele"
                onChangeText={setFilter}
                value={filter}
                style={{ borderRadius: 8, backgroundColor: '#fff' }}
              />
            </View>

            {/* list shows other products in the machine (selected products excluded) */}
            <FlatList
              data={ordered}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <List.Item
                  title={item.title}
                  description={`${item.price}${item.distance ? ` • ${item.distance} m` : ''}`}
                  onPress={() => {
                    // add to selected list and item will disappear from below (due to ordered calculation)
                    addToSelected(item);
                  }}
                  left={() => <List.Icon icon="cube-outline" />}
                />
              )}
              ListEmptyComponent={() => (
                <Paragraph style={{ color: '#6b7280', marginTop: 12, textAlign: 'center' }}>
                  {selectedProducts.length ? 'Bu otomat içinde başka ürün bulunmuyor.' : 'Önce bir otomat seçin.'}
                </Paragraph>
              )}
              ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
            />

            {/* mock "Sepete ekle" uses selectedProducts */}
            <Button
              mode="contained"
              onPress={() => {
                console.log('Mock: Add to cart', selectedProducts, selectedMachine);
              }}
              buttonColor="#071733"
              style={{ marginTop: 12, borderRadius: 10, alignSelf: 'stretch' }}
              contentStyle={{ paddingVertical: 6 }}
              labelStyle={{ color: '#fff', fontWeight: '600' }}
            >
              Sepete ekle
            </Button>
          </Card.Content>
        </Card>
      </View>
    </View>
  );
}
