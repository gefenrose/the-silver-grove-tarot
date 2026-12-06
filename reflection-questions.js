// English and Hebrew share each question's position so a language change preserves the reading.
const topicQuestions = [
  [
    ['What could you make room to create by doing one thing less this week?', 'לאיזו יצירה אפשר לפנות מקום אם עושים דבר אחד פחות השבוע?'],
    ['What could you make in fifteen minutes with what you already have?', 'מה אפשר ליצור ברבע שעה בעזרת מה שכבר יש לך?'],
    ['Which part of the project would you explore first if it could stay unfinished?', 'איזה חלק בפרויקט היית רוצה לחקור קודם אילו היה מותר להשאיר אותו לא גמור?'],
    ['What would make it easier to return to your work tomorrow?', 'מה יקל עליך לחזור ליצירה מחר?'],
  ],
  [
    ['What would you like to learn about the next step before deciding?', 'מה חשוב לך לברר על הצעד הבא לפני קבלת ההחלטה?'],
    ['What would an ordinary week look like if this work suited you?', 'איך ייראה שבוע רגיל אם העבודה הזאת תתאים לך?'],
    ['Which responsibility would you welcome more of, and which would you share?', 'איזו אחריות היית רוצה לקחת על עצמך יותר, ואיזו היה טוב לחלוק?'],
    ['What would you want a future colleague to answer candidly?', 'על איזו שאלה היית רוצה לקבל תשובה כנה מעמית או מעמיתה לעבודה?'],
  ],
  [
    ['Which obligation could you share, postpone, or make smaller this week?', 'איזו מחויבות אפשר לחלוק, לדחות או לצמצם השבוע?'],
    ['Which task would give you the most breathing room if it were finished?', 'איזו משימה תפנה לך הכי הרבה מרחב נשימה כשתסתיים?'],
    ['What could you leave off tomorrow’s list without much consequence?', 'מה אפשר להשאיר מחוץ לרשימה של מחר בלי השלכות משמעותיות?'],
    ['Where could you set aside a little time for something that matters to you?', 'איפה אפשר לשריין קצת זמן למשהו שחשוב לך?'],
  ],
  [
    ['What could you ask directly that you’ve been trying to infer?', 'על מה אפשר לשאול ישירות, במקום לנסות לנחש?'],
    ['What would help you describe what you need in one sentence?', 'מה יעזור לך להגיד במשפט אחד מה נחוץ לך בקשר?'],
    ['When do you feel most at ease together, and what makes those moments different?', 'מתי הכי נוח לך ביחד, ומה שונה ברגעים האלה?'],
    ['What would a small, reciprocal gesture look like this week?', 'איך יכולה להיראות השבוע מחווה קטנה של הדדיות?'],
  ],
  [
    ['What could a short, honest conversation help you understand?', 'מה יכולה שיחה קצרה וכנה לעזור לך להבין?'],
    ['Where in this connection would you like to give or receive more support?', 'איפה בקשר הזה היית רוצה לתת או לקבל יותר תמיכה?'],
    ['What do you miss about spending time together, and how could you make room for it?', 'איזה דבר חסר לך מהזמן שביליתם יחד, ואיך אפשר לפנות לו מקום?'],
    ['Which role in this relationship still feels right to you?', 'איזה תפקיד בקשר הזה עדיין מרגיש לך מתאים?'],
  ],
  [
    ['How would you put a clear, respectful boundary in your own words?', 'איך אפשר לנסח גבול ברור ומכבד במילים שלך?'],
    ['What could you decide now, before anyone asks you for an answer?', 'מה אפשר להחליט עכשיו, לפני שמישהו מבקש ממך תשובה?'],
    ['Which part of this situation is within your influence?', 'על איזה חלק במצב הזה יש לך השפעה?'],
    ['Where would taking time to think change the answer you usually give?', 'איפה זמן לחשוב ישנה את התשובה הרגילה שלך?'],
  ],
  [
    ['What could you try on a small scale before choosing a direction?', 'מה אפשר לנסות בקנה מידה קטן לפני שבוחרים כיוון?'],
    ['Which option comes closer to what matters most to you right now?', 'איזו אפשרות קרובה יותר למה שהכי חשוב לך עכשיו?'],
    ['What new information could change your mind about either option?', 'איזה מידע חדש יכול לשנות את דעתך על אחת האפשרויות?'],
    ['What would make this decision easier to revisit later?', 'מה יקל עליך לשוב ולבחון את ההחלטה בהמשך?'],
  ],
  [
    ['What dependable part of your life could you carry into the next phase?', 'איזה דבר יציב בחייך אפשר לקחת לתקופה הבאה?'],
    ['What would make the first day of the next chapter feel more familiar?', 'מה ייתן ליום הראשון של הפרק הבא תחושה מוכרת יותר?'],
    ['What has already changed in the way you think about this transition?', 'מה כבר השתנה בנקודת המבט שלך על המעבר הזה?'],
    ['Which small action would make the change feel more tangible?', 'איזו פעולה קטנה תהפוך את השינוי למוחשי יותר?'],
  ],
  [
    ['What part of this experience would you like to make room for today?', 'לאיזה חלק בחוויה הזו חשוב לך לתת מקום היום?'],
    ['Is there a memory you would like to write down or share with someone?', 'האם יש זיכרון שהיית רוצה לכתוב או לשתף עם מישהו?'],
    ['What would feel supportive on a day when the loss is especially present?', 'איזו תמיכה יכולה לעזור ביום שבו האובדן מורגש במיוחד?'],
    ['What can you carry with you in a different way now?', 'מה אפשר לשאת איתך עכשיו בדרך אחרת?'],
  ],
  [
    ['What is one expectation you could ease today?', 'על איזו ציפייה אפשר להקל היום?'],
    ['What kind of rest would actually leave you feeling more restored?', 'איזה סוג של מנוחה באמת יעזור לך להתאושש?'],
    ['Which part of tomorrow could you make simpler right now?', 'איזה חלק של מחר אפשר לפשט כבר עכשיו?'],
    ['What could you ask someone to take off your plate?', 'מה אפשר לבקש ממישהו לקחת על עצמו במקומך?'],
  ],
  [
    ['Where could you practice a little courage without needing certainty first?', 'איפה אפשר לתרגל קצת אומץ גם כשאין ודאות?'],
    ['What skill of yours deserves more credit than you usually give it?', 'לאיזו מיומנות שלך מגיע קצת יותר קרדיט ממה שהיא מקבלת בדרך כלל?'],
    ['What choice would show you that your own preferences count?', 'איזו בחירה תזכיר לך שגם להעדפות שלך יש משקל?'],
    ['When does doubt help you ask a useful question, and when does it hold you back?', 'מתי ספק עוזר לך לשאול שאלה טובה, ומתי הוא מעכב אותך?'],
    ['What would you attempt if you could treat the outcome as practice?', 'מה היית מנסה אילו היה אפשר להתייחס לתוצאה כחלק מתרגול?'],
  ],
  [
    ['Which part of the situation could you clarify with one practical question?', 'איזה חלק במצב אפשר לברר באמצעות שאלה מעשית אחת?'],
    ['What resource do you already have that could make the next step easier?', 'איזה משאב שכבר יש לך יכול להקל על הצעד הבא?'],
    ['What recurring commitment would you like to make more sustainable?', 'איזו מחויבות חוזרת היית רוצה להפוך לקלה יותר לאורך זמן?'],
    ['What would a small sign of stability look like this week?', 'איך ייראה השבוע סימן קטן ליציבות?'],
  ],
  [
    ['Which image or symbol from the reading would you like to carry into your day?', 'איזה דימוי או סמל מהקריאה היית רוצה לקחת איתך להמשך היום?'],
    ['What recent experience brought you closer to a value you care about?', 'איזו חוויה מהזמן האחרון קירבה אותך לערך שחשוב לך?'],
    ['What would an ordinary ritual of a few minutes help you notice?', 'מה אפשר לשים לב אליו בעזרת טקס של כמה דקות?'],
    ['What does a moment of quiet bring up that you usually pass over?', 'מה עולה ברגע של שקט שבדרך כלל חולף בלי תשומת לב?'],
  ],
];

