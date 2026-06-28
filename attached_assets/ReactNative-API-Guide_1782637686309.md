# React Native API Integration Guide

This guide explains how the React Native app should connect to the backend gateway, authenticate, and call the available endpoints.

## 1. Base URL and environment

The React Native app should call the API gateway at:

- Development: http://localhost:3000
- Production: https://<your-domain>

All requests should use the gateway prefix:

- /api/auth
- /api/users
- /api/courses
- /api/units
- /api/lessons
- /api/questions
- /api/progress
- /api/gamification
- /api/recommendations
- /api/speech
- /api/analytics
- /api/ai

Example:

```txt
GET http://localhost:3000/api/courses
```

## 2. Common request conventions

### Headers

For protected routes:

```http
Authorization: Bearer <access_token>
Content-Type: application/json
```

### Response format

Most successful responses follow this shape:

```json
{
  "success": true,
  "data": {},
  "message": "OK"
}
```

Error responses usually look like:

```json
{
  "success": false,
  "message": "Something went wrong"
}
```

## 3. Recommended React Native client setup

Use Axios with a secure token store such as Expo SecureStore or AsyncStorage.

```ts
import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

const API_BASE_URL = 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 20000,
});

api.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
```

### Token persistence example

```ts
await SecureStore.setItemAsync('accessToken', response.data.data.accessToken);
await SecureStore.setItemAsync('refreshToken', response.data.data.refreshToken);
```

## 4. Authentication endpoints

### 4.1 Register

- Method: POST
- Endpoint: /api/auth/register
- Auth: Public

Body:

```json
{
  "email": "student@example.com",
  "password": "Password123",
  "name": "Asha",
  "role": "STUDENT",
  "ageGroup": "STUDENT"
}
```

Example:

```ts
await api.post('/api/auth/register', {
  email: 'student@example.com',
  password: 'Password123',
  name: 'Asha',
  role: 'STUDENT',
  ageGroup: 'STUDENT',
});
```

### 4.2 Login

- Method: POST
- Endpoint: /api/auth/login
- Auth: Public

Body:

```json
{
  "email": "student@example.com",
  "password": "Password123"
}
```

Example:

```ts
const response = await api.post('/api/auth/login', {
  email: 'student@example.com',
  password: 'Password123',
});
```

Expected response:

```json
{
  "success": true,
  "data": {
    "accessToken": "...",
    "refreshToken": "...",
    "user": {
      "id": "...",
      "email": "student@example.com",
      "name": "Asha"
    }
  }
}
```

### 4.3 Refresh token

- Method: POST
- Endpoint: /api/auth/refresh-token
- Auth: Public

Body:

```json
{
  "refreshToken": "<refresh_token>"
}
```

### 4.4 Forgot password

- Method: POST
- Endpoint: /api/auth/forgot-password
- Auth: Public

Body:

```json
{
  "email": "student@example.com"
}
```

### 4.5 Reset password

- Method: POST
- Endpoint: /api/auth/reset-password
- Auth: Public

Body:

```json
{
  "email": "student@example.com",
  "otp": "123456",
  "newPassword": "NewPassword123",
  "confirmPassword": "NewPassword123"
}
```

### 4.6 Verify email

- Method: POST
- Endpoint: /api/auth/verify-email
- Auth: Public

Body:

```json
{
  "email": "student@example.com",
  "otp": "123456"
}
```

### 4.7 Get current user

- Method: GET
- Endpoint: /api/auth/me
- Auth: Required

Example:

```ts
const { data } = await api.get('/api/auth/me');
```

### 4.8 Logout

- Method: POST
- Endpoint: /api/auth/logout
- Auth: Required

### 4.9 Change password

- Method: POST
- Endpoint: /api/auth/change-password
- Auth: Required

Body:

```json
{
  "currentPassword": "Password123",
  "newPassword": "NewPassword123",
  "confirmPassword": "NewPassword123"
}
```

## 5. User profile endpoints

### 5.1 Get profile

- Method: GET
- Endpoint: /api/users/profile
- Auth: Required

### 5.2 Update profile

- Method: PUT
- Endpoint: /api/users/profile
- Auth: Required

Body:

