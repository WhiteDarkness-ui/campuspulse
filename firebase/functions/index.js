const functions = require("firebase-functions");
const admin = require("firebase-admin");
admin.initializeApp();

const db = admin.firestore();

exports.getTimeline = functions.https.onCall(async (data, context) => {
  const uid = context.auth.uid;
  const userSnap = await db.collection("users").doc(uid).get();
  const user = userSnap.data();

  const eventsSnap = await db.collection("events").get();
  const now = Date.now();

  let events = [];

  eventsSnap.forEach(doc => {
    const e = doc.data();
    if (e.department !== user.department) return;

    let priority = 0;
    const diff = e.start_time.toMillis() - now;

    if (diff < 86400000) priority += 3;
    else if (diff < 259200000) priority += 2;
    else priority += 1;

    if (user.courses?.includes(e.course)) priority += 3;

    events.push({ id: doc.id, ...e, priority });
  });

  // Conflict detection
  for (let i = 0; i < events.length; i++) {
    for (let j = i + 1; j < events.length; j++) {
      if (
        events[i].start_time.toMillis() < events[j].end_time.toMillis() &&
        events[j].start_time.toMillis() < events[i].end_time.toMillis()
      ) {
        events[i].conflict = true;
        events[j].conflict = true;
      }
    }
  }

  return events.sort((a, b) => b.priority - a.priority);
});
