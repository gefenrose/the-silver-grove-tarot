import { cardTextEn } from './reading-cards-en.js';
import { cardTextHe } from './reading-cards-he.js';

// Topic order matches the lenses in reading-content.js and reading-he.js; -1 is the general lens.
// Each row: [Major Arcana, Wands, Cups, Swords, Pentacles].
const angles = {
  en: {
    0: ['In creative work, a Major Arcana card suggests this is about more than a schedule: it touches why the work matters.', 'For creative work, Wands point to the spark itself: what is exciting enough to begin, even for ten minutes.', 'For creative work, Cups ask what feeling the work should carry, and what makes making it feel good.', 'For creative work, Swords point to the inner critic and to clarity: which thought helps, and which one only cuts.', 'For creative work, Pentacles point to the practical side: time, space, materials and a routine that can actually be kept.'],
    1: ['In a work decision, a Major Arcana card suggests the question is bigger than the job itself and touches the direction of a life.', 'In a work decision, Wands ask where energy and ambition actually want to go.', 'In a work decision, Cups ask what kind of daily atmosphere and relationships would be nourishing.', 'In a work decision, Swords ask for an honest list: what is clear, what is assumed, and what still needs checking.', 'In a work decision, Pentacles bring it down to earth: income, stability, skills and what is realistic.'],
    2: ['With a full schedule, a Major Arcana card hints that the pressure points to something bigger than the to-do list.', 'With a full schedule, Wands ask which tasks still have life in them and which run only on duty.', 'With a full schedule, Cups ask where the people and feelings that matter fit into the week.', 'With a full schedule, Swords invite one clean cut: something to decide, drop or postpone.', 'With a full schedule, Pentacles point to pacing and routine, the small structures that make a week workable.'],
    3: ['In matters of love, a Major Arcana card suggests something essential is moving, beyond the details of the day.', 'In matters of love, Wands speak of desire, attraction and the courage to show interest.', 'In matters of love, Cups go straight to the heart: closeness, feeling and mutual care.', 'In matters of love, Swords ask about communication: what has been said, what has not, and what needs saying gently.', 'In matters of love, Pentacles look at everyday reliability, the small acts that build trust.'],
    4: ['In a close relationship, a Major Arcana card suggests a deeper pattern is at work, not only a passing moment.', 'In a close relationship, Wands ask where the shared energy went and what could rekindle it.', 'In a close relationship, Cups ask what each side needs in order to feel seen.', 'In a close relationship, Swords point to words: a conversation, a misunderstanding or an honest sentence waiting to be said.', 'In a close relationship, Pentacles point to practical support: who shows up, and how.'],
    5: ['Around boundaries, a Major Arcana card suggests this is about identity, not only one conflict.', 'Around boundaries, Wands speak of holding ground with energy and warmth rather than anger.', 'Around boundaries, Cups ask where kindness to others has come at the expense of kindness to oneself.', 'Around boundaries, Swords help with clear words: one short, calm sentence that says where the line is.', 'Around boundaries, Pentacles point to concrete limits on time, money and effort.'],
    6: ['In this decision, a Major Arcana card suggests the choice touches something important about the larger path.', 'In this decision, Wands ask which option feels more alive when it is imagined in detail.', 'In this decision, Cups ask how each option feels in the body, beyond the arguments.', 'In this decision, Swords suggest writing down what is known, what is feared and what can be checked.', 'In this decision, Pentacles ask what each option means in practice: time, money and daily life.'],
    7: ['In a time of change, a Major Arcana card marks this as a real chapter, not a small adjustment.', 'In a time of change, Wands bring the energy to begin, and a reminder to keep a sustainable pace.', 'In a time of change, Cups make room for the feelings that come with leaving and arriving.', 'In a time of change, Swords help sort what to take along and what to leave behind.', 'In a time of change, Pentacles point to anchors: a home, a routine, a budget, a body that needs care.'],
    8: ['In grief or loss, a Major Arcana card honors how large this is.', 'In grief or loss, Wands may point to the life that still flickers, even when it is faint.', 'In grief or loss, Cups give space to feeling, to longing and to what is still loved.', 'In grief or loss, Swords name the pain honestly, without hurrying past it.', 'In grief or loss, Pentacles point to the body and to small practical comforts that hold a day together.'],
    9: ['In exhaustion, a Major Arcana card suggests the tiredness is asking for a real change, not only a short break.', 'In exhaustion, Wands ask where the fire went and what has been burning it down.', 'In exhaustion, Cups ask who or what could refill the cup a little.', 'In exhaustion, Swords point to thoughts that keep running, and to the relief of setting one down.', 'In exhaustion, Pentacles point to the basics: sleep, food, movement and help with practical things.'],
    10: ['Around confidence, a Major Arcana card speaks to identity itself, to the self that is taking shape now.', 'Around confidence, Wands speak of daring, of acting before feeling completely ready.', 'Around confidence, Cups ask about the inner voice on a hard day and whether it is kind.', 'Around confidence, Swords point to the story being told about the self, and whether it is fair.', 'Around confidence, Pentacles point to skills already earned through practice.'],
    11: ['Around money and security, a Major Arcana card suggests the question touches values, not only numbers.', 'Around money and security, Wands ask where initiative could open a new source.', 'Around money and security, Cups ask which feelings, worry, shame or hope, sit beside the numbers.', 'Around money and security, Swords invite a clear look at the real numbers and the real options.', 'Around money and security, Pentacles go straight to the practical: a budget, savings and one steady next step.'],
    12: ['On a spiritual path, a Major Arcana card is an archetype worth sitting with for a while.', 'On a spiritual path, Wands point to inspiration and to practices that light something up.', 'On a spiritual path, Cups point to intuition, dreams and what moves the heart.', 'On a spiritual path, Swords point to clarity and to questioning beliefs honestly.', 'On a spiritual path, Pentacles bring the spirit into the body and into daily ritual.'],
    [-1]: ['As a Major Arcana card, it points to a larger theme in this period of life.', 'As a Wands card, it speaks to energy, initiative and what wants to move forward.', 'As a Cups card, it speaks to feelings and relationships.', 'As a Swords card, it speaks to thoughts, words and decisions.', 'As a Pentacles card, it speaks to the body, work, money and daily life.'],
  },
  he: {
    0: ['ביצירה, קלף מהארקנה הגדולה מרמז שהעניין גדול יותר מלוח זמנים: הוא נוגע בסיבה שבגללה היצירה חשובה.', 'ביצירה, המטות מצביעים על הניצוץ עצמו: מה מלהיב מספיק כדי להתחיל, אפילו לעשר דקות.', 'ביצירה, הגביעים שואלים איזו תחושה היצירה אמורה לשאת, ומה הופך את העשייה לנעימה.', 'ביצירה, החרבות מצביעות על הקול הביקורתי ועל בהירות: איזו מחשבה עוזרת, ואיזו רק חותכת.', 'ביצירה, המטבעות מצביעים על הצד המעשי: זמן, מקום, חומרים ושגרה שאפשר באמת להתמיד בה.'],
    1: ['בהחלטה על עבודה, קלף מהארקנה הגדולה מרמז שהשאלה גדולה מהמשרה עצמה ונוגעת בכיוון של החיים.', 'בהחלטה על עבודה, המטות שואלים לאן האנרגיה והשאיפות באמת רוצות ללכת.', 'בהחלטה על עבודה, הגביעים שואלים איזו אווירה יומיומית ואילו קשרים יזינו.', 'בהחלטה על עבודה, החרבות מבקשות רשימה כנה: מה ברור, מה רק הנחה, ומה עוד צריך לבדוק.', 'בהחלטה על עבודה, המטבעות מורידים את השאלה לקרקע: הכנסה, יציבות, מיומנויות ומה מציאותי.'],
    2: ['כשהלו״ז עמוס, קלף מהארקנה הגדולה מרמז שהלחץ מצביע על משהו גדול יותר מרשימת המשימות.', 'כשהלו״ז עמוס, המטות שואלים באילו משימות עוד יש חיים, ואילו נעשות רק מתוך חובה.', 'כשהלו״ז עמוס, הגביעים שואלים איפה בשבוע יש מקום לאנשים ולרגשות שחשובים.', 'כשהלו״ז עמוס, החרבות מזמינות חיתוך אחד נקי: משהו להחליט עליו, לוותר עליו או לדחות.', 'כשהלו״ז עמוס, המטבעות מצביעים על קצב ושגרה, המבנים הקטנים שמאפשרים לשבוע להחזיק.'],
    3: ['באהבה, קלף מהארקנה הגדולה מרמז שמשהו מהותי זז, מעבר לפרטים של היומיום.', 'באהבה, המטות מדברים על תשוקה, משיכה ואומץ להראות עניין.', 'באהבה, הגביעים הולכים ישר ללב: קרבה, רגש ודאגה הדדית.', 'באהבה, החרבות שואלות על תקשורת: מה נאמר, מה לא נאמר, ומה צריך להיאמר בעדינות.', 'באהבה, המטבעות מתבוננים באמינות של היומיום, במעשים הקטנים שבונים אמון.'],
    4: ['בקשר קרוב, קלף מהארקנה הגדולה מרמז שפועל כאן דפוס עמוק, לא רק רגע חולף.', 'בקשר קרוב, המטות שואלים לאן הלכה האנרגיה המשותפת, ומה יכול להצית אותה שוב.', 'בקשר קרוב, הגביעים שואלים מה כל צד צריך כדי להרגיש שרואים אותו.', 'בקשר קרוב, החרבות מצביעות על מילים: שיחה, אי הבנה, או משפט כן שמחכה להיאמר.', 'בקשר קרוב, המטבעות מצביעים על תמיכה מעשית: מי מגיע כשצריך, ואיך.'],
    5: ['סביב גבולות, קלף מהארקנה הגדולה מרמז שהעניין נוגע בזהות, ולא רק בעימות אחד.', 'סביב גבולות, המטות מדברים על עמידה על שלך מתוך אנרגיה וחום, ולא מתוך כעס.', 'סביב גבולות, הגביעים שואלים איפה טוב הלב כלפי אחרים בא על חשבון טוב הלב כלפי עצמך.', 'סביב גבולות, החרבות עוזרות למצוא מילים ברורות: משפט אחד קצר ורגוע שאומר איפה עובר הקו.', 'סביב גבולות, המטבעות מצביעים על גבולות מוחשיים של זמן, כסף ומאמץ.'],
    6: ['בהחלטה הזאת, קלף מהארקנה הגדולה מרמז שהבחירה נוגעת במשהו חשוב בדרך הרחבה יותר.', 'בהחלטה הזאת, המטות שואלים איזו אפשרות מרגישה חיה יותר כשמדמיינים אותה בפירוט.', 'בהחלטה הזאת, הגביעים שואלים איך כל אפשרות מרגישה בגוף, מעבר לטיעונים.', 'בהחלטה הזאת, החרבות מציעות לכתוב מה ידוע, ממה יש חשש, ומה אפשר לבדוק.', 'בהחלטה הזאת, המטבעות שואלים מה כל אפשרות אומרת בפועל: זמן, כסף וחיי היומיום.'],
    7: ['בתקופת שינוי, קלף מהארקנה הגדולה מסמן שזה פרק של ממש, ולא התאמה קטנה.', 'בתקופת שינוי, המטות מביאים אנרגיה להתחיל, ותזכורת לשמור על קצב שאפשר להחזיק.', 'בתקופת שינוי, הגביעים נותנים מקום לרגשות שמגיעים עם עזיבה ועם הגעה.', 'בתקופת שינוי, החרבות עוזרות למיין מה לקחת הלאה ומה להשאיר מאחור.', 'בתקופת שינוי, המטבעות מצביעים על עוגנים: בית, שגרה, תקציב, וגוף שצריך טיפול.'],
    8: ['באבל או באובדן, קלף מהארקנה הגדולה מכבד את הגודל של מה שקרה.', 'באבל או באובדן, המטות אולי מצביעים על החיים שעוד מהבהבים, גם כשהם חלשים.', 'באבל או באובדן, הגביעים נותנים מקום לרגש, לגעגוע ולמה שעדיין אהוב.', 'באבל או באובדן, החרבות נותנות שם לכאב בכנות, בלי למהר לעבור הלאה.', 'באבל או באובדן, המטבעות מצביעים על הגוף ועל נחמות מעשיות קטנות שמחזיקות יום שלם.'],
    9: ['בעייפות, קלף מהארקנה הגדולה מרמז שהעייפות מבקשת שינוי של ממש, ולא רק הפסקה קצרה.', 'בעייפות, המטות שואלים לאן הלכה האש, ומה מכלה אותה.', 'בעייפות, הגביעים שואלים מי או מה יכולים למלא את הגביע קצת.', 'בעייפות, החרבות מצביעות על מחשבות שממשיכות לרוץ, ועל ההקלה שבהנחת אחת מהן.', 'בעייפות, המטבעות מצביעים על הבסיס: שינה, אוכל, תנועה ועזרה בדברים המעשיים.'],
    10: ['סביב ביטחון עצמי, קלף מהארקנה הגדולה מדבר על הזהות עצמה, על מי שמתהווה עכשיו.', 'סביב ביטחון עצמי, המטות מדברים על העזה, על פעולה עוד לפני שמרגישים מוכנים לגמרי.', 'סביב ביטחון עצמי, הגביעים שואלים על הקול הפנימי ביום קשה, ואם הוא מדבר ברוך.', 'סביב ביטחון עצמי, החרבות מצביעות על הסיפור שמסופר על עצמך, ושואלות אם הוא הוגן.', 'סביב ביטחון עצמי, המטבעות מצביעים על מיומנויות שכבר נרכשו בזכות תרגול.'],
    11: ['סביב כסף וביטחון, קלף מהארקנה הגדולה מרמז שהשאלה נוגעת בערכים, ולא רק במספרים.', 'סביב כסף וביטחון, המטות שואלים איפה יוזמה יכולה לפתוח מקור חדש.', 'סביב כסף וביטחון, הגביעים שואלים אילו רגשות, דאגה, בושה או תקווה, יושבים ליד המספרים.', 'סביב כסף וביטחון, החרבות מזמינות מבט צלול על המספרים האמיתיים ועל האפשרויות האמיתיות.', 'סביב כסף וביטחון, המטבעות הולכים ישר למעשי: תקציב, חיסכון וצעד יציב אחד קדימה.'],
    12: ['בדרך רוחנית, קלף מהארקנה הגדולה הוא ארכיטיפ ששווה לשהות לצדו זמן מה.', 'בדרך רוחנית, המטות מצביעים על השראה ועל תרגולים שמדליקים משהו.', 'בדרך רוחנית, הגביעים מצביעים על אינטואיציה, חלומות ומה שמרגש את הלב.', 'בדרך רוחנית, החרבות מצביעות על בהירות ועל בחינה כנה של אמונות.', 'בדרך רוחנית, המטבעות מביאים את הרוח אל הגוף ואל טקסים יומיומיים.'],
    [-1]: ['כקלף מהארקנה הגדולה, הוא מצביע על נושא רחב בתקופה הזאת של החיים.', 'כקלף מסדרת המטות, הוא מדבר על אנרגיה, יוזמה ומה שרוצה לנוע קדימה.', 'כקלף מסדרת הגביעים, הוא מדבר על רגשות ועל קשרים.', 'כקלף מסדרת החרבות, הוא מדבר על מחשבות, מילים והחלטות.', 'כקלף מסדרת המטבעות, הוא מדבר על הגוף, העבודה, הכסף והיומיום.'],
  },
};

