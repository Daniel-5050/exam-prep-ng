import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  
  TouchableOpacity,
  TextInput,
} from 'react-native';

import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

// =======================Tempoarary===================


import { createSubjects } from '../firebase/setupQuestions';

export default function DashboardScreen() {
  const [search, setSearch] = useState('');


  type Subject = {
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  bgColor: string;
  route: '/quiz';
};

const subjects = [
  {
    title: 'Mathematics',
    subjectId: 'mathematics',
    icon: 'calculator',
    color: '#2563EB',
    bgColor: '#DBEAFE',
  },
  {
    title: 'English',
    subjectId: 'english',
    icon: 'book',
    color: '#8B5CF6',
    bgColor: '#EDE9FE',
  },
  {
    title: 'Physics',
    subjectId: 'physics',
    icon: 'flash',
    color: '#F97316',
    bgColor: '#FFEDD5',
  },
  {
    title: 'Chemistry',
    subjectId: 'chemistry',
    icon: 'flask',
    color: '#EC4899',
    bgColor: '#FCE7F3',
  },
  {
    title: 'Biology',
    subjectId: 'biology',
    icon: 'leaf',
    color: '#22C55E',
    bgColor: '#DCFCE7',
  },
];

  const filteredSubjects = subjects.filter(subject =>
  subject.title
    .toLowerCase()
    .includes(search.toLowerCase())
);





  return (
  <SafeAreaView style={styles.container}>
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        paddingHorizontal: 20,
        paddingBottom: 120,
      }}
    >
      {/* Header */}

      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>
            Welcome Back 👋
          </Text>

          <Text style={styles.studentName}>
            Daniel Damatie
          </Text>
        </View>

        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.notificationBtn}>
            <Ionicons
              name="notifications-outline"
              size={22}
              color="#2563EB"
            />
          </TouchableOpacity>

          <TouchableOpacity style={styles.avatar}>
            <Text style={styles.avatarText}>
              DD
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Search */}

      <View style={styles.searchContainer}>
        <Ionicons
          name="search"
          size={22}
          color="#94A3B8"
        />

        <TextInput
          placeholder="Search subjects..."
          placeholderTextColor="#94A3B8"
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
      </View>

      {/* Progress */}

      <View style={styles.progressCard}>
        <Text style={styles.progressTitle}>
          Weekly Progress
        </Text>

        <Text style={styles.progressValue}>
          75%
        </Text>

        <Text style={styles.progressSub}>
          15 of 20 quizzes completed this week
        </Text>
      </View>

      {/* Subject Header */}

      <View style={styles.subjectHeader}>
        <View>
          <Text style={styles.sectionTitle}>
            My Subjects
          </Text>

          <Text style={styles.subjectCount}>
            {subjects.length} Subjects Available
          </Text>
        </View>
      </View>

      {/* Subject Grid */}

      <View style={styles.grid}>
  {filteredSubjects.map((item) => (
    <TouchableOpacity
      key={item.subjectId}
      activeOpacity={0.85}
      style={[
        styles.subjectCard,
        {
          backgroundColor: item.bgColor,
        },
      ]}
      onPress={() =>
        router.push({
          pathname: '/quiz',
          params: {
            subject: item.subjectId,
          },
        })
      }
    >
      <View style={styles.subjectIcon}>
        <Ionicons
         name={item.icon as any}
          size={30}
          color={item.color}
        />
      </View>

      <Text
        style={[
          styles.subjectText,
          {
            color: item.color,
          },
        ]}
      >
        {item.title}
      </Text>
    </TouchableOpacity>
  ))}
</View>

      {/* Empty State */}

      {filteredSubjects.length === 0 && (
        <View style={styles.emptyState}>
          <Ionicons
            name="search-outline"
            size={50}
            color="#CBD5E1"
          />

          <Text style={styles.emptyText}>
            No subject found
          </Text>
        </View>
      )}

      {/* Daily Challenge */}

      <TouchableOpacity
        style={styles.studyCard}
        activeOpacity={0.9}
      >
        <View>
          <Text style={styles.studyTitle}>
            Daily Challenge
          </Text>

          <Text style={styles.studySubTitle}>
            Complete today's quiz and earn bonus points.
          </Text>
        </View>

        <Ionicons
          name="arrow-forward-circle"
          size={42}
          color="#2563EB"
        />
      </TouchableOpacity>

{/* ======================Creating Button subjects  startv====================== */}


