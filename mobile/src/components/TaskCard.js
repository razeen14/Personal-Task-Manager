import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const TaskCard = ({ task, onToggleStatus, onDelete }) => {
  const done = task.status === 'Completed';
  const date = task.createdAt
    ? new Date(task.createdAt._seconds * 1000).toLocaleDateString()
    : '';

  return (
    <View style={[styles.card, done && styles.cardDone]}>
      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.check, done && styles.checkDone]}
          onPress={() => onToggleStatus(task)}
          accessibilityLabel={done ? 'Mark pending' : 'Mark complete'}
        >
          {done ? <Text style={styles.tick}>V</Text> : null}
        </TouchableOpacity>
        <View style={styles.info}>
          <Text style={[styles.title, done && styles.titleDone]} numberOfLines={2}>
            {task.title}
          </Text>
          <View style={[styles.badge, done ? styles.badgeDone : styles.badgePending]}>
            <Text style={styles.badgeText}>{task.status}</Text>
          </View>
        </View>
      </View>

      {task.description ? (
        <Text style={styles.desc} numberOfLines={2}>{task.description}</Text>
      ) : null}

      <View style={styles.footer}>
        <Text style={styles.date}>{date}</Text>
        <TouchableOpacity onPress={() => onDelete(task.id)} style={styles.del}>
          <Text style={styles.delText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    borderLeftWidth: 4,
    borderLeftColor: '#6366F1',
  },
  cardDone: { borderLeftColor: '#10B981', opacity: 0.8 },
  row: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 6 },
  check: {
    width: 24, height: 24, borderRadius: 6,
    borderWidth: 2, borderColor: '#6366F1',
    marginRight: 12, alignItems: 'center', justifyContent: 'center',
  },
  checkDone: { backgroundColor: '#10B981', borderColor: '#10B981' },
  tick: { color: '#fff', fontWeight: '700', fontSize: 13 },
  info: { flex: 1 },
  title: { fontSize: 16, fontWeight: '600', color: '#111827' },
  titleDone: { textDecorationLine: 'line-through', color: '#9CA3AF' },
  badge: {
    marginTop: 4, alignSelf: 'flex-start',
    paddingHorizontal: 8, paddingVertical: 2, borderRadius: 20,
  },
  badgePending: { backgroundColor: '#FEF3C7' },
  badgeDone: { backgroundColor: '#D1FAE5' },
  badgeText: { fontSize: 11, fontWeight: '600', color: '#374151' },
  desc: { fontSize: 14, color: '#6B7280', marginLeft: 36, marginBottom: 8 },
  footer: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginLeft: 36,
  },
  date: { fontSize: 12, color: '#9CA3AF' },
  del: { paddingVertical: 4, paddingHorizontal: 10, borderRadius: 6, backgroundColor: '#FEE2E2' },
  delText: { fontSize: 12, fontWeight: '600', color: '#DC2626' },
});

export default TaskCard;