const families = ['major', 'wands', 'cups', 'swords', 'pentacles'];

// Ways to introduce each position. {name} is replaced by the card name.
const frames = {
  en: {
    daily: [['Today’s card is {name}.', 'For today, the cards offer {name}.', '{name} comes up for today.']],
    timeline: [
      ['In the place of the past sits {name}.', 'Looking back, the past is shown by {name}.', '{name} stands for what has been.'],
      ['The present is held by {name}.', 'Right now, the cards show {name}.', '{name} speaks for the present.'],
      ['Toward the future comes {name}.', 'As a possible direction, the future shows {name}.', '{name} points to what may unfold next.'],
    ],
    crossroads: [
      ['The first path is drawn as {name}.', 'On the first path stands {name}.', '{name} describes the first path.'],
      ['The second path is drawn as {name}.', 'On the second path stands {name}.', '{name} describes the second path.'],
      ['What to weigh between them comes through {name}.', 'Between the two paths stands {name}.', '{name} names what is worth considering.'],
    ],
    celtic: [
      ['At the heart of the situation is {name}.', 'The center of the spread is {name}.'],
      ['Crossing it, as the challenge, is {name}.', 'The challenge laid across it is {name}.'],
      ['The conscious aim appears as {name}.', 'Above, as the conscious aim, is {name}.'],
      ['At the root lies {name}.', 'Beneath it all, at the root, is {name}.'],
      ['The recent past shows {name}.', 'Just behind is {name}.'],
      ['The near future brings {name}.', 'Just ahead is {name}.'],
      ['Your own approach appears as {name}.', 'The way you meet this is shown by {name}.'],
      ['Outside influences come through {name}.', 'From the surroundings comes {name}.'],
      ['Among hopes and fears is {name}.', 'Hopes and fears gather around {name}.'],
      ['The possible outcome is {name}.', 'Where this may lead is shown by {name}.'],
    ],
  },
  he: {
    daily: [['הקלף להיום הוא {name}.', 'להיום עלה הקלף {name}.', 'הקלף שנשלף להיום: {name}.']],
    timeline: [
      ['בעמדת העבר נמצא הקלף {name}.', 'במבט לאחור, את העבר מייצג הקלף {name}.', 'הקלף {name} עומד במקום של מה שהיה.'],
      ['את ההווה מחזיק הקלף {name}.', 'עכשיו, בהווה, עולה הקלף {name}.', 'הקלף {name} מדבר בשם ההווה.'],
      ['לעבר העתיד מגיע הקלף {name}.', 'ככיוון אפשרי לעתיד עולה הקלף {name}.', 'הקלף {name} מצביע על מה שעשוי להתפתח.'],
    ],
    crossroads: [
      ['את הדרך הראשונה מתאר הקלף {name}.', 'בדרך הראשונה עומד הקלף {name}.', 'הקלף {name} מתאר את הדרך הראשונה.'],
      ['את הדרך השנייה מתאר הקלף {name}.', 'בדרך השנייה עומד הקלף {name}.', 'הקלף {name} מתאר את הדרך השנייה.'],
      ['מה ששווה לשקול בין הדרכים עולה דרך הקלף {name}.', 'בין שתי הדרכים עומד הקלף {name}.', 'הקלף {name} נותן שם למה שכדאי להביא בחשבון.'],
    ],
    celtic: [
      ['בלב המצב נמצא הקלף {name}.', 'במרכז הפריסה עומד הקלף {name}.'],
      ['חוצה אותו, בתור האתגר, הקלף {name}.', 'האתגר שמונח לרוחבו הוא הקלף {name}.'],
      ['המטרה המודעת מופיעה כקלף {name}.', 'מעל, בעמדת המטרה המודעת, הקלף {name}.'],
      ['בשורש המצב נמצא הקלף {name}.', 'מתחת לכול, בשורש, הקלף {name}.'],
      ['העבר הקרוב מראה את הקלף {name}.', 'ממש מאחור נמצא הקלף {name}.'],
      ['העתיד הקרוב מביא את הקלף {name}.', 'ממש לפנים נמצא הקלף {name}.'],
      ['הגישה שלך מופיעה כקלף {name}.', 'האופן שבו המצב נפגש מצדך מוצג בקלף {name}.'],
      ['השפעות מבחוץ מגיעות דרך הקלף {name}.', 'מהסביבה מגיע הקלף {name}.'],
      ['בין התקוות לחששות נמצא הקלף {name}.', 'סביב הקלף {name} מתקבצות תקוות וחששות.'],
      ['התוצאה האפשרית היא הקלף {name}.', 'לאן זה עשוי להוביל מראה הקלף {name}.'],
    ],
  },
};

