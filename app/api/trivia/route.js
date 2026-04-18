import { NextResponse } from 'next/server';

const FALLBACK_QUESTIONS = {
  'Science and Technology': [
    {
      question: 'Which planet is known as the Red Planet?',
      correctAnswer: 'Mars',
      incorrectAnswers: ['Earth', 'Venus', 'Jupiter'],
      explanation: 'Iron-rich dust gives Mars its reddish appearance.'
    },
    {
      question: 'What does CPU stand for?',
      correctAnswer: 'Central Processing Unit',
      incorrectAnswers: ['Core Program Utility', 'Computer Power Unit', 'Central Program Unit'],
      explanation: 'CPU is the core component that processes instructions.'
    },
    {
      question: 'Which company developed the iPhone?',
      correctAnswer: 'Apple',
      incorrectAnswers: ['Samsung', 'Nokia', 'Sony'],
      explanation: 'Apple introduced the first iPhone in 2007.'
    },
    {
      question: 'What is the binary value of decimal 2?',
      correctAnswer: '10',
      incorrectAnswers: ['11', '01', '100'],
      explanation: 'In base-2, decimal 2 is represented as 10.'
    },
    {
      question: 'Which gas do plants absorb for photosynthesis?',
      correctAnswer: 'Carbon dioxide',
      incorrectAnswers: ['Oxygen', 'Nitrogen', 'Hydrogen'],
      explanation: 'Plants use carbon dioxide, water, and sunlight to make glucose.'
    },
    {
      question: 'What does HTTP stand for?',
      correctAnswer: 'HyperText Transfer Protocol',
      incorrectAnswers: ['Hyperlink Text Transfer Program', 'Home Tool Transfer Protocol', 'HyperText Transit Process'],
      explanation: 'HTTP is the web protocol used to transfer hypertext data.'
    }
  ],
  'History and Politics': [
    {
      question: 'Who was the first President of the United States?',
      correctAnswer: 'George Washington',
      incorrectAnswers: ['Thomas Jefferson', 'John Adams', 'Abraham Lincoln'],
      explanation: 'Washington served as president from 1789 to 1797.'
    },
    {
      question: 'In which year did World War II end?',
      correctAnswer: '1945',
      incorrectAnswers: ['1944', '1939', '1950'],
      explanation: 'The war ended in 1945 after Axis surrender.'
    },
    {
      question: 'Who gave the famous “I Have a Dream” speech?',
      correctAnswer: 'Martin Luther King Jr.',
      incorrectAnswers: ['Nelson Mandela', 'Malcolm X', 'Barack Obama'],
      explanation: 'The speech was delivered in Washington, D.C. in 1963.'
    },
    {
      question: 'Which empire built the Colosseum?',
      correctAnswer: 'Roman Empire',
      incorrectAnswers: ['Ottoman Empire', 'British Empire', 'Mongol Empire'],
      explanation: 'The Colosseum was built in ancient Rome under Roman rule.'
    },
    {
      question: 'What is the lower house of the U.S. Congress?',
      correctAnswer: 'House of Representatives',
      incorrectAnswers: ['Senate', 'Supreme Court', 'Cabinet'],
      explanation: 'Congress has two chambers: Senate and House.'
    },
    {
      question: 'Who was known as the Iron Lady?',
      correctAnswer: 'Margaret Thatcher',
      incorrectAnswers: ['Angela Merkel', 'Indira Gandhi', 'Golda Meir'],
      explanation: 'Thatcher, UK Prime Minister, was nicknamed the Iron Lady.'
    }
  ],
  Geography: [
    {
      question: 'What is the capital of Japan?',
      correctAnswer: 'Tokyo',
      incorrectAnswers: ['Kyoto', 'Osaka', 'Seoul'],
      explanation: 'Tokyo is the capital and largest city of Japan.'
    },
    {
      question: 'Which continent is the Sahara Desert in?',
      correctAnswer: 'Africa',
      incorrectAnswers: ['Asia', 'Australia', 'South America'],
      explanation: 'The Sahara spans much of North Africa.'
    },
    {
      question: 'Which is the largest ocean on Earth?',
      correctAnswer: 'Pacific Ocean',
      incorrectAnswers: ['Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean'],
      explanation: 'The Pacific is the largest and deepest ocean basin.'
    },
    {
      question: 'Mount Everest lies on the border of Nepal and which region?',
      correctAnswer: 'Tibet',
      incorrectAnswers: ['Bhutan', 'Pakistan', 'India'],
      explanation: 'Everest straddles Nepal and Tibet (China).'
    },
    {
      question: 'Which country has the most population?',
      correctAnswer: 'India',
      incorrectAnswers: ['China', 'United States', 'Indonesia'],
      explanation: 'India surpassed China as the most populous country.'
    },
    {
      question: 'What is the capital city of Canada?',
      correctAnswer: 'Ottawa',
      incorrectAnswers: ['Toronto', 'Vancouver', 'Montreal'],
      explanation: 'Ottawa is Canada’s federal capital city.'
    }
  ],
  'General Knowledge': [
    {
      question: 'How many continents are commonly recognized?',
      correctAnswer: '7',
      incorrectAnswers: ['5', '6', '8'],
      explanation: 'The common modern model lists seven continents.'
    },
    {
      question: 'How many days are there in a leap year?',
      correctAnswer: '366',
      incorrectAnswers: ['365', '364', '360'],
      explanation: 'Leap years add one extra day in February.'
    },
    {
      question: 'Which language has the most native speakers globally?',
      correctAnswer: 'Mandarin Chinese',
      incorrectAnswers: ['English', 'Spanish', 'Hindi'],
      explanation: 'Mandarin has the largest native speaker population.'
    },
    {
      question: 'What is the freezing point of water in Celsius?',
      correctAnswer: '0°C',
      incorrectAnswers: ['32°C', '10°C', '-10°C'],
      explanation: 'Pure water freezes at zero degrees Celsius.'
    },
    {
      question: 'Which shape has three sides?',
      correctAnswer: 'Triangle',
      incorrectAnswers: ['Square', 'Circle', 'Rectangle'],
      explanation: 'A triangle is defined by three sides and three angles.'
    },
    {
      question: 'How many colors are there in a rainbow traditionally?',
      correctAnswer: '7',
      incorrectAnswers: ['5', '6', '8'],
      explanation: 'The visible spectrum is traditionally grouped into seven colors.'
    }
  ],
  Entertainment: [
    {
      question: 'Which movie features Jack Sparrow?',
      correctAnswer: 'Pirates of the Caribbean',
      incorrectAnswers: ['Titanic', 'The Matrix', 'Inception'],
      explanation: 'Jack Sparrow is played by Johnny Depp in the franchise.'
    },
    {
      question: 'Who created the character Mickey Mouse?',
      correctAnswer: 'Walt Disney',
      incorrectAnswers: ['Stan Lee', 'George Lucas', 'Jim Henson'],
      explanation: 'Mickey Mouse was created by Walt Disney and Ub Iwerks.'
    },
    {
      question: 'Which streaming service produced “Stranger Things”?',
      correctAnswer: 'Netflix',
      incorrectAnswers: ['Hulu', 'Prime Video', 'Disney+'],
      explanation: 'Stranger Things is a Netflix original series.'
    },
    {
      question: 'Which instrument does a pianist play?',
      correctAnswer: 'Piano',
      incorrectAnswers: ['Violin', 'Flute', 'Drums'],
      explanation: 'A pianist is a musician who plays the piano.'
    },
    {
      question: 'Bollywood is primarily associated with films in which language?',
      correctAnswer: 'Hindi',
      incorrectAnswers: ['Tamil', 'Punjabi', 'Bengali'],
      explanation: 'Bollywood traditionally refers to Hindi-language cinema.'
    },
    {
      question: 'Who directed the movie “Jurassic Park”?',
      correctAnswer: 'Steven Spielberg',
      incorrectAnswers: ['James Cameron', 'Christopher Nolan', 'Ridley Scott'],
      explanation: 'Spielberg directed Jurassic Park, released in 1993.'
    }
  ],
  'Food and Drink': [
    {
      question: 'Which country is associated with sushi?',
      correctAnswer: 'Japan',
      incorrectAnswers: ['China', 'Thailand', 'Italy'],
      explanation: 'Sushi developed as a Japanese culinary tradition.'
    },
    {
      question: 'What is the main ingredient in guacamole?',
      correctAnswer: 'Avocado',
      incorrectAnswers: ['Tomato', 'Potato', 'Cucumber'],
      explanation: 'Guacamole is primarily made from mashed avocados.'
    },
    {
      question: 'Which vitamin is abundant in oranges?',
      correctAnswer: 'Vitamin C',
      incorrectAnswers: ['Vitamin D', 'Vitamin B12', 'Vitamin K'],
      explanation: 'Citrus fruits are known for high vitamin C content.'
    },
    {
      question: 'What type of pastry is used for croissants?',
      correctAnswer: 'Laminated dough',
      incorrectAnswers: ['Shortcrust', 'Choux', 'Sourdough'],
      explanation: 'Croissants use layered butter and dough called lamination.'
    },
    {
      question: 'Espresso originated in which country?',
      correctAnswer: 'Italy',
      incorrectAnswers: ['France', 'Brazil', 'Turkey'],
      explanation: 'Modern espresso brewing was pioneered in Italy.'
    },
    {
      question: 'What spice gives curry powder its yellow color?',
      correctAnswer: 'Turmeric',
      incorrectAnswers: ['Cumin', 'Paprika', 'Coriander'],
      explanation: 'Turmeric provides the bright yellow hue.'
    }
  ],
  'Business and Economy': [
    {
      question: 'What does GDP stand for?',
      correctAnswer: 'Gross Domestic Product',
      incorrectAnswers: ['Global Domestic Product', 'Gross Development Plan', 'General Domestic Price'],
      explanation: 'GDP measures the value of final goods and services produced.'
    },
    {
      question: 'Which market is known for buying and selling company shares?',
      correctAnswer: 'Stock market',
      incorrectAnswers: ['Real estate market', 'Labor market', 'Commodities market'],
      explanation: 'Stocks represent ownership in public companies.'
    },
    {
      question: 'What is inflation?',
      correctAnswer: 'General rise in prices',
      incorrectAnswers: ['Fall in prices', 'Increase in exports only', 'Higher stock returns'],
      explanation: 'Inflation means average prices increase over time.'
    },
    {
      question: 'Which institution is central to U.S. monetary policy?',
      correctAnswer: 'Federal Reserve',
      incorrectAnswers: ['IRS', 'SEC', 'World Bank'],
      explanation: 'The Federal Reserve sets key policy rates in the U.S.'
    },
    {
      question: 'What is profit?',
      correctAnswer: 'Revenue minus costs',
      incorrectAnswers: ['Costs minus revenue', 'Revenue plus taxes', 'Assets minus debt'],
      explanation: 'Profit is what remains after expenses are subtracted.'
    },
    {
      question: 'What does IPO stand for?',
      correctAnswer: 'Initial Public Offering',
      incorrectAnswers: ['Internal Price Option', 'Initial Private Offering', 'Investment Public Operation'],
      explanation: 'An IPO is when a private company lists shares publicly.'
    }
  ],
  Sports: [
    {
      question: 'How many players from one soccer team are on the field?',
      correctAnswer: '11',
      incorrectAnswers: ['10', '9', '12'],
      explanation: 'Standard soccer teams field eleven players.'
    },
    {
      question: 'Which sport uses a racket and shuttlecock?',
      correctAnswer: 'Badminton',
      incorrectAnswers: ['Tennis', 'Squash', 'Table Tennis'],
      explanation: 'Badminton is played with a shuttlecock.'
    },
    {
      question: 'In cricket, how many runs is a boundary over the rope?',
      correctAnswer: '6',
      incorrectAnswers: ['4', '2', '8'],
      explanation: 'A ball crossing the boundary in the air scores six runs.'
    },
    {
      question: 'Which country hosts Wimbledon?',
      correctAnswer: 'United Kingdom',
      incorrectAnswers: ['United States', 'Australia', 'France'],
      explanation: 'Wimbledon is held in London, England.'
    },
    {
      question: 'How long is a standard marathon?',
      correctAnswer: '42.195 km',
      incorrectAnswers: ['40 km', '45 km', '26 km'],
      explanation: 'The official marathon distance is 42.195 kilometers.'
    },
    {
      question: 'Which sport is associated with the NBA?',
      correctAnswer: 'Basketball',
      incorrectAnswers: ['Baseball', 'American football', 'Ice hockey'],
      explanation: 'NBA stands for National Basketball Association.'
    }
  ],
  'Literature and Arts': [
    {
      question: 'Who wrote “Romeo and Juliet”?',
      correctAnswer: 'William Shakespeare',
      incorrectAnswers: ['Jane Austen', 'Charles Dickens', 'Leo Tolstoy'],
      explanation: 'Shakespeare wrote the tragedy in the late 1500s.'
    },
    {
      question: 'Who painted the Mona Lisa?',
      correctAnswer: 'Leonardo da Vinci',
      incorrectAnswers: ['Pablo Picasso', 'Vincent van Gogh', 'Claude Monet'],
      explanation: 'The Mona Lisa is one of da Vinci’s most famous works.'
    },
    {
      question: 'What is a haiku traditionally known for?',
      correctAnswer: 'Short 3-line form',
      incorrectAnswers: ['Epic storytelling', 'Rhyming couplets', 'Stage directions'],
      explanation: 'Haiku is a concise Japanese poetic form in three lines.'
    },
    {
      question: 'Which art movement is Salvador Dalí linked to?',
      correctAnswer: 'Surrealism',
      incorrectAnswers: ['Cubism', 'Baroque', 'Impressionism'],
      explanation: 'Dalí is one of the best-known surrealist artists.'
    },
    {
      question: 'Who wrote “Pride and Prejudice”?',
      correctAnswer: 'Jane Austen',
      incorrectAnswers: ['Emily Brontë', 'Virginia Woolf', 'Mary Shelley'],
      explanation: 'Jane Austen published the novel in 1813.'
    },
    {
      question: 'What does a sculptor primarily create?',
      correctAnswer: 'Three-dimensional art',
      incorrectAnswers: ['Symphonies', 'Photographs', 'Short stories'],
      explanation: 'Sculpture is a 3D visual art form.'
    }
  ],
  'Culture and Society': [
    {
      question: 'Which festival is known as the Festival of Lights in India?',
      correctAnswer: 'Diwali',
      incorrectAnswers: ['Holi', 'Eid', 'Onam'],
      explanation: 'Diwali celebrates light, joy, and renewal.'
    },
    {
      question: 'What does “bilingual” mean?',
      correctAnswer: 'Speaking two languages',
      incorrectAnswers: ['Living in two countries', 'Reading only one script', 'Writing poetry'],
      explanation: 'Bilingual describes fluency in two languages.'
    },
    {
      question: 'Which day is widely observed as International Women’s Day?',
      correctAnswer: 'March 8',
      incorrectAnswers: ['January 1', 'April 22', 'June 5'],
      explanation: 'International Women’s Day is observed on March 8 each year.'
    },
    {
      question: 'What is cultural diversity?',
      correctAnswer: 'Presence of multiple cultures',
      incorrectAnswers: ['One global language', 'Same food worldwide', 'Single religion everywhere'],
      explanation: 'It means different cultural groups coexisting in a community.'
    },
    {
      question: 'What is a constitution?',
      correctAnswer: 'Fundamental legal framework',
      incorrectAnswers: ['A tax bill', 'A trade union', 'A city map'],
      explanation: 'A constitution sets foundational laws and principles.'
    },
    {
      question: 'What does civic responsibility include?',
      correctAnswer: 'Participating in community and voting',
      incorrectAnswers: ['Avoiding all public rules', 'Only private business', 'Ignoring local issues'],
      explanation: 'Civic responsibility includes informed participation in society.'
    }
  ]
};

