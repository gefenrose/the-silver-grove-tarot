export const lenses = [
  {
    signal: 'I want to protect time for creative work, art, writing, practice, inspiration, or making a new project.',
    opening: 'Read the spread with your creative practice in mind. Notice which card points to a habit you can change this week.',
    question: 'What could you make room for by giving one obligation less of your time?',
  },
  {
    signal: 'I am deciding about a job, career path, professional opportunity, job offer, promotion, education, or work direction.',
    opening: 'Read the spread with both your work and the rest of your life in view. Each card offers a different way to think about what you need from your next step.',
    question: 'What would you need to learn about the next step before you could make a grounded choice?',
  },
  {
    signal: 'I am struggling with productivity, busyness, obligations, balance, scheduling, priorities, and how to use my time.',
    opening: 'Consider the relationship between what you feel responsible for and what you have energy for. The spread can help you decide where to put your attention first.',
    question: 'Which obligation could you share, postpone, or make smaller this week?',
  },
  {
    signal: 'I want to understand romance, love, dating, a partner, trust, intimacy, or a relationship.',
    opening: 'Consider what you can observe about this connection and what you need from it. The cards give you language for your own experience.',
    question: 'What could you ask directly that you’ve been trying to infer on your own?',
  },
  {
    signal: 'I am dealing with a friendship, family relationship, community, social connection, or a problem with someone close to me.',
    opening: 'Think about what you bring to this connection and what makes it feel mutual. Read the positions in terms of needs you can name and choices you can make.',
    question: 'What would a small, honest conversation make easier to understand?',
  },
  {
    signal: 'I need boundaries, I am facing conflict, people pleasing, disagreements, pressure or asserting myself.',
    opening: 'Look at the spread through the lens of boundaries. Where you feel pulled in several directions, name the part of the situation that is yours to handle.',
    question: 'What could a clear and respectful boundary sound like in your own words?',
  },
  {
    signal: 'I am making a decision between two choices, possibilities, paths, directions or options and want to decide what to do.',
    opening: 'Try using the positions to distinguish what matters most from what feels most urgent. Where two options are close, even a small experiment can give you useful information.',
    question: 'What could you try on a small scale before committing to a direction?',
  },
  {
    signal: 'I am moving, changing, starting over, uncertain about a transition, in a new phase or closing a chapter.',
    opening: 'Read the spread as a way to think about what you’re carrying into this transition. Give some attention to the routines and people that can anchor you during a change.',
    question: 'What is one dependable part of your life you could carry into this next phase?',
  },
  {
    signal: 'I am grieving, experiencing a loss, remembering something from the past, or trying to let go or find closure.',
    opening: 'Give yourself time with the parts of the spread that feel familiar. A card can name something you still care about or something you are ready to carry differently.',
    question: 'What part of this experience would you like to honor today?',
  },
  {
    signal: 'I feel exhausted, overwhelmed, burned out, anxious, tired, low energy, or need rest and calm.',
    opening: 'Read the cards at a pace that feels manageable. Look for one situation where asking for support or doing less could make room to recover.',
    question: 'What is one expectation you could ease for today?',
  },
  {
    signal: 'I am working on confidence, courage, finding my voice, my identity, self esteem, inner growth and self trust.',
    opening: 'Look for a place where you already act with the quality you want to develop. The spread may help you recognize a choice you made or a skill you’ve practiced.',
    question: 'When did you last trust your own judgment, and what made that possible?',
  },
  {
    signal: 'I am reflecting on money, stability, resources, saving, housing, finances or practical security.',
    opening: 'Use the cards to reflect on what makes you feel secure and where your resources go. A concrete inventory of your time, support, and options can help you see what is workable.',
    question: 'Which part of the situation could you clarify with a practical question or an updated plan?',
  },
  {
    signal: 'I want to focus on spiritual growth, intuition, dreams, ritual, reflection, values, or what is meaningful.',
    opening: 'Pay attention to the image or symbol you keep returning to. Its meaning may be clearest when you connect it to something specific you’ve noticed in your life.',
    question: 'What does the card image remind you of before you look up its meaning?',
  },
];

export const generalLens = {
  opening: 'Take a moment with the image that catches your attention first. See whether it reminds you of a choice, feeling, or pattern in your life.',
  question: 'Which part of the reading connects to something you can observe or act on today?',
};

const formatList = new Intl.ListFormat('en', { style: 'long', type: 'conjunction' });

function themes(card) {
  const keywords = card.isReversed ? card.reversed : card.upright;
  return formatList.format(keywords.toLowerCase().split(',').map(word => word.trim()));
}

function cardName(card) {
  return card.name + (card.isReversed ? ' reversed' : '');
}

export function makeReading(kind, cards, lens, emphasis) {
  const [first, second, third] = cards;
  const cardLines = {
    daily: () => cardName(first) + ' brings your attention to ' + themes(first) + '. Notice where that theme shows up in one ordinary choice today.',
    timeline: () => cardName(first) + ' in the past evokes ' + themes(first) +
      '. In the present, ' + cardName(second) + ' draws attention to ' + themes(second) +
      '. As a possible direction, ' + cardName(third) + ' introduces ' + themes(third) + '.',
    crossroads: () => 'The first path, represented by ' + cardName(first) + ', brings up ' + themes(first) +
      '. With ' + cardName(second) + ', the second path invites you to think about ' + themes(second) +
      '. As you compare them, ' + cardName(third) + ' asks you to weigh ' + themes(third) + '.',
    celtic: () => cardName(first) + ' at the center of the spread draws attention to ' + themes(first) +
      '. The challenge, ' + cardName(second) + ', brings ' + themes(second) +
      ' into the picture. What you’re consciously aiming for is reflected in ' + cardName(third) +
      ', which evokes ' + themes(third) + '. At the foundation, ' + cardName(cards[3]) +
      ' points to ' + themes(cards[3]) + '. The possible outcome, ' + cardName(cards[9]) + ', offers another way to think about ' + themes(cards[9]) + '.',
  };
  const focalCard = cards[emphasis];
  const paragraphs = [cardLines[kind]()];
  if (kind === 'celtic') {
    paragraphs.push('In the recent past, ' + cardName(cards[4]) + ' evokes ' + themes(cards[4]) +
      '. The near future, represented by ' + cardName(cards[5]) + ', opens a question about ' + themes(cards[5]) + '.');
    paragraphs.push(cardName(cards[6]) + ' reflects your approach through ' + themes(cards[6]) +
      '. Outside influences appear in ' + cardName(cards[7]) + ', with themes of ' + themes(cards[7]) +
      '. Among your hopes and fears, ' + cardName(cards[8]) + ' brings up ' + themes(cards[8]) +
      '. Consider ' + themes(cards[9]) + ' as one possible outcome suggested by ' + cardName(cards[9]) + '.');
  }
  paragraphs.push(lens.opening);
  if (cards.length > 1 && focalCard) {
    paragraphs.push(cardName(focalCard) + ' is a place to linger with this intention. Look at one detail in the image and think about what it adds to your reading.');
  }
  return { paragraphs, question: lens.question };
}
