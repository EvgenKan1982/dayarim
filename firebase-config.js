// ===== הגדרות Firebase =====
// מדביקים כאן את ההגדרות מ-Firebase Console (Project settings > Your apps > Web app).
// כל עוד apiKey מתחיל ב-"PASTE" האפליקציה תעבוד רק במצב הדגמה.
window.FIREBASE_CONFIG = {
  apiKey: "PASTE_API_KEY_HERE",
  authDomain: "PASTE_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  appId: "PASTE_APP_ID"
};

// ===== מנהלי ועד הבית =====
// כתובות Gmail של חברי הוועד. הם נכנסים עם כפתור "כניסת ועד הבית" (חשבון Google).
// חשוב: את אותן כתובות צריך לכתוב גם בקובץ firestore.rules.
window.ADMIN_EMAILS = [
  "PASTE_YOUR_GMAIL@gmail.com"
];
