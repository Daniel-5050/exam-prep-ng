import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Alert,
} from 'react-native';

import { router, useLocalSearchParams } from 'expo-router';

import Timer from '../components/Timer';

import { mathematicsQuestions } from '../data/mathematicsQuestions';
import { englishQuestions } from '../data/englishQuestions';
import { physicsQuestions } from '../data/physicsQuestions';
import { chemistryQuestions } from '../data/chemistryQuestions';
import { biologyQuestions } from '../data/biologyQuestions';



export default function QuizScreen() {
  const { subject } = useLocalSearchParams();

  let questions = mathematicsQuestions;



if (subject === 'english') {
  questions = englishQuestions;
} else if (subject === 'physics') {
  questions = physicsQuestions;
} else if (subject === 'chemistry') {
  questions = chemistryQuestions;
} else if (subject === 'biology') {
  questions = biologyQuestions;
}

const [currentQuestionIndex, setCurrentQuestionIndex] =
  useState(0);

const [score, setScore] = useState(0);

const [showResult, setShowResult] =
  useState(false);

const [selectedAnswer, setSelectedAnswer] =
  useState<string | null>(null);

const [wrongAnswers, setWrongAnswers] =
  useState<any[]>([]);

const currentQuestion =
  questions[currentQuestionIndex];

const weakAreas = [
  ...new Set(
    wrongAnswers.map(
      item => item.topic
    )
  ),
];

  const goToNextQuestion = () => {
    if (!selectedAnswer) {
      Alert.alert(
        'Select Answer',
        'Please select an answer before proceeding.'
      );
      return;
    }

    const nextQuestion =
      currentQuestionIndex + 1;

   if (
  selectedAnswer ===
  currentQuestion.answer
) {
  setScore(prev => prev + 1);
} else {
  setWrongAnswers(prev => [
    ...prev,
    currentQuestion,
  ]);
}

    if (nextQuestion < questions.length) {
      setCurrentQuestionIndex(nextQuestion);
      setSelectedAnswer(null);
    } else {
      setShowResult(true);
    }
  };

  

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setShowResult(false);
    setSelectedAnswer(null);
  };

  if (showResult) {
   return (
  <View style={styles.resultContainer}>
    {/* Score Circle */}
    <View style={styles.scoreCircle}>
      <Text style={styles.scorePercent}>
        {Math.round((score / questions.length) * 100)}%
      </Text>

      <Text style={styles.scoreFraction}>
        {score}/{questions.length}
      </Text>
    </View>

    {/* Result Status */}
    <Text style={styles.resultEmoji}>
      🎯
    </Text>

    <Text style={styles.resultHeading}>
      Quiz Completed!
    </Text>

    <Text style={styles.resultSubHeading}>
      ExamPrep NG • CBT Practice
    </Text>

    {/* Stats Row */}
    <View style={styles.statsGrid}>
      <View style={styles.statBox}>
        <Text style={styles.statNumber}>
          {score}
        </Text>
        <Text style={styles.statLabel}>
          Correct
        </Text>
      </View>

      <View style={styles.statBox}>
        <Text style={styles.statNumber}>
          {questions.length - score}
        </Text>
        <Text style={styles.statLabel}>
          Wrong
        </Text>
      </View>

      <View style={styles.statBox}>
        <Text style={styles.statNumber}>
          +{score * 20}
        </Text>
        <Text style={styles.statLabel}>
          Points
        </Text>
      </View>

      <View style={styles.statBox}>
        <Text style={styles.statNumber}>
          {Math.round(
            (score / questions.length) * 100
          )}
          %
        </Text>
        <Text style={styles.statLabel}>
          Score
        </Text>
      </View>
    </View>

    {/* Recommendation */}
   <View style={styles.aiCard}>
  <Text style={styles.aiTitle}>
    🤖 AI Recommendation
  </Text>

  {weakAreas.length > 0 ? (
    <>
      <Text style={styles.aiText}>
        Focus more on the following topics:
      </Text>

      {weakAreas.map((topic, index) => (
        <Text
          key={index}
          style={styles.aiWeakArea}
        >
          • {topic}
        </Text>
      ))}

      <Text style={styles.aiText}>
        Practice more questions in these areas
        before taking your next CBT test.
      </Text>
    </>
  ) : (
    <Text style={styles.aiExcellent}>
      🎉 Excellent Performance! You have no
      identified weak areas. Keep practicing
      to maintain your high score.
    </Text>
  )}
</View>

    {/* Action Buttons */}
    <Pressable
      style={styles.retryButton}
      onPress={restartQuiz}
    >
      <Text style={styles.retryButtonText}>
        ↻ Retry Test
      </Text>
    </Pressable>

    <View style={styles.actionRow}>
     <Pressable
  style={styles.dashboardButton}
  onPress={() => router.push('/dashboard')}
>
  <Text style={styles.dashboardText}>
    Dashboard
  </Text>
</Pressable>

      <Pressable style={styles.shareButton}>
        <Text style={styles.shareText}>
          Share
        </Text>
      </Pressable>
    </View>
  </View>
);
  }

  return (
  <View style={styles.container}>
    {/* Header */}
    <View style={styles.headerCard}>
      <Text style={styles.headerTitle}>
        🧠 Quiz Challenge
      </Text>

      <Text style={styles.headerSubtitle}>
        Question {currentQuestionIndex + 1} of {questions.length}
      </Text>
    </View>

    {/* Stats */}
    <View style={styles.statsCard}>
      <View>
        <Text style={styles.statsLabel}>Score</Text>
        <Text style={styles.statsValue}>{score}</Text>
      </View>

      <Timer
        duration={1800} // 30 minutes
        onTimeUp={() => setShowResult(true)}
      />
    </View>

    {/* Question */}
    <View style={styles.questionCard}>
      <Text style={styles.question}>
        {currentQuestion.question}
      </Text>
    </View>

    {/* Options */}
   {currentQuestion.options.map((option, index) => {
  const labels = ['A', 'B', 'C', 'D'];
  const isSelected = selectedAnswer === option;

 return (
  <Pressable
    key={option}
    style={[
      styles.option,
      isSelected && styles.selectedOption,
    ]}
    onPress={() => setSelectedAnswer(option)}
  >
    {/* Option Label */}
    <View style={styles.optionBadge}>
      <Text style={styles.optionBadgeText}>
        {labels[index]}
      </Text>
    </View>

    {/* Option Text */}
    <Text
      style={[
        styles.optionText,
        isSelected &&
          styles.selectedOptionText,
      ]}
    >
      {option}
    </Text>

    {/* Radio Indicator */}
    <View
      style={[
        styles.radioCircle,
        isSelected &&
          styles.radioCircleSelected,
      ]}
    >
      {isSelected && (
        <View
          style={styles.radioInnerCircle}
        />
      )}
    </View>
  </Pressable>
);
})}

    {/* Submit Button */}
  
 <View style={styles.buttonContainer}>
  <Pressable
    style={[
      styles.previousButton,
      currentQuestionIndex === 0 &&
        styles.disabledButton,
    ]}
    disabled={currentQuestionIndex === 0}
    onPress={() => {
      if (currentQuestionIndex > 0) {
        setCurrentQuestionIndex(
          currentQuestionIndex - 1
        );
        setSelectedAnswer(null);
      }
    }}
  >
    <Text style={styles.previousButtonText}>
      Previous
    </Text>
  </Pressable>

  <Pressable
    style={styles.submitButton}
    onPress={goToNextQuestion}
  >
    <Text style={styles.submitButtonText}>
      {currentQuestionIndex ===
      questions.length - 1
        ? 'Submit Exam'
        : 'Next'}
    </Text>
  </Pressable>
</View>



  </View>
);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F7FF',
    paddingHorizontal: 20,
    paddingTop: 40,
  },

  headerCard: {
    backgroundColor: '#5B5FEF',
    padding: 25,
    borderRadius: 30,
    marginBottom: 12,
    height:120,
  },

  radioInnerCircle: {
  width: 8,
  height: 8,
  borderRadius: 4,
  backgroundColor: '#FFFFFF',
  alignSelf: 'center',
  marginTop: 5,
},

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
  },

  headerSubtitle: {
    color: '#E8E9FF',
    marginTop: 4,
    fontSize: 13,
  },

  statsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 3,
  },

  statsLabel: {
    color: '#999',
    fontSize: 13,
  },

  statsValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#5B5FEF',
  },

  questionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 18,
    marginBottom: 15,
    elevation: 2,
  },

  question: {
    fontSize: 17,
    fontWeight: '700',
    color: '#222',
    textAlign: 'center',
    lineHeight: 24,
  },

  option: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
  },

  selectedOption: {
    borderColor: '#5B5FEF',
    backgroundColor: '#EEF2FF',
  },

  optionBadge: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#5B5FEF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  optionBadgeText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
  },

  optionText: {
    flex: 1,
    fontSize: 15,
    color: '#333',
    fontWeight: '500',
  },

  selectedOptionText: {
    color: '#5B5FEF',
    fontWeight: '700',
  },

  radioCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#D1D5DB',
  },

  radioCircleSelected: {
    backgroundColor: '#5B5FEF',
    borderColor: '#5B5FEF',
  },

  buttonContainer: {
    flexDirection: 'row',
    marginTop: 20,
    marginBottom: 20,
  },

  previousButton: {
  flex: 1,
  backgroundColor: '#FFFFFF',
  paddingVertical: 15,
  // borderRadius: 14,
  marginRight: 8,
  justifyContent: 'center',
  alignItems: 'center',
  height:50,
  borderWidth: 2,
  borderColor: '#2563EB',
},

  previousButtonText: {
    color: '#5B5FEF',
    fontSize: 15,
    fontWeight: '700',
  },

  submitButton: {
    flex: 1,
    backgroundColor: '#5B5FEF',
    paddingVertical: 15,
    // borderRadius: 14,
    marginLeft: 8,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },

  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },

  disabledButton: {
    opacity: 0.4,
  },

  resultCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    marginTop: 100,
  },

  resultTitle: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 12,
    color: '#222',
  },

  finalScore: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#5B5FEF',
  },

  resultText: {
    marginTop: 8,
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
  },

  restartButton: {
    backgroundColor: '#5B5FEF',
    marginTop: 20,
    paddingVertical: 14,
    paddingHorizontal: 35,
    borderRadius: 14,
  },

  restartButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },


  resultContainer: {
  flex: 1,
  backgroundColor: '#F6F7FF',
  paddingHorizontal: 20,
  paddingTop: 40,
},