const generalQuestions = [
  ['What feels worth giving your attention to right now?', 'מה ראוי לתשומת הלב שלך כרגע?'],
  ['What could make tomorrow a little easier than today?', 'מה יכול להפוך את מחר לקצת יותר קל מהיום?'],
  ['Which expectation could you reconsider?', 'איזו ציפייה אפשר לבחון מחדש?'],
  ['What would you like to make more room for this week?', 'לאיזה דבר היית רוצה לפנות יותר מקום השבוע?'],
  ['Where would a small pause help you see more clearly?', 'איפה עצירה קצרה יכולה לעזור לך לראות את הדברים בבהירות רבה יותר?'],
  ['What could you try this week to learn a little more about what you need?', 'מה אפשר לנסות השבוע כדי להבין קצת יותר מה נחוץ לך?'],
];

// Each pool cycles from a random starting point, avoiding repeats until all its variants have appeared.
const cursors = new Map();

// Keep the array result for existing clients while their cached app updates.
export function selectQuestions(_spread, lensIndex) {
  const pool = topicQuestions[lensIndex] ?? generalQuestions;
  const index = cursors.get(pool) ?? Math.floor(Math.random() * pool.length);
  cursors.set(pool, (index + 1) % pool.length);
  return [pool[index]];
}

export function localizeQuestion(pair, language) {
  return pair[language === 'he' ? 1 : 0];
}