{/* <TouchableOpacity
  style={{
    backgroundColor: 'green',
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
  }}
  onPress={createSubjects}
>
  <Text
    style={{
      color: '#fff',
      textAlign: 'center',
      fontWeight: 'bold',
    }}
  >
    Create Subjects
  </Text>
</TouchableOpacity> */}
{/* ======================Creating Button subjects  end ====================== */}



    </ScrollView>

    {/* Bottom Navigation */}

 <View style={styles.bottomNav}>
  <TouchableOpacity style={styles.navItem}>
    <View style={styles.activeIconContainer}>
      <Ionicons
        name="home"
        size={24}
        color="#2563EB"
      />
    </View>
    <Text style={styles.activeNavText}>
      Home
    </Text>
  </TouchableOpacity>

  <TouchableOpacity style={styles.navItem}>
    <Ionicons
      name="book-outline"
      size={24}
      color="#94A3B8"
    />
    <Text style={styles.navText}>
      Subjects
    </Text>
  </TouchableOpacity>

  <TouchableOpacity style={styles.navItem}>
    <Ionicons
      name="document-text-outline"
      size={24}
      color="#94A3B8"
    />
    <Text style={styles.navText}>
      Quiz
    </Text>
  </TouchableOpacity>

  <TouchableOpacity style={styles.navItem}>
    <Ionicons
      name="stats-chart-outline"
      size={24}
      color="#94A3B8"
    />
    <Text style={styles.navText}>
      Results
    </Text>
  </TouchableOpacity>

  <TouchableOpacity style={styles.navItem}>
    <Ionicons
      name="person-outline"
      size={24}
      color="#94A3B8"
    />
    <Text style={styles.navText}>
      Profile
    </Text>
  </TouchableOpacity>
</View>
  </SafeAreaView>
);
}

// ===================style=========


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5e9da',
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 25,
    paddingHorizontal: 20,
  },

  greeting: {
    fontSize: 16,
    color: '#64748B',
  },

  studentName: {
    fontSize: 30,
    fontWeight: '800',
    color: '#1E293B',
  },

  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  notificationBtn: {
    width: 45,
    height: 45,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,

    borderWidth: 1,
    borderColor: '#E2E8F0',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,

    elevation: 3,
  },

  notificationBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '',
    justifyContent: 'center',
    alignItems: 'center',
  },

  notificationCount: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },

  avatar: {
    width: 45,
    height: 45,
    borderRadius: 22,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',

    marginHorizontal: 20,
    marginBottom: 25,

    backgroundColor: '#FFFFFF',

    borderRadius: 18,
    paddingHorizontal: 15,

    borderWidth: 1,
    borderColor: '#E2E8F0',

    elevation: 2,
  },

  searchInput: {
    flex: 1,
    height: 55,
    marginLeft: 10,
    fontSize: 16,
    color: '#1E293B',
  },

  progressCard: {
    backgroundColor: '#2563EB',
    borderRadius: 25,
    padding: 24,
    marginHorizontal: 3,
    marginBottom: 30,

    elevation: 6,
  },

  progressTitle: {
    color: '#DBEAFE',
    fontSize: 14,
  },

  progressValue: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: '800',
    marginVertical: 5,
  },

  progressSub: {
    color: '#E0E7FF',
    fontSize: 14,
  },

  subjectHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

    paddingHorizontal: 20,
    marginBottom: 15,
  },

  sectionTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1E293B',
  },

  subjectCount: {
    color: '#64748B',
    fontSize: 13,
    marginTop: 2,
  },

  editText: {
    color: '#2563EB',
    fontSize: 15,
    fontWeight: '700',
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
  },

  subjectCard: {
    width: '48%',
    height: 145,
    borderRadius: 22,

    justifyContent: 'center',
    alignItems: 'center',

    marginBottom: 14,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.08,
    shadowRadius: 5,

    elevation: 4,
  },

  subjectIcon: {
    width: 60,
    height: 60,
    borderRadius: 18,

    backgroundColor: '#FFFFFF',

    justifyContent: 'center',
    alignItems: 'center',

    marginBottom: 12,
  },

  subjectText: {
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
    paddingHorizontal: 10,
  },

  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 30,
  },

  emptyText: {
    marginTop: 10,
    fontSize: 16,
    color: '#94A3B8',
  },

  studyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 30,

    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  studyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
  },

  studySubTitle: {
    color: '#64748B',
    marginTop: 4,
    width: 220,
  },

  showAllBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 15,
  },

  showAllText: {
    color: '#2563EB',
    fontSize: 15,
    fontWeight: '700',
    marginRight: 4,
  },

 bottomNav: {
  flexDirection: 'row',
  justifyContent: 'space-around',
  alignItems: 'center',

  backgroundColor: '#FFFFFF',

  marginTop: 15,
  marginBottom: 2,

  paddingVertical: 8,

  // borderRadius: 22,

  elevation: 12,
  shadowColor: '#000',
  shadowOffset: {
    width: 0,
    height: -2,
  },
  shadowOpacity: 0.08,
  shadowRadius: 10,

  borderWidth: 1,
  borderColor: '#E2E8F0',
},

navItem: {
  alignItems: 'center',
  justifyContent: 'center',
},

activeNavText: {
  fontSize: 11,
  fontWeight: '700',
  color: '#2563EB',
  marginTop: 4,
},


navText: {
  fontSize: 11,
  fontWeight: '500',
  color: '#94A3B8',
  marginTop: 4,
},


activeIconContainer: {
  width: 42,
  height: 42,
  borderRadius: 21,
  backgroundColor: '#EEF4FF',
  justifyContent: 'center',
  alignItems: 'center',
  
},

});