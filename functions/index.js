// ===== שליחה אוטומטית בוואטסאפ (לעתיד) =====
// הפונקציה הזו רצה בשרת של Firebase. כל הודעה חדשה בתור (outbox) נשלחת אוטומטית
// דרך WhatsApp Cloud API של Meta, והסטטוס שלה מתעדכן ל"נשלחה".
// להפעלה צריך: תוכנית Blaze ב-Firebase, ו-WhatsApp Business ב-Meta (מספר שולח + טוקן).
// ההוראות המלאות ב-README.md, בחלק "שליחה אוטומטית בוואטסאפ".

const { onDocumentCreated } = require('firebase-functions/v2/firestore');
const { defineSecret, defineString } = require('firebase-functions/params');
const admin = require('firebase-admin');
admin.initializeApp();

const WA_TOKEN = defineSecret('WA_TOKEN');            // הטוקן מ-Meta
const WA_PHONE_ID = defineString('WA_PHONE_ID');      // Phone number ID מ-Meta
const WA_TEMPLATE = defineString('WA_TEMPLATE', { default: '' }); // שם תבנית מאושרת (לא חובה)

exports.sendWhatsApp = onDocumentCreated(
  { document: 'outbox/{id}', secrets: [WA_TOKEN], region: 'europe-west1' },
  async (event) => {
    const snap = event.data; if (!snap) return;
    const m = snap.data();
    if (m.status !== 'pending' || !m.to) return;
    // וואטסאפ מאפשר הודעה חופשית רק אם הנמען כתב לעסק ב-24 השעות האחרונות.
    // אחרת חייבים תבנית מאושרת מראש (WA_TEMPLATE) עם משתנה אחד לטקסט.
    const body = WA_TEMPLATE.value()
      ? { messaging_product: 'whatsapp', to: m.to, type: 'template',
          template: { name: WA_TEMPLATE.value(), language: { code: 'he' },
            components: [{ type: 'body', parameters: [{ type: 'text', text: String(m.text).slice(0, 1000) }] }] } }
      : { messaging_product: 'whatsapp', to: m.to, type: 'text', text: { body: String(m.text).slice(0, 4000) } };
    try {
      const r = await fetch(`https://graph.facebook.com/v20.0/${WA_PHONE_ID.value()}/messages`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${WA_TOKEN.value()}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      const j = await r.json();
      if (!r.ok) throw new Error(JSON.stringify(j.error || j));
      await snap.ref.update({ status: 'sent', sentAt: Date.now(), auto: true });
    } catch (e) {
      await snap.ref.update({ error: String(e.message || e).slice(0, 500) });
    }
  }
);