```json
{
  "name": "Asha Sharma",
  "age": 16,
  "ageGroup": "STUDENT",
  "dailyGoalMins": 45,
  "preferredLanguage": "en",
  "englishLevel": "A2"
}
```

### 5.3 Get children

- Method: GET
- Endpoint: /api/users/children
- Auth: Required

### 5.4 Add child

- Method: POST
- Endpoint: /api/users/children
- Auth: Required

Body:

```json
{
  "name": "Riya",
  "age": 8,
  "ageGroup": "KIDS_3_8"
}
```

### 5.5 Delete child

- Method: DELETE
- Endpoint: /api/users/children/:childId
- Auth: Required

## 6. Course endpoints

### 6.1 List courses

- Method: GET
- Endpoint: /api/courses
- Auth: Public

Example:

```ts
const { data } = await api.get('/api/courses');
```

### 6.2 Get course by ID

- Method: GET
- Endpoint: /api/courses/:id
- Auth: Public

### 6.3 Create course (admin only)

- Method: POST
- Endpoint: /api/courses
- Auth: Required, admin role

Body:

```json
{
  "title": "Travel English",
  "description": "Learn useful travel vocabulary and phrases.",
  "level": "A2",
  "ageGroup": "STUDENT",
  "imageUrl": "https://example.com/course.png",
  "isPublished": false,
  "order": 1
}
```

### 6.4 Update course (admin only)

- Method: PUT
- Endpoint: /api/courses/:id
- Auth: Required, admin role

Body:

```json
{
  "title": "Travel English Basics",
  "description": "Updated course description.",
  "isPublished": true
}
```

### 6.5 Delete course (admin only)

- Method: DELETE
- Endpoint: /api/courses/:id
- Auth: Required, admin role

### 6.6 Publish course (admin only)

- Method: POST
- Endpoint: /api/courses/:id/publish
- Auth: Required, admin role

Body:

```json
{
  "isPublished": true
}
```

## 7. Unit endpoints

### 7.1 Get units by course

- Method: GET
- Endpoint: /api/units/course/:courseId
- Auth: Public

### 7.2 Get unit by ID

- Method: GET
- Endpoint: /api/units/:id
- Auth: Public

### 7.3 Create unit (admin only)

- Method: POST
- Endpoint: /api/units
- Auth: Required, admin role

Body:

```json
{
  "courseId": "<course_uuid>",
  "title": "Airport Vocabulary",
  "description": "Learn words for airports and travel.",
  "order": 1,
  "xpReward": 200,
  "isPublished": false
}
```

### 7.4 Update unit (admin only)

- Method: PUT
- Endpoint: /api/units/:id
- Auth: Required, admin role

Body:

```json
{
  "title": "Airport and Train Vocabulary",
  "isPublished": true
}
```

### 7.5 Delete unit (admin only)

- Method: DELETE
- Endpoint: /api/units/:id
- Auth: Required, admin role

### 7.6 Publish unit (admin only)

- Method: POST
- Endpoint: /api/units/:id/publish
- Auth: Required, admin role

Body:

```json
{
  "isPublished": true
}
```

## 8. Lesson endpoints

### 8.1 Get lessons by unit

- Method: GET
- Endpoint: /api/lessons/unit/:unitId
- Auth: Public

### 8.2 Get lesson by ID

- Method: GET
- Endpoint: /api/lessons/:id
- Auth: Public

### 8.3 Create lesson (admin only)

- Method: POST
- Endpoint: /api/lessons
- Auth: Required, admin role

Body:

```json
{
  "unitId": "<unit_uuid>",
  "title": "At the Airport",
  "objectives": [
    "Use common travel vocabulary",
    "Ask and answer simple questions"
  ],
  "estimatedMins": 20,
  "difficulty": "A2",
  "xpReward": 50,
  "coinReward": 10,
  "order": 1,
  "isPublished": false
}
```

### 8.4 Update lesson (admin only)

- Method: PUT
- Endpoint: /api/lessons/:id
- Auth: Required, admin role

Body:

```json
{
  "title": "At the Airport and Train Station",
  "isPublished": true
}
```

### 8.5 Delete lesson (admin only)

- Method: DELETE
- Endpoint: /api/lessons/:id
- Auth: Required, admin role

### 8.6 Publish lesson (admin only)

