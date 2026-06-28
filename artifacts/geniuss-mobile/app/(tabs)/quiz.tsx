import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Animated,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { GeniussOwl } from "@/components/GeniussOwl";
import { useApp } from "@/contexts/AppContext";

type QuizState = "idle" | "correct" | "wrong";
type QuestionType = "mcq" | "truefalse" | "fill" | "order" | "listen" | "speak";

interface Question {
  type: QuestionType;
  question: string;
  options?: string[];
  answer?: number | boolean | string;
  words?: string[];
}

const QUESTIONS: Question[] = [
  {
    type: "mcq",
    question: "What does 'Hello' mean?",
    options: ["Goodbye", "Hi there", "Thank you", "I'm sorry"],
    answer: 1,
  },
  {
    type: "truefalse",
    question: "'Apple' is a type of fruit.",
    answer: true,
  },
  {
    type: "fill",
    question: "The capital of England is ___.",
    answer: "london",
  },
  {
    type: "order",
    question: "Arrange the words to form a sentence:",
    words: ["name", "My", "is", "Alex"],
    answer: "My name is Alex",
  },
  {
    type: "listen",
    question: "Listen and choose what you heard:",
    options: [
      "Good morning!",
      "Good evening!",
      "Good night!",
      "Goodbye!",
    ],
    answer: 0,
  },
  {
    type: "speak",
    question: "Say this sentence aloud:",
    answer: "How are you today?",
  },
  {
    type: "mcq",
    question: "Which sentence is correct?",
    options: [
      "She go to school",
      "She goes to school",
      "She going to school",
      "She gone to school",
    ],
    answer: 1,
  },
  {
    type: "truefalse",
    question: "'Run' is a verb.",
    answer: true,
  },
  {
    type: "fill",
    question: "I ___ a student at university.",
    answer: "am",
  },
  {
    type: "order",
    question: "Arrange the words:",
    words: ["you", "How", "are", "today"],
    answer: "How are you today",
  },
];

const TOTAL_QUESTIONS = 10;

