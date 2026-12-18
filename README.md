# אפליקציית דיירים – מנחם בגין 28

האתר יושב ב-**GitHub Pages** (חינם), והנתונים נשמרים ב-**Firebase** של גוגל (בתוכנית החינמית).

## הקבצים

| קובץ | מה הוא |
|---|---|
| `index.html` | האפליקציה עצמה |
| `firebase-config.js` | **צריך למלא**: ההגדרות של Firebase והמייל של הוועד |
| `firestore.rules` | **צריך למלא**: חוקי האבטחה (מי רואה ומי כותב) |
| `app-firebase.js` | החיבור ל-Firebase, לא נוגעים |
| `manifest.webmanifest`, `icon-192.png`, `icon-512.png` | כדי שאפשר יהיה להתקין את האפליקציה במסך הבית של הטלפון |
| `building.jpg` | תמונת הבניין |

---

## שלב 1: Firebase (בערך 10 דקות)

1. נכנסים ל-https://console.firebase.google.com עם חשבון Gmail ולוחצים **Create a project**. שם: `dayarim`. את Google Analytics אפשר לכבות.
2. בתפריט: **Build › Firestore Database › Create database**. בוחרים מיקום באירופה (למשל `eur3`) ו-**Start in production mode**.
3. בתוך Firestore, לשונית **Rules**: מוחקים הכול ומדביקים את התוכן של `firestore.rules`. **לפני כן** מחליפים בו את `PASTE_YOUR_GMAIL@gmail.com` במייל ה-Gmail של הוועד. לוחצים **Publish**.
4. בתפריט: **Build › Authentication › Get started**. בלשונית **Sign-in method** מפעילים שניים:
   - **Anonymous** (לדיירים)
   - **Google** (לוועד)
5. גלגל השיניים ⚙️ › **Project settings** › למטה **Your apps** › לוחצים על האייקון `</>` (Web). שם: `dayarim`, **בלי** Firebase Hosting › **Register app**.
6. מופיע קוד עם `firebaseConfig`. מעתיקים ממנו את `apiKey`, `authDomain`, `projectId`, `appId` לתוך `firebase-config.js`, ובאותו קובץ כותבים את מייל הוועד ב-`ADMIN_EMAILS`.

## שלב 2: GitHub (בערך 5 דקות)

1. נרשמים ב-https://github.com (אם אין חשבון).
2. **+** › **New repository**. שם: `dayarim`. מסמנים **Public** › **Create repository**.
3. לוחצים **uploading an existing file** (או **Add file › Upload files**), גוררים את **כל הקבצים** (את הקבצים עצמם, לא את התיקייה) › **Commit changes**.
4. **Settings › Pages**. תחת **Source** בוחרים **Deploy from a branch**, ענף `main`, תיקייה `/ (root)` › **Save**.
5. אחרי דקה-שתיים הכתובת תופיע למעלה: `https://שם-המשתמש.github.io/dayarim/`

## שלב 3: לחבר בין השניים

ב-Firebase: **Authentication › Settings › Authorized domains › Add domain** ומוסיפים: `שם-המשתמש.github.io`

## שלב 4: להתחיל לעבוד

1. נכנסים לכתובת מהטלפון ולוחצים **כניסת ועד הבית** › בוחרים את חשבון ה-Gmail של הוועד.
2. **ניהול הוועד › דיירים**: מוסיפים דיירים עם מייל ו/או טלפון.
3. **ניהול הוועד › הגדרות**: מייל חברת האחזקה ותקנון המועדון.
4. שולחים לדיירים את הכתובת. הם לוחצים **התחבר** ומזינים מייל או טלפון.

**התקנה בטלפון:** בכרום פותחים את התפריט ⋮ › **הוספה למסך הבית** / **התקנת אפליקציה**. באייפון: ספארי › שיתוף › **הוספה למסך הבית**.

---

## חשוב לדעת

- **עדכון האפליקציה:** מעלים מחדש את `index.html` (Add file › Upload files) והוא מחליף את הישן.
- **הוספת חבר ועד:** מוסיפים את ה-Gmail שלו גם ב-`firebase-config.js` וגם ב-`firestore.rules` (ולוחצים Publish ב-Firebase).
- **אבטחה:** הדייר נכנס לפי מייל או טלפון שהוועד רשם, בלי קוד אימות. דייר רואה רק את ההזמנות והתקלות שלו ולא יכול לראות את רשימת הדיירים. הוועד נכנס רק עם חשבון Google שמופיע ברשימה.
- **מפתח ה-API** שבקובץ ההגדרות אינו סוד. הוא תמיד גלוי באתרים כאלה, וההגנה האמיתית היא חוקי האבטחה.
- **קבצים להודעות:** מעלים את הקובץ ל-Google Drive, משתפים "כל מי שיש לו קישור", ומדביקים את הקישור בהודעה.