- Method: POST
- Endpoint: /api/lessons/:id/publish
- Auth: Required, admin role

Body:

```json
{
  "isPublished": true
}
```

### 8.7 Add vocabulary (admin only)

- Method: POST
- Endpoint: /api/lessons/vocabulary
- Auth: Required, admin role

Body:

```json
{
  "lessonId": "<lesson_uuid>",
  "word": "ticket",
  "meaning": "a paper or digital pass for travel",
  "pronunciation": "/ˈtɪkɪt/",
  "partOfSpeech": "NOUN",
  "exampleSentence": "I bought a train ticket.",
  "synonyms": ["pass"],
  "antonyms": [],
  "ttsText": "ticket",
  "difficulty": "A2",
  "category": "GENERAL"
}
```

### 8.8 Add grammar (admin only)

- Method: POST
- Endpoint: /api/lessons/grammar
- Auth: Required, admin role

Body:

```json
{
  "lessonId": "<lesson_uuid>",
  "topic": "QUESTION_FORMATION",
  "rule": "Use auxiliary verbs to form questions in the present simple.",
  "examples": ["Do you like coffee?", "Does she work here?"],
  "exceptions": [],
  "difficulty": "A2"
}
```

### 8.9 Add story (admin only)

- Method: POST
- Endpoint: /api/lessons/story
- Auth: Required, admin role

Body:

```json
{
  "lessonId": "<lesson_uuid>",
  "title": "The Lost Bag",
  "content": "A short story about a traveler who lost a bag at the airport.",
  "characters": ["Mina", "Sam"],
  "readingTime": 5,
  "listeningText": "Mina looked around the airport.",
  "summary": "Mina and Sam solve a travel problem together."
}
```

### 8.10 Add conversation (admin only)

- Method: POST
- Endpoint: /api/lessons/conversation
- Auth: Required, admin role

Body:

```json
{
  "lessonId": "<lesson_uuid>",
  "topic": "Asking for help",
  "turns": [
    { "speaker": "A", "text": "Excuse me, where is the gate?" },
    { "speaker": "B", "text": "It is on the second floor." }
  ],
  "difficulty": "A2"
}
```

## 9. Question endpoints

### 9.1 Get questions by lesson

- Method: GET
- Endpoint: /api/questions/lesson/:lessonId
- Auth: Public

### 9.2 Get question by ID

- Method: GET
- Endpoint: /api/questions/:id
- Auth: Public

### 9.3 Create question (admin only)

- Method: POST
- Endpoint: /api/questions
- Auth: Required, admin role

Body:

```json
{
  "lessonId": "<lesson_uuid>",
  "type": "MCQ",
  "prompt": "What is the correct answer?",
  "correctAnswer": "B",
  "explanation": "Because option B is the best match.",
  "difficulty": "A2",
  "xpReward": 10,
  "order": 1,
  "options": [
    { "text": "A", "isCorrect": false, "order": 0 },
    { "text": "B", "isCorrect": true, "order": 1 }
  ]
}
```

### 9.4 Bulk create questions (admin only)

- Method: POST
- Endpoint: /api/questions/bulk
- Auth: Required, admin role

Body:

```json
{
  "questions": [
    {
      "lessonId": "<lesson_uuid>",
      "type": "MCQ",
      "prompt": "Choose the correct word.",
      "correctAnswer": "train",
      "difficulty": "A2",
      "options": [
        { "text": "car", "isCorrect": false, "order": 0 },
        { "text": "train", "isCorrect": true, "order": 1 }
      ]
    }
  ]
}
```

### 9.5 Get flashcards by lesson

- Method: GET
- Endpoint: /api/questions/flashcard/lesson/:lessonId
- Auth: Public

### 9.6 Create flashcard (admin only)

- Method: POST
- Endpoint: /api/questions/flashcard
- Auth: Required, admin role

Body:

```json
{
  "lessonId": "<lesson_uuid>",
  "front": "ticket",
  "back": "a pass for travel",
  "ttsText": "ticket",
  "category": "GENERAL"
}
```

## 10. Progress endpoints

### 10.1 Get progress

- Method: GET
- Endpoint: /api/progress
- Auth: Required

### 10.2 Submit lesson result