function ProgressBar({ progress }: { progress: number }) {
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(anim, {
      toValue: progress,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [progress]);

  return (
    <View style={pbStyles.track}>
      <Animated.View
        style={[
          pbStyles.fill,
          {
            width: anim.interpolate({
              inputRange: [0, 1],
              outputRange: ["0%", "100%"],
            }),
          },
        ]}
      />
    </View>
  );
}

const pbStyles = StyleSheet.create({
  track: {
    flex: 1,
    height: 14,
    backgroundColor: "#E5E7EB",
    borderRadius: 99,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    backgroundColor: "#58CC02",
    borderRadius: 99,
  },
});

export default function QuizScreen() {
  const insets = useSafeAreaInsets();
  const { addXP, loseHeart, hearts } = useApp();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [quizState, setQuizState] = useState<QuizState>("idle");
  const [fillAnswer, setFillAnswer] = useState("");
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [selectedBool, setSelectedBool] = useState<boolean | null>(null);
  const [orderedWords, setOrderedWords] = useState<string[]>([]);
  const [availableWords, setAvailableWords] = useState<string[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [finished, setFinished] = useState(false);
  const [score, setScore] = useState(0);

  const panelAnim = useRef(new Animated.Value(200)).current;
  const owlBounce = useRef(new Animated.Value(1)).current;
  const shakeAnim = useRef(new Animated.Value(0)).current;
  const autoAdvanceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const question = QUESTIONS[currentIndex % QUESTIONS.length];
  const progress = currentIndex / TOTAL_QUESTIONS;

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  useEffect(() => {
    if (question.type === "order" && question.words) {
      setAvailableWords([...question.words].sort(() => Math.random() - 0.5));
      setOrderedWords([]);
    }
    setFillAnswer("");
    setSelectedOption(null);
    setSelectedBool(null);
    setIsSpeaking(false);
  }, [currentIndex]);

  const showPanel = useCallback((state: QuizState) => {
    Animated.spring(panelAnim, {
      toValue: 0,
      useNativeDriver: true,
      tension: 60,
      friction: 10,
    }).start();
    if (state === "correct") {
      Animated.sequence([
        Animated.timing(owlBounce, {
          toValue: 1.2,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.timing(owlBounce, {
          toValue: 1,
          duration: 150,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.sequence([
        Animated.timing(shakeAnim, { toValue: 10, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: -10, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 6, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: -6, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 0, duration: 60, useNativeDriver: true }),
      ]).start();
    }
  }, [panelAnim, owlBounce, shakeAnim]);

  const hidePanel = useCallback(() => {
    Animated.timing(panelAnim, {
      toValue: 200,
      duration: 200,
      useNativeDriver: true,
    }).start();
  }, [panelAnim]);

  const handleResult = useCallback(
    (correct: boolean) => {
      if (quizState !== "idle") return;
      const state: QuizState = correct ? "correct" : "wrong";
      setQuizState(state);
      showPanel(state);

      if (correct) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        setScore((s) => s + 1);
        addXP(10);
      } else {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        loseHeart();
      }

      autoAdvanceTimer.current = setTimeout(() => {
        handleAdvance();
      }, 2200);
    },
    [quizState, showPanel, addXP, loseHeart]
  );

  const handleAdvance = useCallback(() => {
    if (autoAdvanceTimer.current) {
      clearTimeout(autoAdvanceTimer.current);
      autoAdvanceTimer.current = null;
    }
    hidePanel();
    setTimeout(() => {
      setQuizState("idle");
      if (currentIndex + 1 >= TOTAL_QUESTIONS) {
        setFinished(true);
      } else {
        setCurrentIndex((i) => i + 1);
      }
    }, 220);
  }, [currentIndex, hidePanel]);

  const checkMcq = () => {
    if (selectedOption === null) return;
    handleResult(selectedOption === question.answer);
  };

  const checkTrueFalse = (value: boolean) => {
    setSelectedBool(value);
    handleResult(value === question.answer);
  };

  const checkFill = () => {
    const userAnswer = fillAnswer.trim().toLowerCase();
    const correct = (question.answer as string).toLowerCase();
    handleResult(userAnswer === correct);
  };

  const checkOrder = () => {
    const user = orderedWords.join(" ");
    handleResult(user === question.answer);
  };

  const addWord = (word: string, idx: number) => {
    if (quizState !== "idle") return;
    setOrderedWords((prev) => [...prev, word]);
    setAvailableWords((prev) => prev.filter((_, i) => i !== idx));
  };

  const removeWord = (word: string, idx: number) => {
    if (quizState !== "idle") return;
    setAvailableWords((prev) => [...prev, word]);
    setOrderedWords((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSpeak = async () => {
    setIsSpeaking(true);
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await new Promise((r) => setTimeout(r, 2000));
    setIsSpeaking(false);
    handleResult(true);
  };

  if (finished) {
    return (
      <View
        style={[
          finStyles.container,
          { paddingTop: topPad + 20, paddingBottom: bottomPad + 20 },
        ]}
      >
        <GeniussOwl mood="happy" size={140} />
        <Text style={finStyles.title}>Lesson Complete!</Text>
        <Text style={finStyles.score}>
          {score}/{TOTAL_QUESTIONS} correct
        </Text>
        <View style={finStyles.xpBadge}>
          <Text style={finStyles.xpText}>+{score * 10} XP</Text>
        </View>
        <TouchableOpacity
          style={finStyles.continueBtn}
          onPress={() => {
            setFinished(false);
            setCurrentIndex(0);
            setScore(0);
          }}
          activeOpacity={0.85}
        >
          <Text style={finStyles.continueBtnText}>Practice Again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const isIdle = quizState === "idle";

  return (
    <View style={[styles.container, { paddingTop: topPad }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <Ionicons name="close" size={24} color="#6B7280" />
        </TouchableOpacity>
        <ProgressBar progress={progress} />
        <View style={styles.heartsRow}>
          <Ionicons name="heart" size={20} color="#FF4B4B" />
          <Text style={styles.heartsText}>{hearts}</Text>
        </View>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={[styles.content, { paddingBottom: bottomPad + 140 }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Mascot */}
        <Animated.View
          style={{
            alignItems: "center",
            transform: [
              { scale: owlBounce },
              { translateX: shakeAnim },
            ],
          }}
        >
          <GeniussOwl
            mood={quizState === "correct" ? "happy" : quizState === "wrong" ? "sad" : "neutral"}
            size={100}
          />
        </Animated.View>

        {/* Question type badge */}
        <View style={styles.typeBadge}>
          <Text style={styles.typeText}>{getTypeLabel(question.type)}</Text>
        </View>

        {/* Question */}
        <Text style={styles.questionText}>{question.question}</Text>

        {/* Question UI */}
        {question.type === "mcq" && (
          <View style={styles.optionsGrid}>
            {question.options?.map((opt, i) => (
              <TouchableOpacity
                key={i}
                style={[
                  styles.optionBtn,
                  selectedOption === i && styles.optionBtnSelected,
                  !isIdle && i === question.answer && styles.optionBtnCorrect,
                  !isIdle && selectedOption === i && i !== question.answer && styles.optionBtnWrong,
                ]}
                onPress={() => isIdle && setSelectedOption(i)}
                activeOpacity={0.8}
                disabled={!isIdle}
              >
                <Text
                  style={[
                    styles.optionText,
                    selectedOption === i && styles.optionTextSelected,
                    !isIdle && i === question.answer && styles.optionTextCorrect,
                    !isIdle && selectedOption === i && i !== question.answer && styles.optionTextWrong,
                  ]}
                >
                  {opt}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {question.type === "truefalse" && (
          <View style={styles.tfRow}>
            <TouchableOpacity
              style={[
                styles.tfBtn,
                styles.tfTrue,
                !isIdle && question.answer === true && styles.optionBtnCorrect,
                !isIdle && selectedBool === true && question.answer !== true && styles.optionBtnWrong,
              ]}
              onPress={() => isIdle && checkTrueFalse(true)}
              activeOpacity={0.8}
              disabled={!isIdle}
            >
              <Ionicons name="checkmark-circle" size={28} color={!isIdle && question.answer === true ? "#46a302" : "#FFFFFF"} />
              <Text style={styles.tfText}>TRUE</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.tfBtn,
                styles.tfFalse,
                !isIdle && question.answer === false && styles.optionBtnCorrect,
                !isIdle && selectedBool === false && question.answer !== false && styles.optionBtnWrong,
              ]}
              onPress={() => isIdle && checkTrueFalse(false)}
              activeOpacity={0.8}
              disabled={!isIdle}
            >
              <Ionicons name="close-circle" size={28} color={!isIdle && question.answer === false ? "#46a302" : "#FFFFFF"} />
              <Text style={styles.tfText}>FALSE</Text>
            </TouchableOpacity>
          </View>
        )}

        {question.type === "fill" && (
          <View style={styles.fillWrap}>
            <TextInput
              style={[
                styles.fillInput,
                !isIdle && quizState === "correct" && styles.fillInputCorrect,
                !isIdle && quizState === "wrong" && styles.fillInputWrong,
              ]}
              placeholder="Type your answer..."
              placeholderTextColor="#9CA3AF"
              value={fillAnswer}
              onChangeText={setFillAnswer}
              editable={isIdle}
              autoCapitalize="none"
            />
          </View>
        )}

        {question.type === "order" && (
          <View style={styles.orderWrap}>
            <View style={styles.orderAnswer}>
              {orderedWords.length === 0 ? (
                <Text style={styles.orderPlaceholder}>Tap words to build the sentence</Text>
              ) : (
                orderedWords.map((w, i) => (
                  <TouchableOpacity
                    key={`ans-${i}`}
                    style={styles.wordChipAnswer}
                    onPress={() => removeWord(w, i)}
                    disabled={!isIdle}
                  >
                    <Text style={styles.wordChipAnswerText}>{w}</Text>
                  </TouchableOpacity>
                ))
              )}
            </View>
            <View style={styles.wordBank}>
              {availableWords.map((w, i) => (
                <TouchableOpacity
                  key={`bank-${i}`}
                  style={styles.wordChip}
                  onPress={() => addWord(w, i)}
                  disabled={!isIdle}
                >
                  <Text style={styles.wordChipText}>{w}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {question.type === "listen" && (
          <View style={styles.listenWrap}>
            <TouchableOpacity style={styles.audioBtn} activeOpacity={0.85}>
              <Ionicons name="volume-high" size={32} color="#FFFFFF" />
              <Text style={styles.audioBtnText}>Play Audio</Text>
            </TouchableOpacity>
            <View style={styles.optionsGrid}>
              {question.options?.map((opt, i) => (
                <TouchableOpacity
                  key={i}
                  style={[
                    styles.optionBtn,
                    selectedOption === i && styles.optionBtnSelected,
                    !isIdle && i === question.answer && styles.optionBtnCorrect,
                    !isIdle && selectedOption === i && i !== question.answer && styles.optionBtnWrong,
                  ]}
                  onPress={() => isIdle && setSelectedOption(i)}
                  activeOpacity={0.8}
                  disabled={!isIdle}
                >
                  <Text
                    style={[
                      styles.optionText,
                      selectedOption === i && styles.optionTextSelected,
                      !isIdle && i === question.answer && styles.optionTextCorrect,
                      !isIdle && selectedOption === i && i !== question.answer && styles.optionTextWrong,
                    ]}
                  >
                    {opt}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {question.type === "speak" && (
          <View style={styles.speakWrap}>
            <View style={styles.speakTargetCard}>
              <Text style={styles.speakTargetText}>"{question.answer}"</Text>
            </View>
            <TouchableOpacity
              style={[styles.micBtn, isSpeaking && styles.micBtnActive]}
              onPress={isIdle ? handleSpeak : undefined}
              activeOpacity={0.85}
              disabled={isSpeaking || !isIdle}
            >
              <Ionicons name={isSpeaking ? "radio-button-on" : "mic"} size={36} color="#FFFFFF" />
              <Text style={styles.micBtnText}>
                {isSpeaking ? "Listening..." : "Tap to Speak"}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>

      {/* Check Button */}
      {isIdle && (
        <View style={[styles.checkBtnWrap, { paddingBottom: bottomPad + 16 }]}>
          <TouchableOpacity
            style={[styles.checkBtn, !canCheck(question, selectedOption, fillAnswer, orderedWords) && styles.checkBtnDisabled]}
            onPress={() => {
              if (question.type === "mcq" || question.type === "listen") checkMcq();
              else if (question.type === "fill") checkFill();
              else if (question.type === "order") checkOrder();
            }}
            disabled={!canCheck(question, selectedOption, fillAnswer, orderedWords)}
            activeOpacity={0.85}
          >
            <Text style={styles.checkBtnText}>CHECK</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Feedback Panel */}
      <Animated.View
        style={[
          styles.feedbackPanel,
          quizState === "correct" ? styles.feedbackCorrect : styles.feedbackWrong,
          { transform: [{ translateY: panelAnim }], paddingBottom: bottomPad + 16 },
        ]}
        pointerEvents={quizState !== "idle" ? "auto" : "none"}
      >
        <View style={styles.feedbackRow}>
          <Ionicons
            name={quizState === "correct" ? "checkmark-circle" : "close-circle"}
            size={28}
            color={quizState === "correct" ? "#46a302" : "#FF4B4B"}
          />
          <Text style={[styles.feedbackTitle, quizState === "wrong" && styles.feedbackTitleWrong]}>
            {quizState === "correct" ? "Correct! Great job!" : "Not quite right"}
          </Text>
        </View>
        {quizState === "wrong" && (
          <Text style={styles.feedbackHint}>
            Correct answer: <Text style={{ fontFamily: "Inter_700Bold" }}>{formatAnswer(question)}</Text>
          </Text>
        )}
        <TouchableOpacity
          style={[styles.continueBtn, quizState === "wrong" && styles.continueBtnWrong]}
          onPress={handleAdvance}
          activeOpacity={0.85}
        >
          <Text style={styles.continueBtnText}>CONTINUE</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

function canCheck(q: Question, selectedOption: number | null, fillAnswer: string, orderedWords: string[]): boolean {
  if (q.type === "mcq" || q.type === "listen") return selectedOption !== null;
  if (q.type === "fill") return fillAnswer.trim().length > 0;
  if (q.type === "order") return orderedWords.length > 0;
  return false;
}

function getTypeLabel(type: QuestionType): string {
  const labels: Record<QuestionType, string> = {
    mcq: "Multiple Choice",
    truefalse: "True or False",
    fill: "Fill in the Blank",
    order: "Word Ordering",
    listen: "Listening",
    speak: "Speaking",
  };
  return labels[type];
}

function formatAnswer(q: Question): string {
  if (typeof q.answer === "boolean") return q.answer ? "TRUE" : "FALSE";
  if (typeof q.answer === "number" && q.options) return q.options[q.answer];
  return String(q.answer);
}

const finStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    gap: 16,
  },
  title: {
    fontSize: 32,
    fontFamily: "Inter_700Bold",
    color: "#111827",
    textAlign: "center",
  },
  score: {
    fontSize: 20,
    fontFamily: "Inter_500Medium",
    color: "#6B7280",
  },
  xpBadge: {
    backgroundColor: "#e8f7d4",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 99,
    borderWidth: 2,
    borderColor: "#58CC02",
  },
  xpText: {
    fontSize: 20,
    fontFamily: "Inter_700Bold",
    color: "#46a302",
  },
  continueBtn: {
    backgroundColor: "#58CC02",
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 48,
    alignItems: "center",
    marginTop: 8,
    shadowColor: "#58CC02",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  continueBtnText: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
  },
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 14,
    gap: 12,
  },
  heartsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  heartsText: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
    color: "#FF4B4B",
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 8,
    gap: 16,
  },
  typeBadge: {
    alignSelf: "center",
    backgroundColor: "#e8f7d4",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 99,
  },
  typeText: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
    color: "#46a302",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  questionText: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
    color: "#111827",
    textAlign: "center",
    lineHeight: 32,
  },
  optionsGrid: {
    gap: 10,
  },
  optionBtn: {
    borderWidth: 2,
    borderColor: "#E5E7EB",
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 16,
    backgroundColor: "#FFFFFF",
  },
  optionBtnSelected: {
    borderColor: "#1cb0f6",
    backgroundColor: "#EAF7FF",
  },
  optionBtnCorrect: {
    borderColor: "#58CC02",
    backgroundColor: "#e8f7d4",
  },
  optionBtnWrong: {
    borderColor: "#FF4B4B",
    backgroundColor: "#FFF0F0",
  },
  optionText: {
    fontSize: 16,
    fontFamily: "Inter_500Medium",
    color: "#374151",
    textAlign: "center",
  },
  optionTextSelected: {
    color: "#1cb0f6",
  },
  optionTextCorrect: {
    color: "#46a302",
    fontFamily: "Inter_700Bold",
  },
  optionTextWrong: {
    color: "#FF4B4B",
    fontFamily: "Inter_700Bold",
  },
  tfRow: {
    flexDirection: "row",
    gap: 14,
  },
  tfBtn: {
    flex: 1,
    borderRadius: 14,
    paddingVertical: 20,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  tfTrue: {
    backgroundColor: "#58CC02",
  },
  tfFalse: {
    backgroundColor: "#FF4B4B",
  },
  tfText: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
    letterSpacing: 1,
  },
  fillWrap: {
    gap: 12,
  },
  fillInput: {
    borderWidth: 2,
    borderColor: "#E5E7EB",
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 16,
    fontSize: 18,
    fontFamily: "Inter_500Medium",
    color: "#111827",
    backgroundColor: "#F9FAFB",
    textAlign: "center",
  },
  fillInputCorrect: {
    borderColor: "#58CC02",
    backgroundColor: "#e8f7d4",
  },
  fillInputWrong: {
    borderColor: "#FF4B4B",
    backgroundColor: "#FFF0F0",
  },
  orderWrap: {
    gap: 16,
  },
  orderAnswer: {
    minHeight: 56,
    borderWidth: 2,
    borderColor: "#E5E7EB",
    borderRadius: 14,
    padding: 12,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    backgroundColor: "#F9FAFB",
    alignItems: "center",
  },
  orderPlaceholder: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    color: "#9CA3AF",
  },
  wordChipAnswer: {
    backgroundColor: "#1cb0f6",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  wordChipAnswerText: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
    color: "#FFFFFF",
  },
  wordBank: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    justifyContent: "center",
  },
  wordChip: {
    borderWidth: 2,
    borderColor: "#1cb0f6",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: "#EAF7FF",
  },
  wordChipText: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
    color: "#1cb0f6",
  },
  listenWrap: {
    gap: 16,
  },
  audioBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1cb0f6",
    borderRadius: 16,
    paddingVertical: 18,
    gap: 12,
    shadowColor: "#1cb0f6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  audioBtnText: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
  },
  speakWrap: {
    gap: 20,
    alignItems: "center",
  },
  speakTargetCard: {
    backgroundColor: "#F7F7F7",
    borderRadius: 16,
    paddingHorizontal: 24,
    paddingVertical: 20,
    width: "100%",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  speakTargetText: {
    fontSize: 22,
    fontFamily: "Inter_600SemiBold",
    color: "#111827",
    textAlign: "center",
    lineHeight: 32,
  },
  micBtn: {
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: "#58CC02",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    shadowColor: "#58CC02",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
  micBtnActive: {
    backgroundColor: "#FF4B4B",
  },
  micBtnText: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
    color: "#FFFFFF",
  },
  checkBtnWrap: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingTop: 12,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
  },
  checkBtn: {
    backgroundColor: "#58CC02",
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: "center",
    shadowColor: "#58CC02",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  checkBtnDisabled: {
    backgroundColor: "#E5E7EB",
    shadowOpacity: 0,
  },
  checkBtnText: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
    letterSpacing: 1,
  },
  feedbackPanel: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingTop: 20,
    gap: 10,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  feedbackCorrect: {
    backgroundColor: "#e8f7d4",
    borderTopWidth: 3,
    borderTopColor: "#58CC02",
  },
  feedbackWrong: {
    backgroundColor: "#FFF0F0",
    borderTopWidth: 3,
    borderTopColor: "#FF4B4B",
  },
  feedbackRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  feedbackTitle: {
    fontSize: 20,
    fontFamily: "Inter_700Bold",
    color: "#46a302",
  },
  feedbackTitleWrong: {
    color: "#FF4B4B",
  },
  feedbackHint: {
    fontSize: 15,
    fontFamily: "Inter_400Regular",
    color: "#6B7280",
  },
  continueBtn: {
    backgroundColor: "#58CC02",
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: "center",
  },
  continueBtnWrong: {
    backgroundColor: "#FF4B4B",
  },
  continueBtnText: {
    fontSize: 17,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
    letterSpacing: 0.5,
  },
});
