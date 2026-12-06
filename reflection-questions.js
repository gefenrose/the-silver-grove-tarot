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

const spreadQuestions = {
  daily: [
    ['What small choice today could reflect what you see in {first}?', 'איזו בחירה קטנה היום יכולה לשקף את מה שבולט לך בקלף {first}?'],
    ['What detail in {first} would you like to keep in mind today?', 'איזה פרט בקלף {first} היית רוצה לזכור היום?'],
    ['Where in your routine might the theme of {first} already be showing up?', 'איפה בשגרה שלך כבר אפשר לזהות את הנושא של הקלף {first}?'],
    ['If {first} were an invitation to slow down, where would you take it up?', 'אילו הקלף {first} היה מזמין אותך להאט, באיזה חלק של היום היה מתאים לקבל את ההזמנה?'],
    ['What is one ordinary moment you could look at differently after drawing {first}?', 'איזה רגע רגיל אפשר לראות קצת אחרת אחרי שליפת הקלף {first}?'],
    ['What would you want to remember about {first} when you look back on today?', 'מה היית רוצה לזכור מהקלף {first} כשמסתכלים אחורה על היום הזה?'],
  ],
  timeline: [
    ['What do {first} and {second} reveal about how your response to the situation has changed?', 'מה הקלפים {first} ו־{second} מראים על השינוי באופן שבו הגבת למצב?'],
    ['What from the past would you like to carry forward, and what could you leave behind?', 'מה מהעבר היית רוצה לקחת להמשך, ועל מה אפשר לוותר?'],
    ['What could you do now if you wanted to make room for the possibility you see in {third}?', 'מה אפשר לעשות עכשיו כדי לפנות מקום לאפשרות שרואים בקלף {third}?'],
    ['Where do you see a recurring pattern across the three cards, and when does it break?', 'איפה מופיע דפוס חוזר בשלושת הקלפים, ובאיזה רגע הוא משתנה?'],
    ['What does {focus} bring into view that you hadn’t considered before?', 'מה הקלף {focus} מעלה שלא עלה בדעתך קודם?'],
    ['Which shift between the past and present would you like to continue making?', 'איזה שינוי בין העבר להווה היית רוצה להמשיך לטפח?'],
  ],
  crossroads: [
    ['What does {first} make more visible about the first path?', 'מה הקלף {first} מבהיר לך לגבי הדרך הראשונה?'],
    ['Which possibility in the second path comes into focus with {second}?', 'איזו אפשרות בדרך השנייה בולטת יותר בעזרת הקלף {second}?'],
    ['What trade-off becomes easier to name when you compare {first} and {second}?', 'על איזה ויתור קל יותר להצביע כשמשווים בין הקלפים {first} ו־{second}?'],
    ['What question would {third} ask about both paths?', 'איזו שאלה הקלף {third} היה שואל על שתי הדרכים?'],
    ['Which part of each path could you explore without making a commitment today?', 'איזה חלק בכל אחת מהדרכים אפשר לבדוק בלי להתחייב היום?'],
    ['Where does {focus} bring up something the two options have in common?', 'איפה הקלף {focus} מעלה דבר שמשותף לשתי האפשרויות?'],
  ],
  celtic: [
    ['What connection do you see between {first} at the center and {second} as the challenge?', 'איזה קשר מופיע בין הקלף {first} במרכז לבין הקלף {second} בעמדת האתגר?'],
    ['How does the foundation card, {foundation}, change the way you understand the challenge?', 'איך קלף היסוד, {foundation}, משנה את האופן שבו האתגר נראה לך?'],
    ['What does {focus} draw your attention to among the many cards in this spread?', 'לאיזה חלק בפריסה מפנה הקלף {focus} את תשומת הלב?'],
    ['How do your hopes and fears affect the way you see the possible outcome?', 'איך התקוות והחששות שלך משפיעים על האופן שבו התוצאה האפשרית נראית לך?'],
    ['What is one thing you can influence, and one external factor you could account for?', 'על איזה דבר אחד אפשר להשפיע, ואיזה גורם חיצוני כדאי להביא בחשבון?'],
    ['What does {outcome} make worth watching for as this situation develops?', 'למה כדאי לשים לב כשהמצב מתפתח, בהשראת הקלף {outcome}?'],
  ],
};

// Each pool cycles from a random starting point, avoiding repeats until all its variants have appeared.
const cursors = new Map();

function nextFrom(pool, count) {
  const start = cursors.get(pool) ?? Math.floor(Math.random() * pool.length);
  cursors.set(pool, (start + count) % pool.length);
  return Array.from({ length: count }, (_, i) => pool[(start + i) % pool.length]);
}

export function selectQuestions(spread, lensIndex) {
  const topical = topicQuestions[lensIndex];
  const spreadPool = spreadQuestions[spread];
  return topical ? [...nextFrom(topical, 1), ...nextFrom(spreadPool, 1)] : nextFrom(spreadPool, 2);
}

export function localizeQuestion(pair, language, cards, emphasis) {
  const values = {
    first: cards[0]?.name,
    second: cards[1]?.name,
    third: cards[2]?.name,
    foundation: cards[3]?.name,
    outcome: cards[9]?.name,
    focus: (cards[emphasis] ?? cards[0])?.name,
  };
  return pair[language === 'he' ? 1 : 0].replace(/\{(\w+)\}/g, (_, key) => values[key]);
}
