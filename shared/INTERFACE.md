# API Contracts & Interfaces

## 1. Frontend Hooks

### `useLanguage()`
Returns: `{ lang, setLang, userType, setUserType, t(key) }`
- `lang`: Current language code ('en', 'hi', 'kn', 'te', 'ur')
- `t(key)`: Translation function. E.g., `t('home.welcome')`

### `useSpeech(lang)`
Returns: `{ transcript, interimTranscript, listening, startListening, stopListening, resetTranscript }`
- `startListening()`: Starts microphone
- `transcript`: Final recognized text
- `interimTranscript`: Real-time speech text

### `useTTS()`
Returns: `{ speak(text, lang), cancel(), speaking }`
- `speak(text, lang)`: Reads text aloud in specified language

### `voiceRouter(transcript)`
Returns: `{ action, params }`
- Maps text to action constants like 'LEARN', 'SCAM_CHECK', 'EMERGENCY'.

## 2. Backend API

### `POST /api/scam-check`
- Request Body: `{ "text": "string", "lang": "string" }`
- Response: `{ "isScam": boolean, "severity": "string", "message": "string" }`

### `POST /api/explain-tx`
- Request Body: `{ "smsText": "string", "lang": "string" }`
- Response: `{ "summary": "string", "status": "string", "amount": "string", "nextSteps": ["string"] }`

### `GET /api/kyc-step`
- Query Params: `?nodeId=root&lang=hi`
- Response: `{ "question": "string", "options": [{"label": "string", "nextId": "string"}], "isFinal": boolean }`