const openings = {
  en: {
    question: ['The intention for this reading: “{q}”.', 'This reading starts from the words “{q}”.', 'The question on the table is “{q}”.'],
    none: ['There was no written intention this time, so the cards speak to the day as it is.', 'Without a written intention, the reading stays close to ordinary life and the choices it holds.'],
  },
  he: {
    question: ['הכוונה לקריאה הזאת: ״{q}״.', 'הקריאה יוצאת מהמילים ״{q}״.', 'השאלה שמונחת על השולחן: ״{q}״.'],
    none: ['הפעם לא נכתבה כוונה, אז הקלפים מדברים אל היום כפי שהוא.', 'בלי כוונה כתובה, הקריאה נשארת קרובה לחיי היומיום ולבחירות שבהם.'],
  },
};

const patterns = {
  en: {
    majors: ['Several Major Arcana cards appeared, which suggests this is a meaningful period rather than a passing moment.', 'With this many Major Arcana cards, the spread seems to point to a larger chapter of life.'],
    reversed: ['Several cards are reversed, which often points to energy that is turned inward or held back, and asks for gentleness rather than force.', 'Many cards came up reversed: perhaps a sign to slow down and look at what is blocked before pushing on.'],
    suit: {
      wands: 'Wands lead this spread, so energy, initiative and desire are central.',
      cups: 'Cups lead this spread, so feelings and relationships are at its center.',
      swords: 'Swords lead this spread, so thoughts, words and decisions carry much of the weight.',
      pentacles: 'Pentacles lead this spread, so the practical, the body and daily life are in focus.',
    },
    emphasis: ['Of all the cards, {name} seems closest to the intention, and it may be worth returning to.', 'The card that speaks most directly to the intention seems to be {name}.'],
    flow: 'Read together, the movement goes from {from} toward {to}.',
    from: { major: 'a large, defining theme', wands: 'energy and action', cups: 'feeling and connection', swords: 'thought and decision', pentacles: 'the practical and everyday' },
    to: { major: 'a large, defining theme', wands: 'energy and action', cups: 'feeling and connection', swords: 'thought and decision', pentacles: 'the practical and everyday' },
  },
  he: {
    majors: ['הופיעו כמה קלפים מהארקנה הגדולה, וזה מרמז על תקופה משמעותית ולא על רגע חולף.', 'עם כל כך הרבה קלפים מהארקנה הגדולה, הפריסה נראית כמו פרק רחב יותר בחיים.'],
    reversed: ['כמה מהקלפים הפוכים, ולעתים קרובות זה מצביע על אנרגיה שפונה פנימה או נעצרת, ומבקש עדינות במקום כוח.', 'הרבה קלפים עלו הפוכים: אולי סימן להאט ולהתבונן במה שחסום לפני שדוחפים הלאה.'],
    suit: {
      wands: 'המטות מובילים את הפריסה, ולכן אנרגיה, יוזמה ותשוקה עומדות במרכז.',
      cups: 'הגביעים מובילים את הפריסה, ולכן רגשות וקשרים נמצאים בלב שלה.',
      swords: 'החרבות מובילות את הפריסה, ולכן מחשבות, מילים והחלטות נושאות חלק גדול מהמשקל.',
      pentacles: 'המטבעות מובילים את הפריסה, ולכן הצד המעשי, הגוף והיומיום נמצאים במוקד.',
    },
    emphasis: ['מבין כל הקלפים, הקלף {name} נראה הקרוב ביותר לכוונה, ושווה לחזור אליו.', 'הקלף שמדבר הכי ישירות אל הכוונה הוא כנראה {name}.'],
    flow: 'יחד, התנועה היא {from} {to}.',
    from: { major: 'מנושא גדול ומהותי', wands: 'מאנרגיה ומעשייה', cups: 'מרגש ומקשר', swords: 'ממחשבה ומהכרעה', pentacles: 'מהמעשי והיומיומי' },
    to: { major: 'אל נושא גדול ומהותי', wands: 'אל אנרגיה ועשייה', cups: 'אל רגש וקשר', swords: 'אל מחשבה והכרעה', pentacles: 'אל המעשי והיומיומי' },
  },
};