scoreCircle: {
  width: 130,
  height: 130,
  borderRadius: 65,
  borderWidth: 6,
  borderColor: '#2563EB',
  justifyContent: 'center',
  alignItems: 'center',
  alignSelf: 'center',
  backgroundColor: '#FFFFFF',
},

  scorePercent: {
  fontSize: 34,
  fontWeight: '800',
  color: '#2563EB',
},

scoreFraction: {
  color: '#64748B',
  marginTop: 4,
},

resultEmoji: {
  fontSize: 40,
  textAlign: 'center',
  marginTop: 20,
},

resultHeading: {
  fontSize: 28,
  fontWeight: '800',
  textAlign: 'center',
  color: '#111827',
  marginTop: 10,
},


resultSubHeading: {
  textAlign: 'center',
  color: '#64748B',
  marginTop: 6,
  marginBottom: 25,
},

statsGrid: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  marginBottom: 25,
},


statBox: {
  width: '23%',
  backgroundColor: '#FFFFFF',
  paddingVertical: 15,
  borderRadius: 16,
  alignItems: 'center',
  elevation: 2,
},

statNumber: {
  fontSize: 20,
  fontWeight: '800',
  color: '#2563EB',
},


statLabel: {
  fontSize: 12,
  color: '#64748B',
  marginTop: 4,
},