- Method: POST
- Endpoint: /api/progress/submit
- Auth: Required

Body:

```json
{
  "lessonId": "<lesson_uuid>",
  "accuracy": 85,
  "timeTaken": 120,
  "xpEarned": 50,
  "coinsEarned": 10,
  "answers": [
    {
      "questionId": "<question_uuid>",
      "answer": "B",
      "isCorrect": true,
      "timeTaken": 10
    }
  ]
}
```

### 10.3 Get weak topics

- Method: GET
- Endpoint: /api/progress/weak-topics
- Auth: Required

## 11. Gamification endpoints

### 11.1 Leaderboard

- Method: GET
- Endpoint: /api/gamification/leaderboard
- Auth: Required

### 11.2 Achievements

- Method: GET
- Endpoint: /api/gamification/achievements
- Auth: Required

### 11.3 Check achievements

- Method: POST
- Endpoint: /api/gamification/achievements/check
- Auth: Required

### 11.4 Daily challenge

- Method: GET
- Endpoint: /api/gamification/daily-challenge
- Auth: Required

## 12. Recommendation endpoints

### 12.1 Get recommendations

- Method: GET
- Endpoint: /api/recommendations
- Auth: Required

## 13. Speech endpoints

### 13.1 Score speech

- Method: POST
- Endpoint: /api/speech/score
- Auth: Required

Body:

```json
{
  "lessonId": "<lesson_uuid>",
  "expectedText": "I am going to the market.",
  "spokenText": "I am going to the markt.",
  "timeTaken": 8
}
```

## 14. Analytics endpoints

### 14.1 Track event

- Method: POST
- Endpoint: /api/analytics/track
- Auth: Required

Body:

```json
{
  "event": "lesson_started",
  "properties": {
    "lessonId": "<lesson_uuid>"
  }
}
```

### 14.2 Dashboard stats (admin only)

- Method: GET
- Endpoint: /api/analytics/dashboard-stats
- Auth: Required, admin role

## 15. AI generation endpoints

These endpoints are admin-only and are used to generate course, lesson, and question content.

### 15.1 Generate course

- Method: POST
- Endpoint: /api/ai/course/sync
- Auth: Required, admin role

Body:

```json
{
  "level": "A2",
  "ageGroup": "STUDENT",
  "topic": "Travel",
  "numberOfUnits": 5,
  "lessonsPerUnit": 3,
  "targetLanguage": "en-IN",
  "instructions": "Keep the content practical and beginner-friendly"
}
```

### 15.2 Generate lesson

- Method: POST
- Endpoint: /api/ai/lesson/sync
- Auth: Required, admin role

Body:

```json
{
  "unitId": "<unit_uuid>",
  "title": "At the Airport",
  "difficulty": "A2",
  "includeVocabulary": true,
  "includeGrammar": true,
  "includeStory": true,
  "includeConversation": true,
  "numberOfQuestions": 10,
  "numberOfFlashcards": 5,
  "instructions": "Focus on practical airport conversations"
}
```

### 15.3 Generate questions

- Method: POST
- Endpoint: /api/ai/questions
- Auth: Required, admin role

Body:

```json
{
  "lessonId": "<lesson_uuid>",
  "count": 10,
  "types": ["MCQ", "TRUE_FALSE", "FILL_BLANK"],
  "difficulty": "A2"
}
```

### 15.4 Get job status

- Method: GET
- Endpoint: /api/ai/job/:jobId
- Auth: Required, admin role

## 16. Error handling tips

Always handle API failures in the app:

```ts
try {
  const response = await api.get('/api/courses');
} catch (error: any) {
  if (error.response?.status === 401) {
    // token expired or invalid
  }

  console.error(error.response?.data || error.message);
}
```

## 17. Suggested app flow

A typical student app flow should be:

1. Login or register
2. Store the access token securely
3. Fetch courses and units
4. Load lessons and lesson content
5. Fetch questions and flashcards
6. Submit lesson progress
7. Track achievements and recommendations

## 18. Notes for the React Native app

- Store tokens in SecureStore instead of plain AsyncStorage when possible.
- Use the gateway URL from environment variables rather than hardcoding it.
- Keep the API layer centralized so screens do not call the network directly.
- Add request retry and token refresh handling for a smoother experience.
