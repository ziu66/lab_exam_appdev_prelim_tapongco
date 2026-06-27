import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
  SafeAreaView,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { Feather } from '@expo/vector-icons';

const categoryIcons: Record<string, string> = {
  Food: '🍟',
  Transpo: '🚗',
  Bills: '💵',
};

const defaultExpenses = [
  { id: 'default-1', title: 'Jollibee Lunch', category: 'Food', amount: 180, icon: '🍟' },
  { id: 'default-2', title: 'Angkas Ride', category: 'Transpo', amount: 95, icon: '🚗' },
  { id: 'default-3', title: 'Meralco Bill', category: 'Bills', amount: 1500, icon: '💵' },
];

type Expense = {
  id: string;
  title: string;
  category: string;
  amount: number;
  icon: string;
};

export default function HomeScreen() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Food');
  const [selectedFilter, setSelectedFilter] = useState('All');

  const allExpenses = [...defaultExpenses, ...expenses];

  const filtered = selectedFilter === 'All'
    ? allExpenses
    : allExpenses.filter((e) => e.category === selectedFilter);

  const total = filtered.reduce((sum, e) => sum + e.amount, 0);

  function addExpense() {
    const parsed = parseFloat(amount);
    if (!title.trim()) {
      Alert.alert('Missing Input', 'Please enter an item name.');
      return;
    }
    if (isNaN(parsed) || parsed <= 0) {
      Alert.alert('Invalid Amount', 'Please enter a valid amount greater than 0.');
      return;
    }
    setExpenses((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        title: title.trim(),
        category: selectedCategory,
        amount: parsed,
        icon: categoryIcons[selectedCategory],
      },
    ]);
    setTitle('');
    setAmount('');
  }

  function removeExpense(id: string) {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }

  const listHeader = (
    <>
      <View style={styles.totalCard}>
        <Text style={styles.totalLabel}>TOTAL ({selectedFilter.toUpperCase()})</Text>
        <Text style={styles.totalAmount}>₱{total.toFixed(2)}</Text>
      </View>

      <View style={styles.form}>
        <TextInput
          placeholder="Item (Baon, Pamasahe)"
          style={styles.input}
          value={title}
          onChangeText={setTitle}
        />
        <TextInput
          placeholder="Amount (₱)"
          keyboardType="numeric"
          style={styles.input}
          value={amount}
          onChangeText={setAmount}
        />
        <Text style={styles.label}>SELECT CATEGORY:</Text>
        <View style={styles.categoryRow}>
          {['Food', 'Transpo', 'Bills'].map((cat) => (
            <TouchableOpacity
              key={cat}
              onPress={() => setSelectedCategory(cat)}
              style={[styles.categoryBtn, selectedCategory === cat && styles.categoryActive]}
            >
              <Text style={[styles.categoryText, selectedCategory === cat && { color: '#fff', fontWeight: 'bold' }]}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <TouchableOpacity style={styles.addBtn} onPress={addExpense}>
          <Text style={styles.addText}>+ Add Expense</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.filterRow}>
        {['All', 'Food', 'Transpo', 'Bills'].map((f) => (
          <TouchableOpacity
            key={f}
            onPress={() => setSelectedFilter(f)}
            style={[styles.filterBtn, selectedFilter === f && styles.filterActive]}
          >
            <Text style={[styles.filterText, selectedFilter === f && { color: '#fff' }]}>
              {f}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Expense Tracker</Text>
      </View>

      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.inner}>
          <FlatList
            data={filtered}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingBottom: 20 }}
            ListHeaderComponent={listHeader}
            ListEmptyComponent={
              <Text style={styles.emptyText}>No expenses found.</Text>
            }
            renderItem={({ item }) => (
              <View style={styles.card}>
                <Text style={styles.emoji}>{item.icon}</Text>
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={styles.cardTitle}>{item.title}</Text>
                  <Text style={styles.cardSub}>{item.category}</Text>
                </View>
                <Text style={styles.price}>₱{item.amount.toFixed(2)}</Text>
                {!item.id.startsWith('default-') && (
                  <TouchableOpacity style={styles.deleteBtn} onPress={() => removeExpense(item.id)}>
                    <Feather name="x" size={20} color="#ef4444" />
                  </TouchableOpacity>
                )}
              </View>
            )}
          />
        </View>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },

  header: {
    backgroundColor: '#333',
    padding: 18,
  },

  headerTitle: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 22,
  },

  inner: {
    flex: 1,
    paddingHorizontal: 16,
    paddingBottom: 16,
  },

  totalCard: {
    backgroundColor: '#10b981',
    borderRadius: 14,
    padding: 22,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },

  totalLabel: {
    color: '#e6fffa',
    fontSize: 14,
    textTransform: 'uppercase',
  },

  totalAmount: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 32,
    marginTop: 8,
  },

  form: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
  },

  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    paddingHorizontal: 15,
    height: 50,
    marginBottom: 15,
    backgroundColor: '#f9fafb',
  },

  label: {
    fontWeight: '700',
    marginBottom: 10,
  },

  categoryRow: {
    flexDirection: 'row',
    gap: 8,
  },

  categoryBtn: {
    flex: 1,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#d1d5db',
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingVertical: 12,
  },

  categoryActive: {
    backgroundColor: '#3b82f6',
    borderColor: '#3b82f6',
  },

  categoryText: {
    color: '#333',
  },

  addBtn: {
    backgroundColor: '#1f2937',
    marginTop: 20,
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },

  addText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },

  filterRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 12,
  },

  filterBtn: {
    backgroundColor: '#e5e7eb',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
  },

  filterActive: {
    backgroundColor: '#1f2937',
  },

  filterText: {
    color: '#333',
    fontWeight: '600',
  },

  emptyText: {
    color: '#9ca3af',
    textAlign: 'center',
    marginTop: 20,
  },

  card: {
    backgroundColor: '#fff',
    marginBottom: 14,
    borderRadius: 18,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },

  emoji: {
    fontSize: 24,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
  },

  cardSub: {
    color: '#888',
    marginTop: 3,
  },

  price: {
    color: '#ef4444',
    fontWeight: 'bold',
    fontSize: 16,
    marginRight: 8,
  },

  deleteBtn: {
    padding: 4,
  },
});