aiCard: {
  backgroundColor: '#7C3AED',
  padding: 18,
  borderRadius: 20,
  marginBottom: 20,
},

aiTitle: {
  color: '#FFFFFF',
  fontSize: 16,
  fontWeight: '700',
  marginBottom: 8,
},

aiText: {
  color: '#EDE9FE',
  lineHeight: 22,
},

retryButton: {
  backgroundColor: '#2563EB',
  paddingVertical: 16,
  borderRadius: 16,
  alignItems: 'center',
  marginBottom: 15,
},

retryButtonText: {
  color: '#FFFFFF',
  fontWeight: '700',
  fontSize: 16,
},

actionRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
},

dashboardButton: {
  flex: 1,
  backgroundColor: '#FFFFFF',
  borderWidth: 1,
 borderColor: '#2563EB',
  paddingVertical: 15,
  borderRadius: 16,
  alignItems: 'center',
  marginRight: 8,
},

dashboardText: {
  color: '#111827',
  fontWeight: '700',
},

shareButton: {
  flex: 1,
  backgroundColor: '#ECFDF5',
  borderWidth: 1,
  borderColor: '#10B981',
  paddingVertical: 15,
  borderRadius: 16,
  alignItems: 'center',
  marginLeft: 8,
},

shareText: {
  color: '#10B981',
  fontWeight: '700',
},

aiWeakArea: {
  fontSize: 15,
  color: '#DC2626',
  fontWeight: '600',
  marginBottom: 5,
},

aiExcellent: {
  fontSize: 15,
  color: '#16A34A',
  fontWeight: '600',
  textAlign: 'center',
},


});