// A small seeded generator, so switching language keeps the same phrasing choices.
function random(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6D2B79F5) >>> 0;
    let value = Math.imul(state ^ (state >>> 15), 1 | state);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function familyOf(card) {
  return card.id.split('-')[1];
}

export function composeReading({ kind, cards, lensIndex, emphasis, question, language, lensOpening, seed }) {
  const pick = (() => {
    const next = random(seed);
    return list => list[Math.floor(next() * list.length)];
  })();
  const text = language === 'he' ? cardTextHe : cardTextEn;
  const topic = angles[language][lensIndex] ? lensIndex : -1;
  const angleFor = card => angles[language][topic][families.indexOf(familyOf(card))];
  const marker = language === 'he' ? ' (הפוך)' : ' (reversed)';
  // English minor card names need an article inside a sentence: "the Knight of Wands".
  const named = (card, start = false) => {
    const article = language === 'en' && familyOf(card) !== 'major' ? (start ? 'The ' : 'the ') : '';
    return article + card.name + (card.isReversed ? marker : '');
  };

  // Vary how the reading refers back to the card, so paragraphs do not all open the same way.
  function reading(card, withImage) {
    const [, upright, reversed] = text[card.id];
    let sentence = card.isReversed ? reversed : upright;
    if (language === 'he' && sentence.startsWith('הקלף ')) {
      sentence = pick(withImage ? ['הקלף ', 'הקלף הזה '] : ['הקלף ', 'הוא ', 'הקלף הזה ']) + sentence.slice(5);
    } else if (language === 'en' && sentence.startsWith('It ')) {
      sentence = pick(withImage ? ['It ', 'The card ', 'This card '] : ['It ', 'The card ']) + sentence.slice(3);
    }
    return sentence;
  }

  function describe(card, index, { image = true, angle = false } = {}) {
    const template = pick(frames[language][kind][index]);
    const frame = template.replace('{name}', named(card, template.startsWith('{name}')));
    return [frame, image ? text[card.id][0] : '', reading(card, image), angle ? angleFor(card) : '']
      .filter(Boolean).join(' ');
  }

  const quoted = template => {
    const filled = template.replace('{q}', question);
    return /[?!.׃]$/.test(question) ? filled.replace(/([?!.׃][”״])\.$/, '$1') : filled;
  };
  const intro = (question ? quoted(pick(openings[language].question)) : pick(openings[language].none)) + ' ' + lensOpening;

  const paragraphs = [intro];
  const focus = question && cards[emphasis] ? emphasis : 0;

  if (kind === 'celtic') {
    paragraphs.push(
      [0, 1].map(i => describe(cards[i], i, { angle: i === focus })).join(' '),
      [2, 3, 4, 5].map(i => describe(cards[i], i, { image: i === focus, angle: i === focus })).join(' '),
      [6, 7, 8, 9].map(i => describe(cards[i], i, { image: i === 9 || i === focus, angle: i === focus })).join(' '),
    );
  } else {
    cards.forEach((card, index) => paragraphs.push(describe(card, index, { angle: index === focus })));
  }

  if (cards.length > 1) {
    const notes = [];
    const counts = {};
    cards.forEach(card => { counts[familyOf(card)] = (counts[familyOf(card)] ?? 0) + 1; });
    const lead = families.slice(1).find(family => counts[family] >= Math.max(2, Math.ceil(cards.length * 0.4)));
    if ((counts.major ?? 0) >= Math.ceil(cards.length / 2)) notes.push(pick(patterns[language].majors));
    else if (lead) notes.push(patterns[language].suit[lead]);
    if (cards.filter(card => card.isReversed).length >= Math.ceil(cards.length / 2)) notes.push(pick(patterns[language].reversed));
    const first = familyOf(cards[0]);
    const last = familyOf(cards.at(-1));
    if (kind !== 'crossroads' && first !== last) {
      notes.push(patterns[language].flow.replace('{from}', patterns[language].from[first]).replace('{to}', patterns[language].to[last]));
    }
    if (question && cards[emphasis]) notes.push(pick(patterns[language].emphasis).replace('{name}', named(cards[emphasis])));
    if (notes.length) paragraphs.push(notes.join(' '));
  }

  return { paragraphs };
}