function normalizeTrivia(raw, category) {
  if (!raw || typeof raw !== 'object') {
    throw new Error('Invalid trivia payload from model.');
  }

  const question = String(raw.question || '').trim();
  const correctAnswer = String(raw.correctAnswer || '').trim();
  const incorrectAnswers = Array.isArray(raw.incorrectAnswers)
    ? raw.incorrectAnswers.map((item) => String(item).trim()).filter(Boolean)
    : [];

  if (!question || !correctAnswer || incorrectAnswers.length < 3) {
    throw new Error('Model response missing required fields.');
  }

  return {
    category,
    question,
    correctAnswer,
    incorrectAnswers: incorrectAnswers.slice(0, 3),
    explanation: String(raw.explanation || '').trim()
  };
}

function pickFallbackQuestion(category) {
  const bank = FALLBACK_QUESTIONS[category] || FALLBACK_QUESTIONS['General Knowledge'];
  const index = Math.floor(Math.random() * bank.length);
  return bank[index];
}

async function generateWithOpenAI(category, difficulty) {
  const apiKey = process.env.OPENAI_API_KEY;
  const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';

  if (!apiKey) {
    return null;
  }

  const prompt = `You are creating one family-friendly trivia question.\nReturn strict JSON only with keys: question, correctAnswer, incorrectAnswers (array of exactly 3), explanation.\nCategory: ${category}\nDifficulty: ${difficulty}\nRules:\n- Exactly 4 distinct answer choices total\n- 1 correct and 3 plausible incorrect answers\n- Keep the question under 22 words\n- Avoid ambiguity\n- No markdown, no extra text`;

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model,
      temperature: 0.8,
      messages: [
        { role: 'system', content: 'You output only strict JSON.' },
        { role: 'user', content: prompt }
      ],
      response_format: { type: 'json_object' }
    })
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`OpenAI request failed: ${response.status} ${text}`);
  }

  const data = await response.json();
  const content = data?.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error('OpenAI did not return content.');
  }

  return normalizeTrivia(JSON.parse(content), category);
}

export async function POST(request) {
  try {
    const body = await request.json();
    const category = String(body?.category || 'General Knowledge');
    const difficulty = String(body?.difficulty || 'easy');

    let trivia = null;

    try {
      trivia = await generateWithOpenAI(category, difficulty);
    } catch (error) {
      console.error('OpenAI generation failed, falling back to mock:', error.message);
    }

    if (!trivia) {
      const fallback = pickFallbackQuestion(category);
      trivia = {
        category,
        ...fallback
      };
    }

    return NextResponse.json(trivia);
  } catch (error) {
    return NextResponse.json(
      { error: error.message || 'Failed to generate trivia.' },
      { status: 500 }
    );
  }
}
