import { BookOpen, Brain, Mic2, Sparkles } from 'lucide-react';

export interface TheoryContent {
  title: string;
  rules: string[];
  examples: string[];
  tip?: string;
}

export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number; // index 0-3
  explanation?: string;
}

export interface Topic {
  id: string;
  title: string;
  theory: TheoryContent;
  questions: Question[];
}

export const PRONUNCIATION_TOPICS: Topic[] = [
  {
    id: 's-es',
    title: 's/es pronunciation',
    theory: {
      title: 'Pronunciation of -s/-es (Cách phát âm đuôi -s/-es)',
      rules: [
        '/s/: Khi từ kết thúc bằng các phụ âm vô thanh: /p/, /t/, /k/, /f/, /θ/ (Mẹo: "Phải phục tùng thôi").',
        '/iz/: Khi từ kết thúc bằng các âm xuýt: /s/, /z/, /ʃ/, /tʃ/, /dʒ/, /ʒ/ (Thường là các chữ cái: s, ss, ch, sh, x, z, ge, ce).',
        '/z/: Khi từ kết thúc bằng các nguyên âm và phụ âm hữu thanh còn lại.'
      ],
      examples: [
        '/s/: stops, cats, books, laughs, months.',
        '/iz/: misses, watches, dishes, boxes, bridges.',
        '/z/: pens, bags, toys, trees, hills.'
      ],
      tip: 'Hãy nhớ câu thần chú "Sáng sớm chạy khắp phố phường" cho các âm kết thúc bằng /s, z, tʃ, ʃ, k, p, f, t/ để dễ phân biệt!'
    },
    questions: [
      {
        id: 1,
        text: 'Which word has the underlined part pronounced differently?',
        options: ['books', 'cats', 'dogs', 'maps'],
        correctAnswer: 2,
        explanation: '"dogs" kết thúc bằng âm /g/ (hữu thanh) nên phát âm là /z/. Các từ còn lại kết thúc bằng âm vô thanh (/k/, /t/, /p/) nên phát âm là /s/.'
      },
      {
        id: 2,
        text: 'Choose the word whose underlined part is pronounced /iz/:',
        options: ['pens', 'watches', 'cups', 'hats'],
        correctAnswer: 1,
        explanation: '"watches" kết thúc bằng âm /tʃ/ (âm xuýt) nên phát âm là /iz/.'
      },
      {
        id: 3,
        text: 'Which word ends in /z/?',
        options: ['laughs', 'photographs', 'tables', 'months'],
        correctAnswer: 2,
        explanation: '"tables" kết thúc bằng nguyên âm nên phát âm là /z/. "laughs" (/f/), "photographs" (/f/), "months" (/θ/) đều là âm vô thanh nên phát âm là /s/.'
      },
      {
        id: 4,
        text: 'Which word has the underlined part pronounced /s/?',
        options: ['bags', 'kids', 'hats', 'days'],
        correctAnswer: 2,
        explanation: '"hats" kết thúc bằng âm /t/ (vô thanh) nên phát âm là /s/.'
      },
      {
        id: 5,
        text: 'Which word has the underlined part pronounced /iz/?',
        options: ['boxes', 'pens', 'keys', 'doors'],
        correctAnswer: 0,
        explanation: '"boxes" kết thúc bằng âm /ks/ (âm xuýt) nên phát âm là /iz/.'
      },
      {
        id: 6,
        text: 'Which word ends in /s/?',
        options: ['roofs', 'beds', 'rooms', 'pencils'],
        correctAnswer: 0,
        explanation: '"roofs" kết thúc bằng âm /f/ (vô thanh) nên phát âm là /s/.'
      },
      {
        id: 7,
        text: 'Which word has the underlined part pronounced /z/?',
        options: ['works', 'stops', 'plays', 'laughs'],
        correctAnswer: 2,
        explanation: '"plays" kết thúc bằng nguyên âm nên phát âm là /z/.'
      },
      {
        id: 8,
        text: 'Which word has the underlined part pronounced /iz/?',
        options: ['matches', 'books', 'cats', 'maps'],
        correctAnswer: 0,
        explanation: '"matches" kết thúc bằng âm /tʃ/ (âm xuýt) nên phát âm là /iz/.'
      },
      {
        id: 9,
        text: 'Which word ends in /s/?',
        options: ['students', 'teachers', 'doctors', 'farmers'],
        correctAnswer: 0,
        explanation: '"students" kết thúc bằng âm /t/ (vô thanh) nên phát âm là /s/.'
      },
      {
        id: 10,
        text: 'Which word has the underlined part pronounced /z/?',
        options: ['months', 'paths', 'baths', 'clothes'],
        correctAnswer: 3,
        explanation: '"clothes" kết thúc bằng âm /ð/ (hữu thanh) nên phát âm là /z/.'
      },
      {
        id: 11,
        text: 'Which word ends in /s/?',
        options: ['stops', 'works', 'laughs', 'plays'],
        correctAnswer: 3
      },
      {
        id: 12,
        text: 'Which word has the underlined part pronounced /iz/?',
        options: ['misses', 'washes', 'watches', 'pens'],
        correctAnswer: 3
      },
      {
        id: 13,
        text: 'Which word ends in /z/?',
        options: ['bags', 'kids', 'dogs', 'cats'],
        correctAnswer: 3
      },
      {
        id: 14,
        text: 'Which word has the underlined part pronounced /s/?',
        options: ['roofs', 'proofs', 'books', 'days'],
        correctAnswer: 3
      },
      {
        id: 15,
        text: 'Which word has the underlined part pronounced /iz/?',
        options: ['boxes', 'classes', 'houses', 'tables'],
        correctAnswer: 3
      },
      {
        id: 16,
        text: 'Which word ends in /z/?',
        options: ['sinks', 'drinks', 'thinks', 'sings'],
        correctAnswer: 3
      },
      {
        id: 17,
        text: 'Which word has the underlined part pronounced /s/?',
        options: ['plates', 'dates', 'gates', 'roads'],
        correctAnswer: 3
      },
      {
        id: 18,
        text: 'Which word has the underlined part pronounced /iz/?',
        options: ['matches', 'finishes', 'brushes', 'goes'],
        correctAnswer: 3
      },
      {
        id: 19,
        text: 'Which word ends in /z/?',
        options: ['ships', 'lips', 'tips', 'ribs'],
        correctAnswer: 3
      },
      {
        id: 20,
        text: 'Which word has the underlined part pronounced /s/?',
        options: ['cakes', 'snakes', 'lakes', 'waves'],
        correctAnswer: 3
      },
      {
        id: 21,
        text: 'Which word has the underlined part pronounced /iz/?',
        options: ['kisses', 'wishes', 'teaches', 'reads'],
        correctAnswer: 3
      },
      {
        id: 22,
        text: 'Which word ends in /z/?',
        options: ['clocks', 'socks', 'rocks', 'songs'],
        correctAnswer: 3
      },
      {
        id: 23,
        text: 'Which word has the underlined part pronounced /s/?',
        options: ['cups', 'hats', 'maps', 'kids'],
        correctAnswer: 3
      },
      {
        id: 24,
        text: 'Which word has the underlined part pronounced /iz/?',
        options: ['pages', 'stages', 'bridges', 'names'],
        correctAnswer: 3
      },
      {
        id: 25,
        text: 'Which word ends in /z/?',
        options: ['laughs', 'coughs', 'photographs', 'plays'],
        correctAnswer: 3
      },
      { id: 26, text: 'Which word has the underlined part pronounced differently?', options: ['stops', 'works', 'laughs', 'plays'], correctAnswer: 3 },
      { id: 27, text: 'Which word has the underlined part pronounced differently?', options: ['misses', 'passes', 'likes', 'teaches'], correctAnswer: 2 },
      { id: 28, text: 'Which word has the underlined part pronounced differently?', options: ['books', 'cats', 'dogs', 'maps'], correctAnswer: 2 },
      { id: 29, text: 'Which word has the underlined part pronounced differently?', options: ['boxes', 'classes', 'houses', 'trees'], correctAnswer: 3 },
      { id: 30, text: 'Which word has the underlined part pronounced differently?', options: ['hats', 'caps', 'bags', 'tests'], correctAnswer: 2 },
      { id: 31, text: 'Which word has the underlined part pronounced differently?', options: ['pens', 'pencils', 'rulers', 'books'], correctAnswer: 3 },
      { id: 32, text: 'Which word has the underlined part pronounced differently?', options: ['kisses', 'wishes', 'finishes', 'goes'], correctAnswer: 3 },
      { id: 33, text: 'Which word has the underlined part pronounced differently?', options: ['walks', 'talks', 'drinks', 'sings'], correctAnswer: 3 },
      { id: 34, text: 'Which word has the underlined part pronounced differently?', options: ['faces', 'places', 'pages', 'names'], correctAnswer: 3 },
      { id: 35, text: 'Which word has the underlined part pronounced differently?', options: ['ships', 'boats', 'trains', 'trucks'], correctAnswer: 2 },
      { id: 36, text: 'Which word has the underlined part pronounced differently?', options: ['watches', 'matches', 'catches', 'makes'], correctAnswer: 3 },
      { id: 37, text: 'Which word has the underlined part pronounced differently?', options: ['cups', 'plates', 'forks', 'spoons'], correctAnswer: 3 },
      { id: 38, text: 'Which word has the underlined part pronounced differently?', options: ['buses', 'dishes', 'fixes', 'comes'], correctAnswer: 3 },
      { id: 39, text: 'Which word has the underlined part pronounced differently?', options: ['roofs', 'proofs', 'cliffs', 'lives'], correctAnswer: 3 },
      { id: 40, text: 'Which word has the underlined part pronounced differently?', options: ['laughs', 'coughs', 'graphs', 'photographs'], correctAnswer: 3 },
      { id: 41, text: 'Which word has the underlined part pronounced differently?', options: ['kites', 'bikes', 'likes', 'rides'], correctAnswer: 3 },
      { id: 42, text: 'Which word has the underlined part pronounced differently?', options: ['shops', 'stops', 'hops', 'jobs'], correctAnswer: 3 },
      { id: 43, text: 'Which word has the underlined part pronounced differently?', options: ['months', 'paths', 'baths', 'clothes'], correctAnswer: 3 },
      { id: 44, text: 'Which word has the underlined part pronounced differently?', options: ['cooks', 'looks', 'books', 'goods'], correctAnswer: 3 },
      { id: 45, text: 'Which word has the underlined part pronounced differently?', options: ['hopes', 'ropes', 'copes', 'robes'], correctAnswer: 3 },
      { id: 46, text: 'Which word has the underlined part pronounced differently?', options: ['units', 'topics', 'subjects', 'verbs'], correctAnswer: 3 },
      { id: 47, text: 'Which word has the underlined part pronounced differently?', options: ['sentences', 'phrases', 'words', 'clauses'], correctAnswer: 2 },
      { id: 48, text: 'Which word has the underlined part pronounced differently?', options: ['questions', 'answers', 'problems', 'tests'], correctAnswer: 3 },
      { id: 49, text: 'Which word has the underlined part pronounced differently?', options: ['students', 'teachers', 'parents', 'friends'], correctAnswer: 1 },
      { id: 50, text: 'Which word has the underlined part pronounced differently?', options: ['schools', 'classes', 'lessons', 'books'], correctAnswer: 1 }
    ]
  },
  {
    id: 'ed',
    title: 'ed pronunciation',
    theory: {
      title: 'Pronunciation of -ed (Cách phát âm đuôi -ed)',
      rules: [
        '/id/: Khi động từ kết thúc bằng âm /t/ hoặc /d/ (Mẹo: "Tiền đô").',
        '/t/: Khi động từ kết thúc bằng các âm vô thanh: /p/, /k/, /f/, /s/, /ʃ/, /tʃ/ (Mẹo: "Sáng sớm chạy khắp phố phường").',
        '/d/: Khi động từ kết thúc bằng các âm còn lại (nguyên âm và phụ âm hữu thanh).'
      ],
      examples: [
        '/id/: wanted, needed, decided, started.',
        '/t/: stopped, cooked, laughed, watched, washed, missed.',
        '/d/: played, cleaned, loved, used, moved.'
      ],
      tip: 'Hầu hết các động từ kết thúc bằng "e" thì ta chỉ việc xét âm cuối trước "e" đó (ví dụ: "dance" kết thúc bằng âm /s/ nên phát âm là /t/).'
    },
    questions: [
      {
        id: 1,
        text: 'Which word has the underlined part pronounced /id/?',
        options: ['worked', 'wanted', 'stopped', 'washed'],
        correctAnswer: 1
      },
      {
        id: 2,
        text: 'Which word has the underlined part pronounced /t/?',
        options: ['played', 'learned', 'helped', 'smiled'],
        correctAnswer: 2
      },
      {
        id: 3,
        text: 'Which word has the underlined part pronounced /d/?',
        options: ['decided', 'fixed', 'missed', 'arrived'],
        correctAnswer: 3
      },
      {
        id: 4,
        text: 'Which word has the underlined part pronounced /id/?',
        options: ['needed', 'cooked', 'watched', 'danced'],
        correctAnswer: 0
      },
      {
        id: 5,
        text: 'Which word has the underlined part pronounced /t/?',
        options: ['called', 'filled', 'looked', 'believed'],
        correctAnswer: 2
      },
      {
        id: 6,
        text: 'Which word has the underlined part pronounced /d/?',
        options: ['invited', 'provided', 'cleaned', 'added'],
        correctAnswer: 2
      },
      {
        id: 7,
        text: 'Which word has the underlined part pronounced /t/?',
        options: ['walked', 'talked', 'jumped', 'stayed'],
        correctAnswer: 3
      },
      {
        id: 8,
        text: 'Which word has the underlined part pronounced /id/?',
        options: ['waited', 'finished', 'missed', 'fixed'],
        correctAnswer: 0
      },
      {
        id: 9,
        text: 'Which word has the underlined part pronounced /d/?',
        options: ['prepared', 'watched', 'stopped', 'laughed'],
        correctAnswer: 0
      },
      {
        id: 10,
        text: 'Which word has the underlined part pronounced /t/?',
        options: ['used', 'closed', 'raised', 'asked'],
        correctAnswer: 3
      },
      {
        id: 11,
        text: 'Which word has the underlined part pronounced /id/?',
        options: ['visited', 'needed', 'wanted', 'played'],
        correctAnswer: 3
      },
      {
        id: 12,
        text: 'Which word has the underlined part pronounced /t/?',
        options: ['worked', 'stopped', 'washed', 'lived'],
        correctAnswer: 3
      },
      {
        id: 13,
        text: 'Which word has the underlined part pronounced /d/?',
        options: ['cleaned', 'played', 'learned', 'started'],
        correctAnswer: 3
      },
      {
        id: 14,
        text: 'Which word has the underlined part pronounced /t/?',
        options: ['fixed', 'missed', 'laughed', 'decided'],
        correctAnswer: 3
      },
      {
        id: 15,
        text: 'Which word has the underlined part pronounced /id/?',
        options: ['invited', 'provided', 'added', 'cooked'],
        correctAnswer: 3
      },
      {
        id: 16,
        text: 'Which word has the underlined part pronounced /d/?',
        options: ['walked', 'talked', 'jumped', 'stayed'],
        correctAnswer: 3
      },
      {
        id: 17,
        text: 'Which word has the underlined part pronounced /t/?',
        options: ['used', 'closed', 'raised', 'asked'],
        correctAnswer: 3
      },
      {
        id: 18,
        text: 'Which word has the underlined part pronounced /id/?',
        options: ['waited', 'finished', 'missed', 'fixed'],
        correctAnswer: 0
      },
      {
        id: 19,
        text: 'Which word has the underlined part pronounced /d/?',
        options: ['prepared', 'watched', 'stopped', 'laughed'],
        correctAnswer: 0
      },
      {
        id: 20,
        text: 'Which word has the underlined part pronounced /t/?',
        options: ['helped', 'smiled', 'played', 'learned'],
        correctAnswer: 0
      },
      {
        id: 21,
        text: 'Which word has the underlined part pronounced /id/?',
        options: ['decided', 'fixed', 'missed', 'arrived'],
        correctAnswer: 0
      },
      {
        id: 22,
        text: 'Which word has the underlined part pronounced /d/?',
        options: ['smiled', 'helped', 'fixed', 'missed'],
        correctAnswer: 0
      },
      {
        id: 23,
        text: 'Which word has the underlined part pronounced /t/?',
        options: ['danced', 'played', 'cleaned', 'arrived'],
        correctAnswer: 0
      },
      {
        id: 24,
        text: 'Which word has the underlined part pronounced /id/?',
        options: ['needed', 'worked', 'stopped', 'washed'],
        correctAnswer: 0
      },
      {
        id: 25,
        text: 'Which word has the underlined part pronounced /d/?',
        options: ['lived', 'worked', 'stopped', 'washed'],
        correctAnswer: 0
      },
      { id: 26, text: 'Which word has the underlined part pronounced differently?', options: ['played', 'stayed', 'lived', 'worked'], correctAnswer: 3 },
      { id: 27, text: 'Which word has the underlined part pronounced differently?', options: ['worked', 'watched', 'washed', 'wanted'], correctAnswer: 3 },
      { id: 28, text: 'Which word has the underlined part pronounced differently?', options: ['fixed', 'mixed', 'boxed', 'played'], correctAnswer: 3 },
      { id: 29, text: 'Which word has the underlined part pronounced differently?', options: ['called', 'filled', 'killed', 'visited'], correctAnswer: 3 },
      { id: 30, text: 'Which word has the underlined part pronounced differently?', options: ['visited', 'started', 'ended', 'loved'], correctAnswer: 3 },
      { id: 31, text: 'Which word has the underlined part pronounced differently?', options: ['loved', 'moved', 'saved', 'fixed'], correctAnswer: 3 },
      { id: 32, text: 'Which word has the underlined part pronounced differently?', options: ['stopped', 'hopped', 'shopped', 'robbed'], correctAnswer: 3 },
      { id: 33, text: 'Which word has the underlined part pronounced differently?', options: ['robbed', 'sobbed', 'grabbed', 'tapped'], correctAnswer: 3 },
      { id: 34, text: 'Which word has the underlined part pronounced differently?', options: ['tapped', 'clapped', 'slapped', 'poured'], correctAnswer: 3 },
      { id: 35, text: 'Which word has the underlined part pronounced differently?', options: ['poured', 'roared', 'soared', 'parted'], correctAnswer: 3 },
      { id: 36, text: 'Which word has the underlined part pronounced differently?', options: ['parted', 'carted', 'darted', 'smarted'], correctAnswer: 3 },
      { id: 37, text: 'Which word has the underlined part pronounced differently?', options: ['smarted', 'started', 'wanted', 'stayed'], correctAnswer: 3 },
      { id: 38, text: 'Which word has the underlined part pronounced differently?', options: ['stayed', 'played', 'prayed', 'passed'], correctAnswer: 3 },
      { id: 39, text: 'Which word has the underlined part pronounced differently?', options: ['passed', 'missed', 'kissed', 'killed'], correctAnswer: 3 },
      { id: 40, text: 'Which word has the underlined part pronounced differently?', options: ['killed', 'filled', 'spilled', 'stepped'], correctAnswer: 3 },
      { id: 41, text: 'Which word has the underlined part pronounced differently?', options: ['stepped', 'stopped', 'shopped', 'shared'], correctAnswer: 3 },
      { id: 42, text: 'Which word has the underlined part pronounced differently?', options: ['shared', 'cared', 'scared', 'shouted'], correctAnswer: 3 },
      { id: 43, text: 'Which word has the underlined part pronounced differently?', options: ['shouted', 'pointed', 'waited', 'walked'], correctAnswer: 3 },
      { id: 44, text: 'Which word has the underlined part pronounced differently?', options: ['walked', 'talked', 'looked', 'loved'], correctAnswer: 3 },
      { id: 45, text: 'Which word has the underlined part pronounced differently?', options: ['loved', 'lived', 'longed', 'laughed'], correctAnswer: 3 },
      { id: 46, text: 'Which word has the underlined part pronounced differently?', options: ['laughed', 'coughed', 'stuffed', 'started'], correctAnswer: 3 },
      { id: 47, text: 'Which word has the underlined part pronounced differently?', options: ['started', 'wanted', 'needed', 'named'], correctAnswer: 3 },
      { id: 48, text: 'Which word has the underlined part pronounced differently?', options: ['named', 'tamed', 'framed', 'finished'], correctAnswer: 3 },
      { id: 49, text: 'Which word has the underlined part pronounced differently?', options: ['finished', 'polished', 'published', 'painted'], correctAnswer: 3 },
      { id: 50, text: 'Which word has the underlined part pronounced differently?', options: ['painted', 'printed', 'pointed', 'played'], correctAnswer: 3 }
    ]
  },
  {
    id: 'odd-sound',
    title: 'odd sound out',
    theory: {
      title: 'Odd Sound Out (Phát âm khác biệt)',
      rules: [
        'Nguyên âm (Vowels): Chú ý các nguyên âm đơn (a, e, i, o, u) và nguyên âm đôi (ai, ei, ou...). Ví dụ: "cat" /æ/ khác "car" /ɑː/.',
        'Phụ âm (Consonants): Chú ý các phụ âm thường bị phát âm khác nhau như "c" (/k/ hoặc /s/), "g" (/g/ hoặc /dʒ/).',
        'Âm câm (Silent sounds): Một số từ có chữ cái không được phát âm. Ví dụ: "hour" (h câm), "know" (k câm).'
      ],
      examples: [
        'A: cat /æ/, hat /æ/, bag /æ/, father /ɑː/ -> father khác.',
        'CH: church /tʃ/, chair /tʃ/, school /k/, children /tʃ/ -> school khác.',
        'O: go /ou/, no /ou/, home /ou/, hot /ɒ/ -> hot khác.'
      ],
      tip: 'Khi làm bài, hãy đọc to từng từ lên (nếu có thể) để cảm nhận sự khác biệt của luồng hơi và vị trí lưỡi.'
    },
    questions: [
      {
        id: 1,
        text: 'Pick the odd one out:',
        options: ['meat', 'seat', 'great', 'beat'],
        correctAnswer: 2
      },
      {
        id: 2,
        text: 'Pick the odd one out:',
        options: ['school', 'child', 'cheese', 'church'],
        correctAnswer: 0
      },
      {
        id: 3,
        text: 'Pick the odd one out:',
        options: ['though', 'thought', 'through', 'tough'],
        correctAnswer: 3
      },
      {
        id: 4,
        text: 'Pick the odd one out:',
        options: ['cat', 'bat', 'mat', 'car'],
        correctAnswer: 3
      },
      {
        id: 5,
        text: 'Pick the odd one out:',
        options: ['sun', 'son', 'sugar', 'soon'],
        correctAnswer: 2
      },
      {
        id: 6,
        text: 'Pick the odd one out:',
        options: ['head', 'bread', 'team', 'health'],
        correctAnswer: 2
      },
      {
        id: 7,
        text: 'Pick the odd one out:',
        options: ['city', 'cat', 'cycle', 'center'],
        correctAnswer: 1
      },
      {
        id: 8,
        text: 'Pick the odd one out:',
        options: ['hour', 'honest', 'honor', 'house'],
        correctAnswer: 3
      },
      {
        id: 9,
        text: 'Pick the odd one out:',
        options: ['knife', 'know', 'knee', 'keep'],
        correctAnswer: 3
      },
      {
        id: 10,
        text: 'Pick the odd one out:',
        options: ['write', 'wrong', 'wrist', 'wait'],
        correctAnswer: 3
      },
      {
        id: 11,
        text: 'Pick the odd one out:',
        options: ['cat', 'bat', 'mat', 'car'],
        correctAnswer: 3
      },
      {
        id: 12,
        text: 'Pick the odd one out:',
        options: ['ship', 'chip', 'dish', 'fish'],
        correctAnswer: 1
      },
      {
        id: 13,
        text: 'Pick the odd one out:',
        options: ['though', 'thought', 'through', 'tough'],
        correctAnswer: 3
      },
      {
        id: 14,
        text: 'Pick the odd one out:',
        options: ['sun', 'son', 'sugar', 'soon'],
        correctAnswer: 2
      },
      {
        id: 15,
        text: 'Pick the odd one out:',
        options: ['head', 'bread', 'team', 'health'],
        correctAnswer: 2
      },
      {
        id: 16,
        text: 'Pick the odd one out:',
        options: ['city', 'cat', 'cycle', 'center'],
        correctAnswer: 1
      },
      {
        id: 17,
        text: 'Pick the odd one out:',
        options: ['hour', 'honest', 'honor', 'house'],
        correctAnswer: 3
      },
      {
        id: 18,
        text: 'Pick the odd one out:',
        options: ['knife', 'know', 'knee', 'keep'],
        correctAnswer: 3
      },
      {
        id: 19,
        text: 'Pick the odd one out:',
        options: ['write', 'wrong', 'wrist', 'wait'],
        correctAnswer: 3
      },
      {
        id: 20,
        text: 'Pick the odd one out:',
        options: ['meat', 'seat', 'great', 'beat'],
        correctAnswer: 2
      },
      {
        id: 21,
        text: 'Pick the odd one out:',
        options: ['school', 'child', 'cheese', 'church'],
        correctAnswer: 0
      },
      {
        id: 22,
        text: 'Pick the odd one out:',
        options: ['bear', 'pear', 'near', 'wear'],
        correctAnswer: 2
      },
      {
        id: 23,
        text: 'Pick the odd one out:',
        options: ['food', 'foot', 'look', 'book'],
        correctAnswer: 0
      },
      {
        id: 24,
        text: 'Pick the odd one out:',
        options: ['how', 'now', 'low', 'cow'],
        correctAnswer: 2
      },
      {
        id: 25,
        text: 'Pick the odd one out:',
        options: ['thin', 'thick', 'this', 'thank'],
        correctAnswer: 2
      },
      { id: 26, text: 'Pick the odd one out:', options: ['car', 'far', 'star', 'war'], correctAnswer: 3 },
      { id: 27, text: 'Pick the odd one out:', options: ['war', 'raw', 'saw', 'law'], correctAnswer: 0 },
      { id: 28, text: 'Pick the odd one out:', options: ['law', 'low', 'slow', 'know'], correctAnswer: 0 },
      { id: 29, text: 'Pick the odd one out:', options: ['know', 'now', 'how', 'cow'], correctAnswer: 0 },
      { id: 30, text: 'Pick the odd one out:', options: ['cow', 'low', 'show', 'grow'], correctAnswer: 0 },
      { id: 31, text: 'Pick the odd one out:', options: ['grow', 'flow', 'glow', 'plow'], correctAnswer: 3 },
      { id: 32, text: 'Pick the odd one out:', options: ['plow', 'allow', 'vow', 'bow'], correctAnswer: 3 },
      { id: 33, text: 'Pick the odd one out:', options: ['bow', 'low', 'show', 'row'], correctAnswer: 0 },
      { id: 34, text: 'Pick the odd one out:', options: ['row', 'now', 'how', 'wow'], correctAnswer: 0 },
      { id: 35, text: 'Pick the odd one out:', options: ['wow', 'cow', 'bow', 'low'], correctAnswer: 3 },
      { id: 36, text: 'Pick the odd one out:', options: ['low', 'slow', 'grow', 'now'], correctAnswer: 3 },
      { id: 37, text: 'Pick the odd one out:', options: ['now', 'how', 'wow', 'low'], correctAnswer: 3 },
      { id: 38, text: 'Pick the odd one out:', options: ['low', 'show', 'grow', 'how'], correctAnswer: 3 },
      { id: 39, text: 'Pick the odd one out:', options: ['how', 'now', 'wow', 'row'], correctAnswer: 3 },
      { id: 40, text: 'Pick the odd one out:', options: ['row', 'low', 'slow', 'now'], correctAnswer: 3 },
      { id: 41, text: 'Pick the odd one out:', options: ['now', 'how', 'wow', 'show'], correctAnswer: 3 },
      { id: 42, text: 'Pick the odd one out:', options: ['show', 'low', 'slow', 'how'], correctAnswer: 3 },
      { id: 43, text: 'Pick the odd one out:', options: ['how', 'now', 'wow', 'grow'], correctAnswer: 3 },
      { id: 44, text: 'Pick the odd one out:', options: ['grow', 'low', 'slow', 'now'], correctAnswer: 3 },
      { id: 45, text: 'Pick the odd one out:', options: ['now', 'how', 'wow', 'flow'], correctAnswer: 3 },
      { id: 46, text: 'Pick the odd one out:', options: ['flow', 'low', 'slow', 'how'], correctAnswer: 3 },
      { id: 47, text: 'Pick the odd one out:', options: ['how', 'now', 'wow', 'glow'], correctAnswer: 3 },
      { id: 48, text: 'Pick the odd one out:', options: ['glow', 'low', 'slow', 'now'], correctAnswer: 3 },
      { id: 49, text: 'Pick the odd one out:', options: ['now', 'how', 'wow', 'know'], correctAnswer: 3 },
      { id: 50, text: 'Pick the odd one out:', options: ['know', 'low', 'slow', 'how'], correctAnswer: 3 }
    ]
  },
  {
    id: 'word-stress',
    title: 'word stress',
    theory: {
      title: 'Word Stress (Trọng âm)',
      rules: [
        'Động từ có 2 âm tiết: Trọng âm thường rơi vào âm tiết thứ 2. Ví dụ: be\'gin, for\'get.',
        'Danh từ & Tính từ có 2 âm tiết: Trọng âm thường rơi vào âm tiết thứ 1. Ví dụ: \'father, \'happy.',
        'Từ có hậu tố -tion, -sion, -ic, -ity: Trọng âm rơi vào âm tiết ngay trước nó. Ví dụ: edu\'cation, fan\'tastic.',
        'Từ có hậu tố -ee, -eer, -ese, -ique: Trọng âm rơi vào chính nó. Ví dụ: ag\'ree, Vietna\'mese.'
      ],
      examples: [
        '\'student (n), \'beautiful (adj), de\'cide (v).',
        'infor\'mation (-tion), phy\'sician (-cian), Chi\'nese (-ese).'
      ],
      tip: 'Trọng âm không bao giờ rơi vào âm /ə/ (âm ơ ngắn). Nếu từ có âm này, hãy bỏ qua nó khi tìm trọng âm.'
    },
    questions: [
      {
        id: 1,
        text: 'Which word has a different stress pattern?',
        options: ['teacher', 'student', 'doctor', 'advice'],
        correctAnswer: 3
      },
      {
        id: 2,
        text: 'Which word is stressed on the second syllable?',
        options: ['nation', 'provide', 'happy', 'river'],
        correctAnswer: 1
      },
      {
        id: 3,
        text: 'Which word has a different stress pattern?',
        options: ['music', 'lesson', 'begin', 'pencil'],
        correctAnswer: 2
      },
      {
        id: 4,
        text: 'Which word is stressed on the first syllable?',
        options: ['agree', 'enjoy', 'forget', 'answer'],
        correctAnswer: 3
      },
      {
        id: 5,
        text: 'Which word has a different stress pattern?',
        options: ['important', 'beautiful', 'wonderful', 'dangerous'],
        correctAnswer: 0
      },
      {
        id: 6,
        text: 'Which word is stressed on the second syllable?',
        options: ['electric', 'history', 'science', 'physics'],
        correctAnswer: 0
      },
      {
        id: 7,
        text: 'Which word has a different stress pattern?',
        options: ['decision', 'tradition', 'collection', 'nation'],
        correctAnswer: 3
      },
      {
        id: 8,
        text: 'Which word is stressed on the first syllable?',
        options: ['arrive', 'return', 'visit', 'become'],
        correctAnswer: 2
      },
      {
        id: 9,
        text: 'Which word has a different stress pattern?',
        options: ['family', 'computer', 'animal', 'cinema'],
        correctAnswer: 1
      },
      {
        id: 10,
        text: 'Which word is stressed on the second syllable?',
        options: ['mountain', 'village', 'island', 'hotel'],
        correctAnswer: 3
      },
      {
        id: 11,
        text: 'Which word has a different stress pattern?',
        options: ['teacher', 'student', 'doctor', 'advice'],
        correctAnswer: 3
      },
      {
        id: 12,
        text: 'Which word is stressed on the second syllable?',
        options: ['nation', 'provide', 'happy', 'river'],
        correctAnswer: 1
      },
      {
        id: 13,
        text: 'Which word has a different stress pattern?',
        options: ['music', 'lesson', 'begin', 'pencil'],
        correctAnswer: 2
      },
      {
        id: 14,
        text: 'Which word is stressed on the first syllable?',
        options: ['agree', 'enjoy', 'forget', 'answer'],
        correctAnswer: 3
      },
      {
        id: 15,
        text: 'Which word has a different stress pattern?',
        options: ['important', 'beautiful', 'wonderful', 'dangerous'],
        correctAnswer: 0
      },
      {
        id: 16,
        text: 'Which word is stressed on the second syllable?',
        options: ['electric', 'history', 'science', 'physics'],
        correctAnswer: 0
      },
      {
        id: 17,
        text: 'Which word has a different stress pattern?',
        options: ['decision', 'tradition', 'collection', 'nation'],
        correctAnswer: 3
      },
      {
        id: 18,
        text: 'Which word is stressed on the first syllable?',
        options: ['arrive', 'return', 'visit', 'become'],
        correctAnswer: 2
      },
      {
        id: 19,
        text: 'Which word has a different stress pattern?',
        options: ['family', 'computer', 'animal', 'cinema'],
        correctAnswer: 1
      },
      {
        id: 20,
        text: 'Which word is stressed on the second syllable?',
        options: ['mountain', 'village', 'island', 'hotel'],
        correctAnswer: 3
      },
      {
        id: 21,
        text: 'Which word has a different stress pattern?',
        options: ['paper', 'story', 'report', 'window'],
        correctAnswer: 2
      },
      {
        id: 22,
        text: 'Which word is stressed on the first syllable?',
        options: ['believe', 'receive', 'prepare', 'order'],
        correctAnswer: 3
      },
      {
        id: 23,
        text: 'Which word has a different stress pattern?',
        options: ['dangerous', 'expensive', 'difficult', 'popular'],
        correctAnswer: 1
      },
      {
        id: 24,
        text: 'Which word is stressed on the second syllable?',
        options: ['garden', 'market', 'police', 'office'],
        correctAnswer: 2
      },
      {
        id: 25,
        text: 'Which word has a different stress pattern?',
        options: ['active', 'polite', 'quiet', 'lazy'],
        correctAnswer: 1
      },
      { id: 26, text: 'Which word has a different stress pattern?', options: ['advice', 'agree', 'allow', 'answer'], correctAnswer: 3 },
      { id: 27, text: 'Which word has a different stress pattern?', options: ['answer', 'borrow', 'cancel', 'decide'], correctAnswer: 3 },
      { id: 28, text: 'Which word has a different stress pattern?', options: ['decide', 'enjoy', 'forget', 'finish'], correctAnswer: 3 },
      { id: 29, text: 'Which word has a different stress pattern?', options: ['finish', 'happen', 'listen', 'invite'], correctAnswer: 3 },
      { id: 30, text: 'Which word has a different stress pattern?', options: ['invite', 'offer', 'order', 'open'], correctAnswer: 0 },
      { id: 31, text: 'Which word has a different stress pattern?', options: ['open', 'paper', 'pencil', 'prepare'], correctAnswer: 3 },
      { id: 32, text: 'Which word has a different stress pattern?', options: ['prepare', 'promise', 'provide', 'receive'], correctAnswer: 1 },
      { id: 33, text: 'Which word has a different stress pattern?', options: ['receive', 'reduce', 'refuse', 'reason'], correctAnswer: 3 },
      { id: 34, text: 'Which word has a different stress pattern?', options: ['reason', 'river', 'ruler', 'return'], correctAnswer: 3 },
      { id: 35, text: 'Which word has a different stress pattern?', options: ['return', 'repeat', 'repair', 'ready'], correctAnswer: 3 },
      { id: 36, text: 'Which word has a different stress pattern?', options: ['ready', 'study', 'story', 'suggest'], correctAnswer: 3 },
      { id: 37, text: 'Which word has a different stress pattern?', options: ['suggest', 'support', 'supply', 'summer'], correctAnswer: 3 },
      { id: 38, text: 'Which word has a different stress pattern?', options: ['summer', 'winter', 'autumn', 'above'], correctAnswer: 3 },
      { id: 39, text: 'Which word has a different stress pattern?', options: ['above', 'about', 'again', 'after'], correctAnswer: 3 },
      { id: 40, text: 'Which word has a different stress pattern?', options: ['after', 'before', 'behind', 'between'], correctAnswer: 0 },
      { id: 41, text: 'Which word has a different stress pattern?', options: ['between', 'beyond', 'below', 'busy'], correctAnswer: 3 },
      { id: 42, text: 'Which word has a different stress pattern?', options: ['busy', 'city', 'country', 'control'], correctAnswer: 3 },
      { id: 43, text: 'Which word has a different stress pattern?', options: ['control', 'contain', 'collect', 'clever'], correctAnswer: 3 },
      { id: 44, text: 'Which word has a different stress pattern?', options: ['clever', 'happy', 'heavy', 'hotel'], correctAnswer: 3 },
      { id: 45, text: 'Which word has a different stress pattern?', options: ['hotel', 'police', 'report', 'party'], correctAnswer: 3 },
      { id: 46, text: 'Which word has a different stress pattern?', options: ['party', 'pencil', 'pocket', 'prefer'], correctAnswer: 3 },
      { id: 47, text: 'Which word has a different stress pattern?', options: ['prefer', 'prevent', 'protect', 'proper'], correctAnswer: 3 },
      { id: 48, text: 'Which word has a different stress pattern?', options: ['proper', 'public', 'publish', 'pursue'], correctAnswer: 3 },
      { id: 49, text: 'Which word has a different stress pattern?', options: ['pursue', 'pity', 'power', 'pretty'], correctAnswer: 0 },
      { id: 50, text: 'Which word has a different stress pattern?', options: ['pretty', 'quiet', 'rather', 'reply'], correctAnswer: 3 }
    ]
  }
];

export const GRAMMAR_TOPICS: Topic[] = [
  {
    id: 'tenses',
    title: 'Tenses',
    theory: {
      title: 'English Tenses Review (Ôn tập các thì)',
      rules: [
        '1. Present Simple (Hiện tại đơn): S + V(s/es). Dùng cho thói quen, sự thật hiển nhiên. Lưu ý: Trạng từ chỉ tần suất (always, usually...) đứng trước động từ thường, sau "to be".',
        '2. Present Continuous (Hiện tại tiếp diễn): S + am/is/are + V-ing. Dùng cho hành động đang xảy ra hoặc kế hoạch tương lai gần. Lưu ý: Không dùng với động từ chỉ trạng thái (stative verbs) như: like, love, hate, want, know, understand, believe...',
        '3. Past Simple (Quá khứ đơn): S + V2/ed. Hành động đã kết thúc trong quá khứ. Dấu hiệu: yesterday, last week, ago, in + năm quá khứ.',
        '4. Past Continuous (Quá khứ tiếp diễn): S + was/were + V-ing. Hành động đang xảy ra tại thời điểm xác định trong quá khứ. Cấu trúc When/While: "When + Past Simple, Past Continuous" (hành động xen vào) hoặc "While + Past Continuous, Past Continuous" (hai hành động song song).',
        '5. Present Perfect (Hiện tại hoàn thành): S + have/has + V3/ed. Dùng cho hành động vừa mới xảy ra (just), hành động lặp lại nhiều lần, hoặc hành động bắt đầu trong quá khứ kéo dài đến hiện tại. Dấu hiệu: since (+ mốc), for (+ khoảng), already, yet, ever, never, so far, recently.',
        '6. Past Perfect (Quá khứ hoàn thành): S + had + V3/ed. Hành động xảy ra TRƯỚC một hành động quá khứ khác. "By the time/Before + Past Simple, Past Perfect" hoặc "After + Past Perfect, Past Simple".',
        '7. Future Simple (Tương lai đơn): S + will + V-inf. Dự đoán không căn cứ hoặc quyết định tức thời. "Be going to" dùng cho dự định có sẵn hoặc dự đoán có căn cứ.',
        '8. Phân biệt Present Perfect & Past Simple: Past Simple dùng cho thời gian XÁC ĐỊNH (yesterday, in 2020). Present Perfect dùng cho thời gian KHÔNG XÁC ĐỊNH hoặc kéo dài đến hiện tại.'
      ],
      examples: [
        'She always gets up early. (Trạng từ chỉ tần suất)',
        'I am feeling tired. (SAI: I am wanting - ĐÚNG: I want)',
        'While I was watching TV, the lights went out. (Hành động xen vào)',
        'I have seen this film three times. (Lặp lại nhiều lần)',
        'They had left before we arrived. (Hành động xảy ra trước)',
        'Look at the clouds! It is going to rain. (Dự đoán có căn cứ)',
        'I saw him yesterday. (Xác định) - I have seen him before. (Không xác định)'
      ],
      tip: 'Bí kíp: Hãy tìm "từ khóa" (signal words) trong câu trước khi chia thì. Nếu không có từ khóa, hãy xét mối quan hệ giữa các hành động (song song, xen vào, trước-sau). Đặc biệt lưu ý: Since + mốc thời gian (2010, last week), For + khoảng thời gian (2 years, a long time).'
    },
    questions: [
      {
        id: 1,
        text: 'She ______ her homework at the moment.',
        options: ['does', 'is doing', 'did', 'has done'],
        correctAnswer: 1,
        explanation: '"at the moment" là dấu hiệu của thì Hiện tại tiếp diễn (am/is/are + V-ing).'
      },
      {
        id: 2,
        text: 'I ______ this movie three times already.',
        options: ['see', 'saw', 'am seeing', 'have seen'],
        correctAnswer: 3,
        explanation: '"already" và số lần lặp lại (three times) là dấu hiệu của thì Hiện tại hoàn thành (have/has + V3/ed).'
      },
      {
        id: 3,
        text: 'They ______ to the cinema last night.',
        options: ['go', 'went', 'have gone', 'are going'],
        correctAnswer: 1,
        explanation: '"last night" là dấu hiệu của thì Quá khứ đơn (V2/ed).'
      },
      {
        id: 4,
        text: 'Look! The bus ______.',
        options: ['comes', 'is coming', 'came', 'has come'],
        correctAnswer: 1,
        explanation: '"Look!" dùng để gây sự chú ý về một hành động đang xảy ra, nên dùng thì Hiện tại tiếp diễn.'
      },
      {
        id: 5,
        text: 'We ______ in this city for ten years.',
        options: ['live', 'are living', 'have lived', 'lived'],
        correctAnswer: 2,
        explanation: '"for ten years" (khoảng thời gian) là dấu hiệu của thì Hiện tại hoàn thành.'
      },
      {
        id: 6,
        text: 'He usually ______ up early in the morning.',
        options: ['gets', 'is getting', 'got', 'has gotten'],
        correctAnswer: 0,
        explanation: '"usually" (trạng từ chỉ tần suất) là dấu hiệu của thì Hiện tại đơn, diễn tả thói quen.'
      },
      {
        id: 7,
        text: 'When I was a child, I ______ to play with dolls.',
        options: ['like', 'liked', 'have liked', 'am liking'],
        correctAnswer: 1,
        explanation: '"When I was a child" xác định thời điểm trong quá khứ, nên dùng thì Quá khứ đơn.'
      },
      {
        id: 8,
        text: 'By the time she arrived, we ______ dinner.',
        options: ['finish', 'finished', 'have finished', 'had finished'],
        correctAnswer: 3,
        explanation: '"By the time + Quá khứ đơn" thì vế còn lại dùng Quá khứ hoàn thành (had + V3/ed) để diễn tả hành động xảy ra trước.'
      },
      {
        id: 9,
        text: 'I ______ my keys. I can\'t find them anywhere.',
        options: ['lose', 'lost', 'have lost', 'am losing'],
        correctAnswer: 2,
        explanation: 'Hành động mất chìa khóa xảy ra không rõ thời gian và để lại kết quả ở hiện tại (không tìm thấy), nên dùng thì Hiện tại hoàn thành.'
      },
      {
        id: 10,
        text: 'What ______ you ______ at 8 PM yesterday?',
        options: ['do/do', 'did/do', 'were/doing', 'have/done'],
        correctAnswer: 2,
        explanation: '"at 8 PM yesterday" là thời điểm xác định trong quá khứ, nên dùng thì Quá khứ tiếp diễn (was/were + V-ing).'
      },
      {
        id: 11,
        text: 'They _______ to the cinema every Sunday.',
        options: ['go', 'goes', 'are going', 'went'],
        correctAnswer: 0
      },
      {
        id: 12,
        text: 'I _______ my keys. Have you seen them?',
        options: ['lose', 'lost', 'have lost', 'am losing'],
        correctAnswer: 2
      },
      {
        id: 13,
        text: 'Look! The bus _______.',
        options: ['comes', 'is coming', 'has come', 'came'],
        correctAnswer: 1
      },
      {
        id: 14,
        text: 'We _______ in this house since 2010.',
        options: ['live', 'lived', 'are living', 'have lived'],
        correctAnswer: 3
      },
      {
        id: 15,
        text: 'What _______ you _______ at 8 PM last night?',
        options: ['do/do', 'did/do', 'were/doing', 'are/doing'],
        correctAnswer: 2
      },
      {
        id: 16,
        text: 'By the time we got there, the film _______.',
        options: ['starts', 'started', 'has started', 'had started'],
        correctAnswer: 3
      },
      {
        id: 17,
        text: 'If it _______ tomorrow, we will stay at home.',
        options: ['rains', 'rain', 'will rain', 'is raining'],
        correctAnswer: 0
      },
      {
        id: 18,
        text: 'I _______ a new car next month.',
        options: ['buy', 'bought', 'am going to buy', 'have bought'],
        correctAnswer: 2
      },
      {
        id: 19,
        text: 'She _______ English for five years.',
        options: ['learns', 'is learning', 'has learned', 'learned'],
        correctAnswer: 2
      },
      {
        id: 20,
        text: 'When I was a child, I _______ swimming every day.',
        options: ['go', 'went', 'have gone', 'am going'],
        correctAnswer: 1
      },
      {
        id: 21,
        text: 'Listen! Someone _______ the piano.',
        options: ['plays', 'is playing', 'has played', 'played'],
        correctAnswer: 1
      },
      {
        id: 22,
        text: 'I _______ my breakfast already.',
        options: ['eat', 'ate', 'have eaten', 'am eating'],
        correctAnswer: 2
      },
      {
        id: 23,
        text: 'They _______ a party next Saturday.',
        options: ['have', 'are having', 'had', 'have had'],
        correctAnswer: 1
      },
      {
        id: 24,
        text: 'He _______ his work before he went out.',
        options: ['finishes', 'finished', 'has finished', 'had finished'],
        correctAnswer: 3
      },
      {
        id: 25,
        text: 'I _______ you as soon as I arrive.',
        options: ['call', 'will call', 'called', 'have called'],
        correctAnswer: 1
      },
      { id: 26, text: 'She _______ to music every night.', options: ['listen', 'listens', 'is listening', 'listened'], correctAnswer: 1 },
      { id: 27, text: 'They _______ football when it started to rain.', options: ['play', 'played', 'were playing', 'have played'], correctAnswer: 2 },
      { id: 28, text: 'I _______ him for five years.', options: ['know', 'knew', 'have known', 'am knowing'], correctAnswer: 2 },
      { id: 29, text: 'He _______ his car last week.', options: ['sells', 'sold', 'has sold', 'is selling'], correctAnswer: 1 },
      { id: 30, text: 'Look! The sun _______ up.', options: ['comes', 'is coming', 'came', 'has come'], correctAnswer: 1 },
      { id: 31, text: 'We _______ to the beach next summer.', options: ['go', 'went', 'will go', 'have gone'], correctAnswer: 2 },
      { id: 32, text: 'She _______ her lunch already.', options: ['eats', 'ate', 'is eating', 'has eaten'], correctAnswer: 3 },
      { id: 33, text: 'They _______ in this house since 2010.', options: ['live', 'lived', 'have lived', 'are living'], correctAnswer: 2 },
      { id: 34, text: 'I _______ a book when the phone rang.', options: ['read', 'was reading', 'have read', 'am reading'], correctAnswer: 1 },
      { id: 35, text: 'He _______ his homework before he went out.', options: ['does', 'did', 'has done', 'had done'], correctAnswer: 3 },
      { id: 36, text: 'She _______ very well.', options: ['sing', 'sings', 'is singing', 'sang'], correctAnswer: 1 },
      { id: 37, text: 'They _______ to school by bus.', options: ['go', 'goes', 'are going', 'went'], correctAnswer: 0 },
      { id: 38, text: 'I _______ my dinner now.', options: ['eat', 'am eating', 'ate', 'have eaten'], correctAnswer: 1 },
      { id: 39, text: 'He _______ to London twice.', options: ['is', 'was', 'has been', 'had been'], correctAnswer: 2 },
      { id: 40, text: 'She _______ a new dress yesterday.', options: ['buys', 'bought', 'has bought', 'is buying'], correctAnswer: 1 },
      { id: 41, text: 'We _______ English for three years.', options: ['learn', 'learned', 'have learned', 'are learning'], correctAnswer: 2 },
      { id: 42, text: 'They _______ their work yet.', options: ['don\'t finish', 'didn\'t finish', 'haven\'t finished', 'hadn\'t finished'], correctAnswer: 2 },
      { id: 43, text: 'I _______ you tomorrow.', options: ['see', 'saw', 'will see', 'have seen'], correctAnswer: 2 },
      { id: 44, text: 'He _______ his breakfast at 7 AM.', options: ['eats', 'ate', 'is eating', 'has eaten'], correctAnswer: 1 },
      { id: 45, text: 'She _______ a letter at the moment.', options: ['writes', 'is writing', 'wrote', 'has written'], correctAnswer: 1 },
      { id: 46, text: 'They _______ here for a long time.', options: ['are', 'were', 'have been', 'had been'], correctAnswer: 2 },
      { id: 47, text: 'I _______ my homework when you called.', options: ['do', 'was doing', 'did', 'have done'], correctAnswer: 1 },
      { id: 48, text: 'He _______ to bed late last night.', options: ['goes', 'went', 'has gone', 'is going'], correctAnswer: 1 },
      { id: 49, text: 'She _______ her keys again.', options: ['loses', 'lost', 'has lost', 'is losing'], correctAnswer: 2 },
      { id: 50, text: 'We _______ to the cinema tonight.', options: ['go', 'are going', 'went', 'have gone'], correctAnswer: 1 },
      { id: 51, text: 'By the time he arrived, the train _______.', options: ['leaves', 'left', 'has left', 'had left'], correctAnswer: 3, explanation: 'Quá khứ hoàn thành (had left) diễn tả hành động xảy ra trước một hành động khác trong quá khứ (arrived).' },
      { id: 52, text: 'I _______ my keys. I can\'t find them anywhere.', options: ['lose', 'lost', 'have lost', 'am losing'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành (have lost) diễn tả hành động vừa xảy ra và để lại kết quả ở hiện tại.' },
      { id: 53, text: 'Water _______ at 100 degrees Celsius.', options: ['boil', 'boils', 'is boiling', 'boiled'], correctAnswer: 1, explanation: 'Hiện tại đơn (boils) diễn tả một sự thật hiển nhiên.' },
      { id: 54, text: 'What _______ you _______ at 8 PM last night?', options: ['did/do', 'were/doing', 'have/done', 'are/doing'], correctAnswer: 1, explanation: 'Quá khứ tiếp diễn (were doing) diễn tả hành động đang xảy ra tại một thời điểm xác định trong quá khứ.' },
      { id: 55, text: 'If it _______ tomorrow, we will cancel the trip.', options: ['rains', 'will rain', 'rained', 'is raining'], correctAnswer: 0, explanation: 'Trong câu điều kiện loại 1, mệnh đề If dùng hiện tại đơn.' },
      { id: 56, text: 'I _______ English since I was ten years old.', options: ['learn', 'learned', 'have learned', 'am learning'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành (have learned) đi với "since" + mốc thời gian trong quá khứ.' },
      { id: 57, text: 'They _______ their house next month.', options: ['paint', 'painted', 'are going to paint', 'have painted'], correctAnswer: 2, explanation: '"Be going to" diễn tả một dự định đã được lên kế hoạch trước.' },
      { id: 58, text: 'When I was a child, I _______ swimming every day.', options: ['go', 'went', 'have gone', 'was going'], correctAnswer: 1, explanation: 'Quá khứ đơn (went) diễn tả một thói quen trong quá khứ.' },
      { id: 59, text: 'Look! The bus _______.', options: ['comes', 'is coming', 'came', 'has come'], correctAnswer: 1, explanation: 'Hiện tại tiếp diễn (is coming) diễn tả hành động đang xảy ra trước mắt (dấu hiệu: Look!).' },
      { id: 60, text: 'He _______ his homework before he watched TV.', options: ['does', 'did', 'has done', 'had done'], correctAnswer: 3, explanation: 'Hành động làm bài tập (had done) xảy ra trước hành động xem TV (watched).' },
      { id: 61, text: 'I _______ you as soon as I get the results.', options: ['call', 'will call', 'called', 'have called'], correctAnswer: 1, explanation: 'Tương lai đơn (will call) dùng trong mệnh đề chính sau liên từ thời gian "as soon as".' },
      { id: 62, text: 'She _______ to the gym three times a week.', options: ['go', 'goes', 'is going', 'went'], correctAnswer: 1, explanation: 'Hiện tại đơn (goes) diễn tả một thói quen lặp lại thường xuyên.' },
      { id: 63, text: 'We _______ to Paris twice so far.', options: ['were', 'went', 'have been', 'had been'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành (have been) đi với "so far" (cho đến nay).' },
      { id: 64, text: 'While they _______ dinner, the power went out.', options: ['have', 'had', 'were having', 'are having'], correctAnswer: 2, explanation: 'Quá khứ tiếp diễn (were having) diễn tả hành động đang kéo dài thì có hành động khác xen vào.' },
      { id: 65, text: 'I _______ my project by the end of this week.', options: ['finish', 'will finish', 'will have finished', 'finished'], correctAnswer: 2, explanation: 'Tương lai hoàn thành (will have finished) diễn tả hành động sẽ hoàn thành trước một thời điểm trong tương lai.' },
      { id: 66, text: 'Listen! Someone _______ the piano.', options: ['plays', 'is playing', 'played', 'has played'], correctAnswer: 1, explanation: 'Hiện tại tiếp diễn (is playing) diễn tả hành động đang xảy ra (dấu hiệu: Listen!).' },
      { id: 67, text: 'He _______ in this company for 20 years before he retired.', options: ['works', 'worked', 'has worked', 'had worked'], correctAnswer: 3, explanation: 'Quá khứ hoàn thành (had worked) diễn tả hành động kéo dài đến một thời điểm trong quá khứ.' },
      { id: 68, text: 'I _______ my homework yet.', options: ['don\'t finish', 'didn\'t finish', 'haven\'t finished', 'won\'t finish'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành (haven\'t finished) thường dùng với "yet" trong câu phủ định.' },
      { id: 69, text: 'The sun _______ in the East.', options: ['rise', 'rises', 'is rising', 'rose'], correctAnswer: 1, explanation: 'Hiện tại đơn (rises) diễn tả một chân lý, sự thật hiển nhiên.' },
      { id: 70, text: 'What _______ you _______ if you won the lottery?', options: ['will/do', 'would/do', 'did/do', 'do/do'], correctAnswer: 1, explanation: 'Câu điều kiện loại 2: If + Past Simple, S + would + V-inf.' },
      { id: 71, text: 'I _______ a shower when the doorbell rang.', options: ['take', 'took', 'was taking', 'am taking'], correctAnswer: 2, explanation: 'Quá khứ tiếp diễn (was taking) diễn tả hành động đang xảy ra thì hành động khác (rang) xen vào.' },
      { id: 72, text: 'They _______ to the cinema tonight. They have already bought the tickets.', options: ['go', 'are going', 'will go', 'went'], correctAnswer: 1, explanation: 'Hiện tại tiếp diễn (are going) diễn tả một kế hoạch chắc chắn trong tương lai.' },
      { id: 73, text: 'She _______ her keys. She can\'t get into the house.', options: ['loses', 'lost', 'has lost', 'is losing'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành (has lost) diễn tả sự việc vừa xảy ra có kết quả ở hiện tại.' },
      { id: 74, text: 'By next year, I _______ from university.', options: ['graduate', 'will graduate', 'will have graduated', 'graduated'], correctAnswer: 2, explanation: 'Tương lai hoàn thành (will have graduated) diễn tả hành động hoàn thành trước một mốc tương lai.' },
      { id: 75, text: 'I _______ to London many times.', options: ['am', 'was', 'have been', 'had been'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành (have been) diễn tả trải nghiệm.' },
      { id: 76, text: 'He _______ his car every weekend.', options: ['wash', 'washes', 'is washing', 'washed'], correctAnswer: 1, explanation: 'Hiện tại đơn (washes) diễn tả thói quen.' },
      { id: 77, text: 'We _______ dinner when you called.', options: ['have', 'had', 'were having', 'are having'], correctAnswer: 2, explanation: 'Quá khứ tiếp diễn (were having) diễn tả hành động đang diễn ra trong quá khứ.' },
      { id: 78, text: 'I _______ you tomorrow morning.', options: ['see', 'will see', 'saw', 'have seen'], correctAnswer: 1, explanation: 'Tương lai đơn (will see) cho một sự việc sẽ xảy ra.' },
      { id: 79, text: 'She _______ her homework at the moment.', options: ['does', 'is doing', 'did', 'has done'], correctAnswer: 1, explanation: 'Hiện tại tiếp diễn (is doing) đi với "at the moment".' },
      { id: 80, text: 'They _______ to the party last night.', options: ['go', 'went', 'have gone', 'were going'], correctAnswer: 1, explanation: 'Quá khứ đơn (went) đi với "last night".' },
      { id: 81, text: 'I _______ this film three times.', options: ['see', 'saw', 'have seen', 'am seeing'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành (have seen) diễn tả số lần thực hiện hành động.' },
      { id: 82, text: 'He _______ for the company since 2015.', options: ['works', 'is working', 'has worked', 'worked'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành (has worked) đi với "since".' },
      { id: 83, text: 'Look! It _______ heavily.', options: ['rains', 'is raining', 'rained', 'has rained'], correctAnswer: 1, explanation: 'Hiện tại tiếp diễn (is raining) diễn tả hành động đang xảy ra.' },
      { id: 84, text: 'By the time we got to the station, the train _______.', options: ['leaves', 'left', 'had left', 'has left'], correctAnswer: 2, explanation: 'Quá khứ hoàn thành (had left) cho hành động xảy ra trước hành động khác trong quá khứ.' },
      { id: 85, text: 'I _______ my homework before I went out.', options: ['do', 'did', 'had done', 'have done'], correctAnswer: 2, explanation: 'Quá khứ hoàn thành (had done) cho hành động xảy ra trước.' },
      { id: 86, text: 'She _______ to the radio every morning.', options: ['listen', 'listens', 'is listening', 'listened'], correctAnswer: 1, explanation: 'Hiện tại đơn (listens) cho thói quen.' },
      { id: 87, text: 'They _______ football at 4 PM yesterday.', options: ['play', 'played', 'were playing', 'have played'], correctAnswer: 2, explanation: 'Quá khứ tiếp diễn (were playing) cho thời điểm xác định trong quá khứ.' },
      { id: 88, text: 'I _______ you as soon as I arrive.', options: ['call', 'will call', 'called', 'have called'], correctAnswer: 1, explanation: 'Tương lai đơn (will call) sau liên từ thời gian.' },
      { id: 89, text: 'He _______ his car last week.', options: ['sells', 'sold', 'has sold', 'is selling'], correctAnswer: 1, explanation: 'Quá khứ đơn (sold) cho thời gian xác định.' },
      { id: 90, text: 'We _______ to the beach next summer.', options: ['go', 'went', 'will go', 'have gone'], correctAnswer: 2, explanation: 'Tương lai đơn (will go) cho kế hoạch tương lai.' },
      { id: 91, text: 'She _______ her lunch already.', options: ['eats', 'ate', 'is eating', 'has eaten'], correctAnswer: 3, explanation: 'Hiện tại hoàn thành (has eaten) đi với "already".' },
      { id: 92, text: 'They _______ in this house since 2010.', options: ['live', 'lived', 'have lived', 'are living'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành (have lived) đi với "since".' },
      { id: 93, text: 'I _______ a book when the phone rang.', options: ['read', 'was reading', 'have read', 'am reading'], correctAnswer: 1, explanation: 'Quá khứ tiếp diễn (was reading) cho hành động đang diễn ra.' },
      { id: 94, text: 'He _______ his homework before he went out.', options: ['does', 'did', 'has done', 'had done'], correctAnswer: 3, explanation: 'Quá khứ hoàn thành (had done) cho hành động xảy ra trước.' },
      { id: 95, text: 'She _______ very well.', options: ['sing', 'sings', 'is singing', 'sang'], correctAnswer: 1, explanation: 'Hiện tại đơn (sings) cho khả năng/sự thật.' },
      { id: 96, text: 'They _______ to school by bus.', options: ['go', 'goes', 'are going', 'went'], correctAnswer: 0, explanation: 'Hiện tại đơn (go) cho thói quen.' },
      { id: 97, text: 'I _______ my dinner now.', options: ['eat', 'am eating', 'ate', 'have eaten'], correctAnswer: 1, explanation: 'Hiện tại tiếp diễn (am eating) đi với "now".' },
      { id: 98, text: 'He _______ to London twice.', options: ['is', 'was', 'has been', 'had been'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành (has been) cho trải nghiệm.' },
      { id: 99, text: 'She _______ a new dress yesterday.', options: ['buys', 'bought', 'has bought', 'is buying'], correctAnswer: 1, explanation: 'Quá khứ đơn (bought) đi với "yesterday".' },
      { id: 100, text: 'We _______ English for three years.', options: ['learn', 'learned', 'have learned', 'are learning'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành (have learned) đi với "for + khoảng thời gian".' },
      { id: 101, text: 'I _______ to the radio when the phone rang.', options: ['listen', 'was listening', 'listened', 'am listening'], correctAnswer: 1, explanation: 'Quá khứ tiếp diễn (was listening) diễn tả hành động đang xảy ra thì hành động khác xen vào.' },
      { id: 102, text: 'They _______ their homework yet.', options: ['don\'t finish', 'didn\'t finish', 'haven\'t finished', 'won\'t finish'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành (haven\'t finished) đi với "yet" trong câu phủ định.' },
      { id: 103, text: 'She _______ to the gym every day.', options: ['go', 'goes', 'is going', 'went'], correctAnswer: 1, explanation: 'Hiện tại đơn (goes) diễn tả thói quen hàng ngày.' },
      { id: 104, text: 'We _______ a movie at 8 PM last night.', options: ['watch', 'watched', 'were watching', 'have watched'], correctAnswer: 2, explanation: 'Quá khứ tiếp diễn (were watching) diễn tả hành động đang xảy ra tại thời điểm xác định trong quá khứ.' },
      { id: 105, text: 'He _______ his car since he bought it.', options: ['doesn\'t wash', 'hasn\'t washed', 'didn\'t wash', 'won\'t wash'], correctAnswer: 1, explanation: 'Hiện tại hoàn thành (hasn\'t washed) đi với "since".' },
      { id: 106, text: 'I _______ you as soon as I get home.', options: ['call', 'will call', 'called', 'am calling'], correctAnswer: 1, explanation: 'Tương lai đơn (will call) diễn tả một quyết định tại thời điểm nói hoặc sau liên từ thời gian.' },
      { id: 107, text: 'They _______ to Paris last summer.', options: ['go', 'went', 'have gone', 'were going'], correctAnswer: 1, explanation: 'Quá khứ đơn (went) đi với "last summer".' },
      { id: 108, text: 'Look! The sun _______ behind the clouds.', options: ['shines', 'is shining', 'shone', 'has shone'], correctAnswer: 1, explanation: 'Hiện tại tiếp diễn (is shining) diễn tả hành động đang xảy ra.' },
      { id: 109, text: 'By the time she arrived, we _______ dinner.', options: ['finish', 'finished', 'had finished', 'have finished'], correctAnswer: 2, explanation: 'Quá khứ hoàn thành (had finished) diễn tả hành động hoàn thành trước một hành động khác trong quá khứ.' },
      { id: 110, text: 'I _______ this book twice already.', options: ['read', 'read (past)', 'have read', 'am reading'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành (have read) đi với "already".' },
      { id: 111, text: 'She _______ her keys yesterday.', options: ['loses', 'lost', 'has lost', 'is losing'], correctAnswer: 1, explanation: 'Quá khứ đơn (lost) đi với "yesterday".' },
      { id: 112, text: 'We _______ for the bus for 20 minutes.', options: ['wait', 'are waiting', 'have been waiting', 'waited'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành tiếp diễn (have been waiting) nhấn mạnh quá trình kéo dài đến hiện tại.' },
      { id: 113, text: 'He _______ his homework before he went to bed.', options: ['does', 'did', 'had done', 'has done'], correctAnswer: 2, explanation: 'Quá khứ hoàn thành (had done) diễn tả hành động xảy ra trước.' },
      { id: 114, text: 'I _______ you tomorrow morning.', options: ['see', 'will see', 'saw', 'have seen'], correctAnswer: 1, explanation: 'Tương lai đơn (will see) cho sự việc sẽ xảy ra.' },
      { id: 115, text: 'They _______ football when it started to rain.', options: ['play', 'were playing', 'played', 'are playing'], correctAnswer: 1, explanation: 'Quá khứ tiếp diễn (were playing) bị xen ngang bởi hành động khác.' },
      { id: 116, text: 'She _______ in this city for ten years.', options: ['lives', 'lived', 'has lived', 'is living'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành (has lived) đi với "for + khoảng thời gian".' },
      { id: 117, text: 'Listen! Someone _______ the piano.', options: ['plays', 'is playing', 'played', 'has played'], correctAnswer: 1, explanation: 'Hiện tại tiếp diễn (is playing) diễn tả hành động đang xảy ra.' },
      { id: 118, text: 'I _______ my dinner before they arrived.', options: ['eat', 'ate', 'had eaten', 'have eaten'], correctAnswer: 2, explanation: 'Quá khứ hoàn thành (had eaten) xảy ra trước một mốc quá khứ.' },
      { id: 119, text: 'He _______ to the cinema once a week.', options: ['go', 'goes', 'is going', 'went'], correctAnswer: 1, explanation: 'Hiện tại đơn (goes) cho thói quen.' },
      { id: 120, text: 'We _______ a party next Saturday.', options: ['have', 'are having', 'had', 'have had'], correctAnswer: 1, explanation: 'Hiện tại tiếp diễn (are having) diễn tả kế hoạch chắc chắn.' },
      { id: 121, text: 'I _______ my car last week.', options: ['wash', 'washed', 'have washed', 'am washing'], correctAnswer: 1, explanation: 'Quá khứ đơn (washed) đi với "last week".' },
      { id: 122, text: 'She _______ her homework at the moment.', options: ['does', 'is doing', 'did', 'has done'], correctAnswer: 1, explanation: 'Hiện tại tiếp diễn (is doing) đi với "at the moment".' },
      { id: 123, text: 'They _______ to London many times.', options: ['are', 'were', 'have been', 'had been'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành (have been) cho trải nghiệm.' },
      { id: 124, text: 'By next month, I _______ here for a year.', options: ['will be', 'will have been', 'am', 'was'], correctAnswer: 1, explanation: 'Tương lai hoàn thành (will have been) diễn tả hành động hoàn thành trước mốc tương lai.' },
      { id: 125, text: 'I _______ a letter when she walked in.', options: ['write', 'was writing', 'wrote', 'am writing'], correctAnswer: 1, explanation: 'Quá khứ tiếp diễn (was writing) bị xen ngang.' },
      { id: 126, text: 'He _______ his keys. He can\'t find them.', options: ['loses', 'lost', 'has lost', 'is losing'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành (has lost) có kết quả ở hiện tại.' },
      { id: 127, text: 'We _______ dinner when the lights went out.', options: ['have', 'were having', 'had', 'are having'], correctAnswer: 1, explanation: 'Quá khứ tiếp diễn (were having) bị xen ngang.' },
      { id: 128, text: 'I _______ you as soon as I arrive.', options: ['call', 'will call', 'called', 'have called'], correctAnswer: 1, explanation: 'Tương lai đơn (will call) sau liên từ thời gian.' },
      { id: 129, text: 'She _______ to the radio every morning.', options: ['listen', 'listens', 'is listening', 'listened'], correctAnswer: 1, explanation: 'Hiện tại đơn (listens) cho thói quen.' },
      { id: 130, text: 'They _______ football at 4 PM yesterday.', options: ['play', 'played', 'were playing', 'have played'], correctAnswer: 2, explanation: 'Quá khứ tiếp diễn (were playing) cho thời điểm xác định.' },
      { id: 131, text: 'I _______ this film three times.', options: ['see', 'saw', 'have seen', 'am seeing'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành (have seen) cho số lần.' },
      { id: 132, text: 'He _______ for the company since 2015.', options: ['works', 'is working', 'has worked', 'worked'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành (has worked) đi với "since".' },
      { id: 133, text: 'Look! It _______ heavily.', options: ['rains', 'is raining', 'rained', 'has rained'], correctAnswer: 1, explanation: 'Hiện tại tiếp diễn (is raining) đang xảy ra.' },
      { id: 134, text: 'By the time we got to the station, the train _______.', options: ['leaves', 'left', 'had left', 'has left'], correctAnswer: 2, explanation: 'Quá khứ hoàn thành (had left) xảy ra trước.' },
      { id: 135, text: 'I _______ my homework before I went out.', options: ['do', 'did', 'had done', 'have done'], correctAnswer: 2, explanation: 'Quá khứ hoàn thành (had done) xảy ra trước.' },
      { id: 136, text: 'She _______ her lunch already.', options: ['eats', 'ate', 'is eating', 'has eaten'], correctAnswer: 3, explanation: 'Hiện tại hoàn thành (has eaten) đi với "already".' },
      { id: 137, text: 'They _______ in this house since 2010.', options: ['live', 'lived', 'have lived', 'are living'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành (have lived) đi với "since".' },
      { id: 138, text: 'I _______ a book when the phone rang.', options: ['read', 'was reading', 'have read', 'am reading'], correctAnswer: 1, explanation: 'Quá khứ tiếp diễn (was reading) bị xen ngang.' },
      { id: 139, text: 'He _______ his homework before he went out.', options: ['does', 'did', 'has done', 'had done'], correctAnswer: 3, explanation: 'Quá khứ hoàn thành (had done) xảy ra trước.' },
      { id: 140, text: 'She _______ very well.', options: ['sing', 'sings', 'is singing', 'sang'], correctAnswer: 1, explanation: 'Hiện tại đơn (sings) cho sự thật.' },
      { id: 141, text: 'They _______ to school by bus.', options: ['go', 'goes', 'are going', 'went'], correctAnswer: 0, explanation: 'Hiện tại đơn (go) cho thói quen.' },
      { id: 142, text: 'I _______ my dinner now.', options: ['eat', 'am eating', 'ate', 'have eaten'], correctAnswer: 1, explanation: 'Hiện tại tiếp diễn (am eating) đi với "now".' },
      { id: 143, text: 'He _______ to London twice.', options: ['is', 'was', 'has been', 'had been'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành (has been) cho trải nghiệm.' },
      { id: 144, text: 'She _______ a new dress yesterday.', options: ['buys', 'bought', 'has bought', 'is buying'], correctAnswer: 1, explanation: 'Quá khứ đơn (bought) đi với "yesterday".' },
      { id: 145, text: 'We _______ English for three years.', options: ['learn', 'learned', 'have learned', 'are learning'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành (have learned) đi với "for".' },
      { id: 146, text: 'I _______ to the radio when the phone rang.', options: ['listen', 'was listening', 'listened', 'am listening'], correctAnswer: 1, explanation: 'Quá khứ tiếp diễn (was listening) bị xen ngang.' },
      { id: 147, text: 'They _______ their homework yet.', options: ['don\'t finish', 'didn\'t finish', 'haven\'t finished', 'won\'t finish'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành (haven\'t finished) đi với "yet".' },
      { id: 148, text: 'She _______ to the gym every day.', options: ['go', 'goes', 'is going', 'went'], correctAnswer: 1, explanation: 'Hiện tại đơn (goes) cho thói quen.' },
      { id: 149, text: 'We _______ a movie at 8 PM last night.', options: ['watch', 'watched', 'were watching', 'have watched'], correctAnswer: 2, explanation: 'Quá khứ tiếp diễn (were watching) cho thời điểm xác định.' },
      { id: 150, text: 'He _______ his car since he bought it.', options: ['doesn\'t wash', 'hasn\'t washed', 'didn\'t wash', 'won\'t wash'], correctAnswer: 1, explanation: 'Hiện tại hoàn thành (hasn\'t washed) đi với "since".' },
      { id: 151, text: 'By the time he arrives, we _______ dinner.', options: ['finish', 'will finish', 'will have finished', 'have finished'], correctAnswer: 2, explanation: 'Tương lai hoàn thành (will have finished) diễn tả hành động hoàn thành trước một thời điểm/hành động khác trong tương lai.' },
      { id: 152, text: 'I _______ my keys. Have you seen them?', options: ['lose', 'lost', 'have lost', 'am losing'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành (have lost) diễn tả hành động vừa mới xảy ra hoặc có kết quả ở hiện tại.' },
      { id: 153, text: 'She _______ her room when I came.', options: ['cleans', 'is cleaning', 'was cleaning', 'has cleaned'], correctAnswer: 2, explanation: 'Quá khứ tiếp diễn (was cleaning) diễn tả hành động đang xảy ra thì hành động khác xen vào.' },
      { id: 154, text: 'They _______ to the beach every summer.', options: ['go', 'goes', 'are going', 'went'], correctAnswer: 0, explanation: 'Hiện tại đơn (go) diễn tả thói quen lặp đi lặp lại.' },
      { id: 155, text: 'Look! The sun _______ over the horizon.', options: ['rise', 'rises', 'is rising', 'rose'], correctAnswer: 2, explanation: 'Hiện tại tiếp diễn (is rising) diễn tả hành động đang xảy ra tại thời điểm nói.' },
      { id: 156, text: 'I _______ English since I was ten.', options: ['learn', 'learned', 'have learned', 'am learning'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành (have learned) diễn tả hành động bắt đầu trong quá khứ và kéo dài đến hiện tại.' },
      { id: 157, text: 'He _______ his homework before he went out.', options: ['finishes', 'finished', 'had finished', 'has finished'], correctAnswer: 2, explanation: 'Quá khứ hoàn thành (had finished) diễn tả hành động xảy ra trước một hành động khác trong quá khứ.' },
      { id: 158, text: 'We _______ a movie at this time tomorrow.', options: ['watch', 'will watch', 'will be watching', 'have watched'], correctAnswer: 2, explanation: 'Tương lai tiếp diễn (will be watching) diễn tả hành động đang xảy ra tại một thời điểm xác định trong tương lai.' },
      { id: 159, text: 'She _______ usually _______ breakfast at 7 AM.', options: ['doesn\'t / eat', 'don\'t / eat', 'isn\'t / eating', 'wasn\'t / eating'], correctAnswer: 0, explanation: 'Hiện tại đơn (doesn\'t eat) diễn tả thói quen.' },
      { id: 160, text: 'They _______ for two hours when it started to rain.', options: ['walk', 'walked', 'had been walking', 'are walking'], correctAnswer: 2, explanation: 'Quá khứ hoàn thành tiếp diễn (had been walking) nhấn mạnh quá trình của hành động trước một thời điểm quá khứ.' },
      { id: 161, text: 'I _______ you as soon as I arrive.', options: ['call', 'called', 'will call', 'have called'], correctAnswer: 2, explanation: 'Tương lai đơn (will call) diễn tả lời hứa hoặc quyết định tại thời điểm nói.' },
      { id: 162, text: 'Water _______ at 100 degrees Celsius.', options: ['boil', 'boils', 'is boiling', 'boiled'], correctAnswer: 1, explanation: 'Hiện tại đơn (boils) diễn tả một sự thật hiển nhiên.' },
      { id: 163, text: 'She _______ her lunch right now.', options: ['eats', 'is eating', 'ate', 'has eaten'], correctAnswer: 1, explanation: 'Hiện tại tiếp diễn (is eating) đi với "right now".' },
      { id: 164, text: 'He _______ to Paris three times so far.', options: ['goes', 'went', 'has been', 'is going'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành (has been) đi với "so far".' },
      { id: 165, text: 'We _______ when the lights went out.', options: ['study', 'are studying', 'were studying', 'have studied'], correctAnswer: 2, explanation: 'Quá khứ tiếp diễn (were studying) diễn tả hành động đang xảy ra thì bị xen ngang.' },
      { id: 166, text: 'I _______ my homework by 9 PM yesterday.', options: ['finish', 'finished', 'had finished', 'have finished'], correctAnswer: 2, explanation: 'Quá khứ hoàn thành (had finished) diễn tả hành động hoàn thành trước một mốc thời gian trong quá khứ.' },
      { id: 167, text: 'They _______ for the bus for 20 minutes now.', options: ['wait', 'are waiting', 'have been waiting', 'waited'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành tiếp diễn (have been waiting) nhấn mạnh quá trình kéo dài đến hiện tại.' },
      { id: 168, text: 'She _______ to the radio while she was cooking.', options: ['listens', 'is listening', 'was listening', 'listened'], correctAnswer: 2, explanation: 'Quá khứ tiếp diễn (was listening) diễn tả hành động đang xảy ra song song với hành động khác.' },
      { id: 169, text: 'I _______ my grandparents next weekend.', options: ['visit', 'visited', 'am going to visit', 'have visited'], correctAnswer: 2, explanation: 'Tương lai gần (am going to visit) diễn tả kế hoạch đã định trước.' },
      { id: 170, text: 'He _______ never _______ to Japan before.', options: ['is / going', 'was / going', 'has / been', 'had / been'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành (has been) diễn tả trải nghiệm chưa từng có.' },
      { id: 171, text: 'The train _______ at 8 AM every morning.', options: ['leave', 'leaves', 'is leaving', 'left'], correctAnswer: 1, explanation: 'Hiện tại đơn (leaves) diễn tả lịch trình tàu xe.' },
      { id: 172, text: 'I _______ my dinner when you called.', options: ['eat', 'am eating', 'was eating', 'ate'], correctAnswer: 2, explanation: 'Quá khứ tiếp diễn (was eating) diễn tả hành động đang xảy ra thì bị xen ngang.' },
      { id: 173, text: 'She _______ her work yet.', options: ['doesn\'t finish', 'didn\'t finish', 'hasn\'t finished', 'won\'t finish'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành (hasn\'t finished) đi với "yet".' },
      { id: 174, text: 'They _______ a new house last year.', options: ['buy', 'bought', 'have bought', 'were buying'], correctAnswer: 1, explanation: 'Quá khứ đơn (bought) đi với "last year".' },
      { id: 175, text: 'We _______ for the exam all day tomorrow.', options: ['study', 'will study', 'will be studying', 'have studied'], correctAnswer: 2, explanation: 'Tương lai tiếp diễn (will be studying) diễn tả hành động kéo dài tại một thời điểm tương lai.' },
      { id: 176, text: 'He _______ usually _______ coffee in the morning.', options: ['doesn\'t / drink', 'don\'t / drink', 'isn\'t / drinking', 'wasn\'t / drinking'], correctAnswer: 0, explanation: 'Hiện tại đơn (doesn\'t drink) diễn tả thói quen.' },
      { id: 177, text: 'I _______ my keys. I can\'t find them anywhere.', options: ['lose', 'lost', 'have lost', 'am losing'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành (have lost) diễn tả kết quả ở hiện tại.' },
      { id: 178, text: 'She _______ when the phone rang.', options: ['sleeps', 'is sleeping', 'was sleeping', 'slept'], correctAnswer: 2, explanation: 'Quá khứ tiếp diễn (was sleeping) diễn tả hành động đang xảy ra thì bị xen ngang.' },
      { id: 179, text: 'They _______ to the cinema twice a month.', options: ['go', 'goes', 'are going', 'went'], correctAnswer: 0, explanation: 'Hiện tại đơn (go) diễn tả tần suất.' },
      { id: 180, text: 'Look! It _______ again.', options: ['snow', 'snows', 'is snowing', 'snowed'], correctAnswer: 2, explanation: 'Hiện tại tiếp diễn (is snowing) diễn tả hành động đang xảy ra.' },
      { id: 181, text: 'I _______ English for five years now.', options: ['learn', 'learned', 'have been learning', 'am learning'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành tiếp diễn (have been learning) nhấn mạnh quá trình.' },
      { id: 182, text: 'He _______ his dinner before he went to bed.', options: ['eats', 'ate', 'had eaten', 'has eaten'], correctAnswer: 2, explanation: 'Quá khứ hoàn thành (had eaten) diễn tả hành động trước hành động khác.' },
      { id: 183, text: 'We _______ a party next Saturday.', options: ['have', 'had', 'are having', 'have had'], correctAnswer: 2, explanation: 'Hiện tại tiếp diễn (are having) diễn tả kế hoạch chắc chắn.' },
      { id: 184, text: 'She _______ usually _______ her homework after school.', options: ['does', 'do', 'is doing', 'did'], correctAnswer: 0, explanation: 'Hiện tại đơn (does) diễn tả thói quen.' },
      { id: 185, text: 'I _______ my homework yet.', options: ['don\'t do', 'didn\'t do', 'haven\'t done', 'won\'t do'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành (haven\'t done) đi với "yet".' },
      { id: 186, text: 'They _______ a movie when I arrived.', options: ['watch', 'are watching', 'were watching', 'watched'], correctAnswer: 2, explanation: 'Quá khứ tiếp diễn (were watching) diễn tả hành động đang xảy ra.' },
      { id: 187, text: 'He _______ to the gym every day.', options: ['go', 'goes', 'is going', 'went'], correctAnswer: 1, explanation: 'Hiện tại đơn (goes) diễn tả thói quen.' },
      { id: 188, text: 'We _______ a new car next month.', options: ['buy', 'bought', 'are going to buy', 'have bought'], correctAnswer: 2, explanation: 'Tương lai gần (are going to buy) diễn tả dự định.' },
      { id: 189, text: 'I _______ my dinner at 7 PM yesterday.', options: ['eat', 'ate', 'was eating', 'have eaten'], correctAnswer: 2, explanation: 'Quá khứ tiếp diễn (was eating) cho thời điểm xác định.' },
      { id: 190, text: 'She _______ her work by the time we arrived.', options: ['finish', 'finished', 'had finished', 'has finished'], correctAnswer: 2, explanation: 'Quá khứ hoàn thành (had finished) diễn tả hành động trước hành động khác.' },
      { id: 191, text: 'They _______ for the bus for 10 minutes when it arrived.', options: ['wait', 'waited', 'had been waiting', 'are waiting'], correctAnswer: 2, explanation: 'Quá khứ hoàn thành tiếp diễn (had been waiting) nhấn mạnh quá trình.' },
      { id: 192, text: 'I _______ you tomorrow morning.', options: ['call', 'called', 'will call', 'have called'], correctAnswer: 2, explanation: 'Tương lai đơn (will call) diễn tả lời hứa.' },
      { id: 193, text: 'Water _______ into ice at 0 degrees Celsius.', options: ['freeze', 'freezes', 'is freezing', 'froze'], correctAnswer: 1, explanation: 'Hiện tại đơn (freezes) diễn tả sự thật hiển nhiên.' },
      { id: 194, text: 'She _______ her lunch at the moment.', options: ['eats', 'is eating', 'ate', 'has eaten'], correctAnswer: 1, explanation: 'Hiện tại tiếp diễn (is eating) đi với "at the moment".' },
      { id: 195, text: 'He _______ to London many times.', options: ['goes', 'went', 'has been', 'is going'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành (has been) diễn tả trải nghiệm.' },
      { id: 196, text: 'We _______ when the phone rang.', options: ['sleep', 'are sleeping', 'were sleeping', 'slept'], correctAnswer: 2, explanation: 'Quá khứ tiếp diễn (were sleeping) diễn tả hành động đang xảy ra.' },
      { id: 197, text: 'I _______ my homework by 8 PM yesterday.', options: ['finish', 'finished', 'had finished', 'have finished'], correctAnswer: 2, explanation: 'Quá khứ hoàn thành (had finished) diễn tả hành động trước mốc thời gian.' },
      { id: 198, text: 'They _______ for the bus for 15 minutes now.', options: ['wait', 'are waiting', 'have been waiting', 'waited'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành tiếp diễn (have been waiting) nhấn mạnh quá trình.' },
      { id: 199, text: 'She _______ to the radio while she was cleaning.', options: ['listens', 'is listening', 'was listening', 'listened'], correctAnswer: 2, explanation: 'Quá khứ tiếp diễn (was listening) diễn tả hành động song song.' },
      { id: 200, text: 'I _______ my grandparents next month.', options: ['visit', 'visited', 'am going to visit', 'have visited'], correctAnswer: 2, explanation: 'Tương lai gần (am going to visit) diễn tả kế hoạch.' }
    ]
  },
  {
    id: 'conditionals',
    title: 'Conditional sentences',
    theory: {
      title: 'Conditionals & Wish (Câu điều kiện và Câu ước)',
      rules: [
        '1. Type 0 (Sự thật hiển nhiên): If + S + V(s/es), S + V(s/es).',
        '2. Type 1 (Có thể xảy ra): If + S + V(s/es), S + will/can/may + V-inf.',
        '3. Type 2 (Không có thật ở hiện tại): If + S + V2/ed (were), S + would/could + V-inf. Dùng "were" cho tất cả các ngôi.',
        '4. Type 3 (Không có thật trong quá khứ): If + S + had + V3/ed, S + would/could + have + V3/ed.',
        '5. Unless = If ... not (Trừ khi): Unless + khẳng định = If + phủ định. (Ví dụ: Unless you study = If you don\'t study).',
        '6. Wish / If only (Câu ước): Hiện tại dùng V2/ed (were); Quá khứ dùng had + V3/ed; Tương lai dùng would + V-inf.'
      ],
      examples: [
        'If you heat ice, it melts. (Type 0)',
        'If I have time, I will help you. (Type 1)',
        'If I were you, I would buy that car. (Type 2 - lời khuyên)',
        'If they had studied harder, they would have passed. (Type 3)',
        'I wish I were taller now. (Ước hiện tại)',
        'I wish I had gone to the party last night. (Ước quá khứ)'
      ],
      tip: 'Cạm bẫy: Đừng dùng "will" hoặc "would" ngay sau "If". Và nhớ: Unless đã mang nghĩa phủ định nên vế sau "Unless" phải ở dạng KHẲNG ĐỊNH.'
    },
    questions: [
      {
        id: 1,
        text: 'If I ______ a bird, I would fly everywhere.',
        options: ['am', 'was', 'were', 'be'],
        correctAnswer: 2,
        explanation: 'Câu điều kiện loại 2 (diễn tả điều không có thật ở hiện tại). Với động từ "to be", ta dùng "were" cho tất cả các ngôi.'
      },
      {
        id: 2,
        text: 'If she ______ hard, she will pass the exam.',
        options: ['studies', 'studied', 'will study', 'is studying'],
        correctAnswer: 0,
        explanation: 'Câu điều kiện loại 1 (diễn tả điều có thể xảy ra ở hiện tại hoặc tương lai). Cấu trúc: If + S + V(s/es), S + will + V-inf.'
      },
      {
        id: 3,
        text: 'If it ______ tomorrow, we will cancel the trip.',
        options: ['rains', 'rained', 'will rain', 'is raining'],
        correctAnswer: 0,
        explanation: 'Câu điều kiện loại 1. Vế "If" chia ở thì Hiện tại đơn.'
      },
      {
        id: 4,
        text: 'If I ______ enough money, I would buy that car.',
        options: ['have', 'had', 'will have', 'am having'],
        correctAnswer: 1,
        explanation: 'Câu điều kiện loại 2. Vế "If" chia ở thì Quá khứ đơn (V2/ed).'
      },
      {
        id: 5,
        text: 'What ______ you do if you won the lottery?',
        options: ['will', 'shall', 'would', 'do'],
        correctAnswer: 2,
        explanation: 'Câu điều kiện loại 2. Vế chính dùng "would + V-inf".'
      },
      {
        id: 6,
        text: 'If they ______ me, I will help them.',
        options: ['ask', 'asked', 'will ask', 'are asking'],
        correctAnswer: 0,
        explanation: 'Câu điều kiện loại 1. Vế "If" chia ở thì Hiện tại đơn.'
      },
      {
        id: 7,
        text: 'She ______ stay at home if she feels sick.',
        options: ['will', 'would', 'did', 'has'],
        correctAnswer: 0,
        explanation: 'Câu điều kiện loại 1. Vế chính dùng "will + V-inf".'
      },
      {
        id: 8,
        text: 'If I ______ his address, I would send him a letter.',
        options: ['know', 'knew', 'will know', 'have known'],
        correctAnswer: 1,
        explanation: 'Câu điều kiện loại 2. Vế "If" chia ở thì Quá khứ đơn.'
      },
      {
        id: 9,
        text: 'If you ______ ice, it melts.',
        options: ['heat', 'heated', 'will heat', 'are heating'],
        correctAnswer: 0,
        explanation: 'Câu điều kiện loại 0 (diễn tả sự thật hiển nhiên). Cấu trúc: If + S + V(s/es), S + V(s/es).'
      },
      {
        id: 10,
        text: 'I ______ very happy if you came to my party.',
        options: ['will be', 'would be', 'am', 'was'],
        correctAnswer: 1,
        explanation: 'Câu điều kiện loại 2. Vế chính dùng "would + V-inf".'
      },
      {
        id: 11,
        text: 'If it _______, we will go for a walk.',
        options: ['doesn\'t rain', 'won\'t rain', 'didn\'t rain', 'hadn\'t rained'],
        correctAnswer: 0
      },
      {
        id: 12,
        text: 'If I had enough money, I _______ a new laptop.',
        options: ['buy', 'will buy', 'would buy', 'bought'],
        correctAnswer: 2
      },
      {
        id: 13,
        text: 'If she _______ harder, she would have passed the exam.',
        options: ['studied', 'studies', 'had studied', 'would study'],
        correctAnswer: 2
      },
      {
        id: 14,
        text: 'Unless you _______, you will fail.',
        options: ['study', 'don\'t study', 'studied', 'didn\'t study'],
        correctAnswer: 0
      },
      {
        id: 15,
        text: 'I would help you if I _______ how.',
        options: ['know', 'knew', 'will know', 'had known'],
        correctAnswer: 1
      },
      {
        id: 16,
        text: 'If they _______ earlier, they wouldn\'t have missed the bus.',
        options: ['leave', 'left', 'had left', 'would leave'],
        correctAnswer: 2
      },
      {
        id: 17,
        text: 'What _______ you do if you won the lottery?',
        options: ['will', 'would', 'do', 'did'],
        correctAnswer: 1
      },
      {
        id: 18,
        text: 'If he _______ time, he will come to see us.',
        options: ['has', 'have', 'had', 'will have'],
        correctAnswer: 0
      },
      {
        id: 19,
        text: 'I _______ call you if I were in your position.',
        options: ['will', 'would', 'shall', 'should'],
        correctAnswer: 1
      },
      {
        id: 20,
        text: 'If we _______ a map, we wouldn\'t have got lost.',
        options: ['have', 'had', 'had had', 'would have'],
        correctAnswer: 2
      },
      {
        id: 21,
        text: 'If you _______ ice, it melts.',
        options: ['heat', 'heated', 'will heat', 'would heat'],
        correctAnswer: 0
      },
      {
        id: 22,
        text: 'If I _______ a bird, I would fly everywhere.',
        options: ['am', 'was', 'were', 'had been'],
        correctAnswer: 2
      },
      {
        id: 23,
        text: 'If she _______ the answer, she would tell us.',
        options: ['knows', 'knew', 'had known', 'will know'],
        correctAnswer: 1
      },
      {
        id: 24,
        text: 'If you _______ me, I would have helped you.',
        options: ['ask', 'asked', 'had asked', 'would ask'],
        correctAnswer: 2
      },
      {
        id: 25,
        text: 'If I _______ you, I wouldn\'t do that.',
        options: ['am', 'was', 'were', 'had been'],
        correctAnswer: 2
      },
      { id: 26, text: 'If it _______ tomorrow, we will stay at home.', options: ['rains', 'rained', 'will rain', 'is raining'], correctAnswer: 0 },
      { id: 27, text: 'If I _______ a lot of money, I would buy a car.', options: ['have', 'had', 'will have', 'am having'], correctAnswer: 1 },
      { id: 28, text: 'If she _______ hard, she will pass the exam.', options: ['studies', 'studied', 'will study', 'is studying'], correctAnswer: 0 },
      { id: 29, text: 'If I _______ you, I wouldn\'t do that.', options: ['am', 'was', 'were', 'be'], correctAnswer: 2 },
      { id: 30, text: 'If they _______ early, they will catch the bus.', options: ['arrive', 'arrived', 'will arrive', 'are arriving'], correctAnswer: 0 },
      { id: 31, text: 'If I _______ his address, I would write to him.', options: ['know', 'knew', 'will know', 'am knowing'], correctAnswer: 1 },
      { id: 32, text: 'If you _______ more, you will feel better.', options: ['exercise', 'exercised', 'will exercise', 'are exercising'], correctAnswer: 0 },
      { id: 33, text: 'If she _______ time, she would help us.', options: ['has', 'had', 'will have', 'is having'], correctAnswer: 1 },
      { id: 34, text: 'If it _______ hot, we will go swimming.', options: ['is', 'was', 'were', 'will be'], correctAnswer: 0 },
      { id: 35, text: 'If I _______ a bird, I would fly.', options: ['am', 'was', 'were', 'be'], correctAnswer: 2 },
      { id: 36, text: 'If they _______ hard, they will succeed.', options: ['work', 'worked', 'will work', 'are working'], correctAnswer: 0 },
      { id: 37, text: 'If I _______ you, I would go to the doctor.', options: ['am', 'was', 'were', 'be'], correctAnswer: 2 },
      { id: 38, text: 'If she _______ me, I will come.', options: ['invites', 'invited', 'will invite', 'is inviting'], correctAnswer: 0 },
      { id: 39, text: 'If I _______ enough money, I would travel around the world.', options: ['have', 'had', 'will have', 'am having'], correctAnswer: 1 },
      { id: 40, text: 'If it _______ cold, I will wear a coat.', options: ['is', 'was', 'were', 'will be'], correctAnswer: 0 },
      { id: 41, text: 'If I _______ you, I would buy that house.', options: ['am', 'was', 'were', 'be'], correctAnswer: 2 },
      { id: 42, text: 'If they _______ us, we will help them.', options: ['ask', 'asked', 'will ask', 'are asking'], correctAnswer: 0 },
      { id: 43, text: 'If I _______ a million dollars, I would give it to charity.', options: ['have', 'had', 'will have', 'am having'], correctAnswer: 1 },
      { id: 44, text: 'If she _______ now, she will be late.', options: ['doesn\'t leave', 'didn\'t leave', 'won\'t leave', 'isn\'t leaving'], correctAnswer: 0 },
      { id: 45, text: 'If I _______ you, I would study harder.', options: ['am', 'was', 'were', 'be'], correctAnswer: 2 },
      { id: 46, text: 'If it _______ tomorrow, we won\'t go out.', options: ['rains', 'rained', 'will rain', 'is raining'], correctAnswer: 0 },
      { id: 47, text: 'If I _______ a car, I would drive to work.', options: ['have', 'had', 'will have', 'am having'], correctAnswer: 1 },
      { id: 48, text: 'If she _______ me, I will tell her.', options: ['asks', 'asked', 'will ask', 'is asking'], correctAnswer: 0 },
      { id: 49, text: 'If I _______ you, I would accept the job.', options: ['am', 'was', 'were', 'be'], correctAnswer: 2 },
      { id: 50, text: 'If they _______ now, they will arrive on time.', options: ['leave', 'left', 'will leave', 'are leaving'], correctAnswer: 0 },
      { id: 51, text: 'If I _______ you, I would tell the truth.', options: ['am', 'was', 'were', 'be'], correctAnswer: 2, explanation: 'Câu điều kiện loại 2 (lời khuyên). Dùng "were" cho tất cả các ngôi.' },
      { id: 52, text: 'If it _______, we will go to the park.', options: ['doesn\'t rain', 'didn\'t rain', 'won\'t rain', 'hadn\'t rained'], correctAnswer: 0, explanation: 'Câu điều kiện loại 1. Vế "If" chia ở Hiện tại đơn.' },
      { id: 53, text: 'I wish I _______ more time to study last night.', options: ['have', 'had', 'had had', 'would have'], correctAnswer: 2, explanation: 'Câu ước cho quá khứ (Wish + had + V3/ed).' },
      { id: 54, text: 'If she _______ the bus, she would have been on time.', options: ['didn\'t miss', 'hadn\'t missed', 'doesn\'t miss', 'won\'t miss'], correctAnswer: 1, explanation: 'Câu điều kiện loại 3 (điều không có thật trong quá khứ).' },
      { id: 55, text: 'Unless you _______ hard, you won\'t pass.', options: ['study', 'don\'t study', 'studied', 'didn\'t study'], correctAnswer: 0, explanation: 'Unless = If not. Sau Unless dùng câu khẳng định.' },
      { id: 56, text: 'If I _______ enough money, I would buy that house.', options: ['have', 'had', 'had had', 'will have'], correctAnswer: 1, explanation: 'Câu điều kiện loại 2 (không có thật ở hiện tại).' },
      { id: 57, text: 'If they _______ earlier, they would have seen the show.', options: ['arrive', 'arrived', 'had arrived', 'would arrive'], correctAnswer: 2, explanation: 'Câu điều kiện loại 3.' },
      { id: 58, text: 'I wish it _______ raining now.', options: ['stops', 'stopped', 'would stop', 'had stopped'], correctAnswer: 1, explanation: 'Câu ước cho hiện tại (Wish + V2/ed).' },
      { id: 59, text: 'If you _______ water to 100 degrees, it boils.', options: ['heat', 'heated', 'will heat', 'are heating'], correctAnswer: 0, explanation: 'Câu điều kiện loại 0 (sự thật hiển nhiên).' },
      { id: 60, text: 'If she _______ me, I would have gone to the party.', options: ['invites', 'invited', 'had invited', 'would invite'], correctAnswer: 2, explanation: 'Câu điều kiện loại 3.' },
      { id: 61, text: 'If I _______ you, I wouldn\'t buy that expensive phone.', options: ['am', 'was', 'were', 'be'], correctAnswer: 2, explanation: 'Câu điều kiện loại 2 (lời khuyên).' },
      { id: 62, text: 'If it _______ tomorrow, we will stay at home.', options: ['rains', 'rained', 'will rain', 'is raining'], correctAnswer: 0, explanation: 'Câu điều kiện loại 1.' },
      { id: 63, text: 'I wish I _______ speak many languages.', options: ['can', 'could', 'will', 'shall'], correctAnswer: 1, explanation: 'Câu ước cho hiện tại (khả năng).' },
      { id: 64, text: 'If they _______ harder, they would have passed the exam.', options: ['study', 'studied', 'had studied', 'would study'], correctAnswer: 2, explanation: 'Câu điều kiện loại 3.' },
      { id: 65, text: 'Unless he _______ now, he will be late.', options: ['leaves', 'doesn\'t leave', 'left', 'didn\'t leave'], correctAnswer: 0, explanation: 'Unless + khẳng định.' },
      { id: 66, text: 'If I _______ a million dollars, I would travel the world.', options: ['have', 'had', 'had had', 'will have'], correctAnswer: 1, explanation: 'Câu điều kiện loại 2.' },
      { id: 67, text: 'If she _______ the answer, she would tell us.', options: ['knows', 'knew', 'had known', 'will know'], correctAnswer: 1, explanation: 'Câu điều kiện loại 2.' },
      { id: 68, text: 'I wish I _______ to the concert last week.', options: ['go', 'went', 'had gone', 'would go'], correctAnswer: 2, explanation: 'Câu ước cho quá khứ.' },
      { id: 69, text: 'If you _______ ice in the sun, it melts.', options: ['put', 'put', 'will put', 'are putting'], correctAnswer: 0, explanation: 'Câu điều kiện loại 0.' },
      { id: 70, text: 'If he _______ more careful, he wouldn\'t have had an accident.', options: ['is', 'was', 'had been', 'would be'], correctAnswer: 2, explanation: 'Câu điều kiện loại 3.' },
      { id: 71, text: 'If I _______ you, I would take that opportunity.', options: ['am', 'was', 'were', 'be'], correctAnswer: 2, explanation: 'Câu điều kiện loại 2.' },
      { id: 72, text: 'If it _______ sunny, we will go to the beach.', options: ['is', 'was', 'will be', 'has been'], correctAnswer: 0, explanation: 'Câu điều kiện loại 1.' },
      { id: 73, text: 'I wish I _______ a better job in the future.', options: ['have', 'had', 'would have', 'had had'], correctAnswer: 2, explanation: 'Câu ước cho tương lai (Wish + would + V-inf).' },
      { id: 74, text: 'If they _______ the truth, they wouldn\'t have been punished.', options: ['tell', 'told', 'had told', 'would tell'], correctAnswer: 2, explanation: 'Câu điều kiện loại 3.' },
      { id: 75, text: 'Unless you _______ a ticket, you can\'t get in.', options: ['have', 'don\'t have', 'had', 'didn\'t have'], correctAnswer: 0, explanation: 'Unless + khẳng định.' },
      { id: 76, text: 'If I _______ his phone number, I would call him.', options: ['know', 'knew', 'had known', 'will know'], correctAnswer: 1, explanation: 'Câu điều kiện loại 2.' },
      { id: 77, text: 'If she _______ earlier, she wouldn\'t have missed the train.', options: ['leaves', 'left', 'had left', 'would leave'], correctAnswer: 2, explanation: 'Câu điều kiện loại 3.' },
      { id: 78, text: 'I wish I _______ taller.', options: ['am', 'was', 'were', 'be'], correctAnswer: 2, explanation: 'Câu ước cho hiện tại.' },
      { id: 79, text: 'If you _______ plants, they die.', options: ['don\'t water', 'didn\'t water', 'won\'t water', 'haven\'t watered'], correctAnswer: 0, explanation: 'Câu điều kiện loại 0.' },
      { id: 80, text: 'If we _______ a map, we wouldn\'t have gotten lost.', options: ['have', 'had', 'had had', 'would have'], correctAnswer: 2, explanation: 'Câu điều kiện loại 3.' },
      { id: 81, text: 'If I _______ a bird, I would fly to you.', options: ['am', 'was', 'were', 'be'], correctAnswer: 2, explanation: 'Câu điều kiện loại 2.' },
      { id: 82, text: 'If it _______ cold, I will wear a sweater.', options: ['is', 'was', 'will be', 'has been'], correctAnswer: 0, explanation: 'Câu điều kiện loại 1.' },
      { id: 83, text: 'I wish I _______ that movie yesterday.', options: ['see', 'saw', 'had seen', 'would see'], correctAnswer: 2, explanation: 'Câu ước cho quá khứ.' },
      { id: 84, text: 'If they _______ the rules, they wouldn\'t have been disqualified.', options: ['follow', 'followed', 'had followed', 'would follow'], correctAnswer: 2, explanation: 'Câu điều kiện loại 3.' },
      { id: 85, text: 'Unless she _______ now, she will miss the flight.', options: ['leaves', 'doesn\'t leave', 'left', 'didn\'t leave'], correctAnswer: 0, explanation: 'Unless + khẳng định.' },
      { id: 86, text: 'If I _______ more time, I would learn to play the piano.', options: ['have', 'had', 'had had', 'will have'], correctAnswer: 1, explanation: 'Câu điều kiện loại 2.' },
      { id: 87, text: 'If she _______ me, I will go with her.', options: ['asks', 'asked', 'will ask', 'is asking'], correctAnswer: 0, explanation: 'Câu điều kiện loại 1.' },
      { id: 88, text: 'I wish I _______ a car.', options: ['have', 'had', 'would have', 'had had'], correctAnswer: 1, explanation: 'Câu ước cho hiện tại.' },
      { id: 89, text: 'If you _______ too much, you get fat.', options: ['eat', 'ate', 'will eat', 'are eating'], correctAnswer: 0, explanation: 'Câu điều kiện loại 0.' },
      { id: 90, text: 'If he _______ the doctor\'s advice, he would have recovered sooner.', options: ['follows', 'followed', 'had followed', 'would follow'], correctAnswer: 2, explanation: 'Câu điều kiện loại 3.' },
      { id: 91, text: 'If I _______ you, I would apologize to her.', options: ['am', 'was', 'were', 'be'], correctAnswer: 2, explanation: 'Câu điều kiện loại 2.' },
      { id: 92, text: 'If it _______ tomorrow, we will go hiking.', options: ['doesn\'t rain', 'didn\'t rain', 'won\'t rain', 'hadn\'t rained'], correctAnswer: 0, explanation: 'Câu điều kiện loại 1.' },
      { id: 93, text: 'I wish I _______ to the party last night.', options: ['go', 'went', 'had gone', 'would go'], correctAnswer: 2, explanation: 'Câu ước cho quá khứ.' },
      { id: 94, text: 'If they _______ the match, they would have been champions.', options: ['win', 'won', 'had won', 'would win'], correctAnswer: 2, explanation: 'Câu điều kiện loại 3.' },
      { id: 95, text: 'Unless you _______ quiet, I will leave.', options: ['are', 'aren\'t', 'were', 'weren\'t'], correctAnswer: 0, explanation: 'Unless + khẳng định.' },
      { id: 96, text: 'If I _______ his address, I would send him a gift.', options: ['know', 'knew', 'had known', 'will know'], correctAnswer: 1, explanation: 'Câu điều kiện loại 2.' },
      { id: 97, text: 'If she _______ harder, she will succeed.', options: ['works', 'worked', 'will work', 'is working'], correctAnswer: 0, explanation: 'Câu điều kiện loại 1.' },
      { id: 98, text: 'I wish I _______ more money.', options: ['have', 'had', 'would have', 'had had'], correctAnswer: 1, explanation: 'Câu ước cho hiện tại.' },
      { id: 99, text: 'If you _______ ice, it turns into water.', options: ['melt', 'melted', 'will melt', 'are melting'], correctAnswer: 0, explanation: 'Câu điều kiện loại 0.' },
      { id: 100, text: 'If he _______ the truth, he wouldn\'t have been in trouble.', options: ['tells', 'told', 'had told', 'would tell'], correctAnswer: 2, explanation: 'Câu điều kiện loại 3.' },
      { id: 101, text: 'If I _______ you, I would take the bus.', options: ['am', 'was', 'were', 'be'], correctAnswer: 2, explanation: 'Câu điều kiện loại 2 (lời khuyên).' },
      { id: 102, text: 'If she _______ hard, she will pass the exam.', options: ['studies', 'studied', 'will study', 'is studying'], correctAnswer: 0, explanation: 'Câu điều kiện loại 1.' },
      { id: 103, text: 'I wish I _______ more time to finish the project.', options: ['have', 'had', 'would have', 'had had'], correctAnswer: 1, explanation: 'Câu ước cho hiện tại.' },
      { id: 104, text: 'If they _______ the tickets, they could have gone to the concert.', options: ['buy', 'bought', 'had bought', 'would buy'], correctAnswer: 2, explanation: 'Câu điều kiện loại 3.' },
      { id: 105, text: 'Unless you _______ now, you will be late.', options: ['leave', 'don\'t leave', 'left', 'didn\'t leave'], correctAnswer: 0, explanation: 'Unless + khẳng định.' },
      { id: 106, text: 'If I _______ a car, I would drive to work.', options: ['have', 'had', 'had had', 'will have'], correctAnswer: 1, explanation: 'Câu điều kiện loại 2.' },
      { id: 107, text: 'If it _______ tomorrow, we will go for a walk.', options: ['is', 'was', 'will be', 'has been'], correctAnswer: 0, explanation: 'Câu điều kiện loại 1.' },
      { id: 108, text: 'I wish I _______ to the party last night.', options: ['go', 'went', 'had gone', 'would go'], correctAnswer: 2, explanation: 'Câu ước cho quá khứ.' },
      { id: 109, text: 'If you _______ ice, it melts.', options: ['heat', 'heated', 'will heat', 'are heating'], correctAnswer: 0, explanation: 'Câu điều kiện loại 0.' },
      { id: 110, text: 'If he _______ the map, he wouldn\'t have gotten lost.', options: ['has', 'had', 'had had', 'would have'], correctAnswer: 2, explanation: 'Câu điều kiện loại 3.' },
      { id: 111, text: 'If I _______ you, I wouldn\'t do that.', options: ['am', 'was', 'were', 'be'], correctAnswer: 2, explanation: 'Câu điều kiện loại 2.' },
      { id: 112, text: 'If she _______ me, I will help her.', options: ['asks', 'asked', 'will ask', 'is asking'], correctAnswer: 0, explanation: 'Câu điều kiện loại 1.' },
      { id: 113, text: 'I wish I _______ speak French.', options: ['can', 'could', 'will', 'shall'], correctAnswer: 1, explanation: 'Câu ước cho hiện tại.' },
      { id: 114, text: 'If they _______ harder, they would have won.', options: ['study', 'studied', 'had studied', 'would study'], correctAnswer: 2, explanation: 'Câu điều kiện loại 3.' },
      { id: 115, text: 'Unless he _______, he will fail.', options: ['studies', 'doesn\'t study', 'studied', 'didn\'t study'], correctAnswer: 0, explanation: 'Unless + khẳng định.' },
      { id: 116, text: 'If I _______ a millionaire, I would buy a yacht.', options: ['am', 'was', 'were', 'be'], correctAnswer: 2, explanation: 'Câu điều kiện loại 2.' },
      { id: 117, text: 'If she _______ the answer, she will tell us.', options: ['knows', 'knew', 'will know', 'is knowing'], correctAnswer: 0, explanation: 'Câu điều kiện loại 1.' },
      { id: 118, text: 'I wish I _______ more money.', options: ['have', 'had', 'would have', 'had had'], correctAnswer: 1, explanation: 'Câu ước cho hiện tại.' },
      { id: 119, text: 'If you _______ water, it boils at 100 degrees.', options: ['heat', 'heated', 'will heat', 'are heating'], correctAnswer: 0, explanation: 'Câu điều kiện loại 0.' },
      { id: 120, text: 'If he _______ more careful, he wouldn\'t have broken the vase.', options: ['is', 'was', 'had been', 'would be'], correctAnswer: 2, explanation: 'Câu điều kiện loại 3.' },
      { id: 121, text: 'If I _______ you, I would go to the doctor.', options: ['am', 'was', 'were', 'be'], correctAnswer: 2, explanation: 'Câu điều kiện loại 2.' },
      { id: 122, text: 'If it _______ sunny, we will go to the beach.', options: ['is', 'was', 'will be', 'has been'], correctAnswer: 0, explanation: 'Câu điều kiện loại 1.' },
      { id: 123, text: 'I wish I _______ that book yesterday.', options: ['read', 'read (past)', 'had read', 'would read'], correctAnswer: 2, explanation: 'Câu ước cho quá khứ.' },
      { id: 124, text: 'If they _______ the truth, they wouldn\'t have been in trouble.', options: ['tell', 'told', 'had told', 'would tell'], correctAnswer: 2, explanation: 'Câu điều kiện loại 3.' },
      { id: 125, text: 'Unless you _______ a ticket, you can\'t enter.', options: ['have', 'don\'t have', 'had', 'didn\'t have'], correctAnswer: 0, explanation: 'Unless + khẳng định.' },
      { id: 126, text: 'If I _______ his number, I would call him.', options: ['know', 'knew', 'had known', 'will know'], correctAnswer: 1, explanation: 'Câu điều kiện loại 2.' },
      { id: 127, text: 'If she _______ earlier, she wouldn\'t have missed the bus.', options: ['leaves', 'left', 'had left', 'would leave'], correctAnswer: 2, explanation: 'Câu điều kiện loại 3.' },
      { id: 128, text: 'I wish I _______ taller.', options: ['am', 'was', 'were', 'be'], correctAnswer: 2, explanation: 'Câu ước cho hiện tại.' },
      { id: 129, text: 'If you _______ plants, they die.', options: ['don\'t water', 'didn\'t water', 'won\'t water', 'haven\'t watered'], correctAnswer: 0, explanation: 'Câu điều kiện loại 0.' },
      { id: 130, text: 'If we _______ a map, we wouldn\'t have gotten lost.', options: ['have', 'had', 'had had', 'would have'], correctAnswer: 2, explanation: 'Câu điều kiện loại 3.' },
      { id: 131, text: 'If I _______ a bird, I would fly to you.', options: ['am', 'was', 'were', 'be'], correctAnswer: 2, explanation: 'Câu điều kiện loại 2.' },
      { id: 132, text: 'If it _______ cold, I will wear a coat.', options: ['is', 'was', 'will be', 'has been'], correctAnswer: 0, explanation: 'Câu điều kiện loại 1.' },
      { id: 133, text: 'I wish I _______ that movie last week.', options: ['see', 'saw', 'had seen', 'would see'], correctAnswer: 2, explanation: 'Câu ước cho quá khứ.' },
      { id: 134, text: 'If they _______ the rules, they wouldn\'t have been punished.', options: ['follow', 'followed', 'had followed', 'would follow'], correctAnswer: 2, explanation: 'Câu điều kiện loại 3.' },
      { id: 135, text: 'Unless she _______ now, she will be late.', options: ['leaves', 'doesn\'t leave', 'left', 'didn\'t leave'], correctAnswer: 0, explanation: 'Unless + khẳng định.' },
      { id: 136, text: 'If I _______ more time, I would learn to swim.', options: ['have', 'had', 'had had', 'will have'], correctAnswer: 1, explanation: 'Câu điều kiện loại 2.' },
      { id: 137, text: 'If she _______ me, I will go with her.', options: ['asks', 'asked', 'will ask', 'is asking'], correctAnswer: 0, explanation: 'Câu điều kiện loại 1.' },
      { id: 138, text: 'I wish I _______ a car.', options: ['have', 'had', 'would have', 'had had'], correctAnswer: 1, explanation: 'Câu ước cho hiện tại.' },
      { id: 139, text: 'If you _______ too much, you get fat.', options: ['eat', 'ate', 'will eat', 'are eating'], correctAnswer: 0, explanation: 'Câu điều kiện loại 0.' },
      { id: 140, text: 'If he _______ the doctor\'s advice, he would have recovered sooner.', options: ['follows', 'followed', 'had followed', 'would follow'], correctAnswer: 2, explanation: 'Câu điều kiện loại 3.' },
      { id: 141, text: 'If I _______ you, I would apologize.', options: ['am', 'was', 'were', 'be'], correctAnswer: 2, explanation: 'Câu điều kiện loại 2.' },
      { id: 142, text: 'If it _______ tomorrow, we will go hiking.', options: ['doesn\'t rain', 'didn\'t rain', 'won\'t rain', 'hadn\'t rained'], correctAnswer: 0, explanation: 'Câu điều kiện loại 1.' },
      { id: 143, text: 'I wish I _______ to the party last night.', options: ['go', 'went', 'had gone', 'would go'], correctAnswer: 2, explanation: 'Câu ước cho quá khứ.' },
      { id: 144, text: 'If they _______ the match, they would have been champions.', options: ['win', 'won', 'had won', 'would win'], correctAnswer: 2, explanation: 'Câu điều kiện loại 3.' },
      { id: 145, text: 'Unless you _______ quiet, I will leave.', options: ['are', 'aren\'t', 'were', 'weren\'t'], correctAnswer: 0, explanation: 'Unless + khẳng định.' },
      { id: 146, text: 'If I _______ his address, I would send him a gift.', options: ['know', 'knew', 'had known', 'will know'], correctAnswer: 1, explanation: 'Câu điều kiện loại 2.' },
      { id: 147, text: 'If she _______ harder, she will succeed.', options: ['works', 'worked', 'will work', 'is working'], correctAnswer: 0, explanation: 'Câu điều kiện loại 1.' },
      { id: 148, text: 'I wish I _______ more money.', options: ['have', 'had', 'would have', 'had had'], correctAnswer: 1, explanation: 'Câu ước cho hiện tại.' },
      { id: 149, text: 'If you _______ ice, it turns into water.', options: ['melt', 'melted', 'will melt', 'are melting'], correctAnswer: 0, explanation: 'Câu điều kiện loại 0.' },
      { id: 150, text: 'If he _______ the truth, he wouldn\'t have been in trouble.', options: ['tells', 'told', 'had told', 'would tell'], correctAnswer: 2, explanation: 'Câu điều kiện loại 3.' },
      { id: 151, text: 'If I _______ you, I would take that opportunity.', options: ['am', 'was', 'were', 'had been'], correctAnswer: 2, explanation: 'Câu điều kiện loại 2 (giả định không có thật ở hiện tại).' },
      { id: 152, text: 'If it _______ tomorrow, we will go to the park.', options: ['doesn\'t rain', 'won\'t rain', 'didn\'t rain', 'hadn\'t rained'], correctAnswer: 0, explanation: 'Câu điều kiện loại 1 (có thể xảy ra ở tương lai).' },
      { id: 153, text: 'If she _______ harder, she would have passed the test.', options: ['studied', 'had studied', 'studies', 'will study'], correctAnswer: 1, explanation: 'Câu điều kiện loại 3 (giả định không có thật ở quá khứ).' },
      { id: 154, text: 'I wish I _______ more free time.', options: ['have', 'had', 'would have', 'had had'], correctAnswer: 1, explanation: 'Câu ước cho hiện tại (S + wish + S + V2/ed).' },
      { id: 155, text: 'If you _______ ice, it turns into water.', options: ['heat', 'will heat', 'heated', 'are heating'], correctAnswer: 0, explanation: 'Câu điều kiện loại 0 (sự thật hiển nhiên).' },
      { id: 156, text: 'Unless you _______ now, you will be late.', options: ['leave', 'don\'t leave', 'left', 'won\'t leave'], correctAnswer: 0, explanation: 'Unless = If not. "Nếu bạn không rời đi ngay bây giờ..."' },
      { id: 157, text: 'If I _______ his phone number, I would call him.', options: ['know', 'knew', 'had known', 'will know'], correctAnswer: 1, explanation: 'Câu điều kiện loại 2.' },
      { id: 158, text: 'If they _______ earlier, they wouldn\'t have missed the flight.', options: ['leave', 'left', 'had left', 'will leave'], correctAnswer: 2, explanation: 'Câu điều kiện loại 3.' },
      { id: 159, text: 'What _______ you do if you won a million dollars?', options: ['will', 'would', 'do', 'did'], correctAnswer: 1, explanation: 'Câu điều kiện loại 2.' },
      { id: 160, text: 'If she _______ more time, she would travel more.', options: ['has', 'had', 'will have', 'has had'], correctAnswer: 1, explanation: 'Câu điều kiện loại 2.' },
      { id: 161, text: 'If you _______ me, I will help you.', options: ['ask', 'asked', 'will ask', 'had asked'], correctAnswer: 0, explanation: 'Câu điều kiện loại 1.' },
      { id: 162, text: 'If I _______ a bird, I would fly everywhere.', options: ['am', 'was', 'were', 'had been'], correctAnswer: 2, explanation: 'Câu điều kiện loại 2.' },
      { id: 163, text: 'If he _______ his umbrella, he wouldn\'t have got wet.', options: ['takes', 'took', 'had taken', 'will take'], correctAnswer: 2, explanation: 'Câu điều kiện loại 3.' },
      { id: 164, text: 'If the weather _______ nice tomorrow, we will go for a picnic.', options: ['is', 'will be', 'was', 'had been'], correctAnswer: 0, explanation: 'Câu điều kiện loại 1.' },
      { id: 165, text: 'If I _______ you were coming, I would have baked a cake.', options: ['know', 'knew', 'had known', 'will know'], correctAnswer: 2, explanation: 'Câu điều kiện loại 3.' },
      { id: 166, text: 'If you _______ water to 100 degrees, it boils.', options: ['heat', 'will heat', 'heated', 'are heating'], correctAnswer: 0, explanation: 'Câu điều kiện loại 0.' },
      { id: 167, text: 'If he _______ more money, he would travel around the world.', options: ['has', 'had', 'will have', 'had had'], correctAnswer: 1, explanation: 'Câu điều kiện loại 2.' },
      { id: 168, text: 'If she _______ the truth, she would have been very angry.', options: ['knows', 'knew', 'had known', 'will know'], correctAnswer: 2, explanation: 'Câu điều kiện loại 3.' },
      { id: 169, text: 'If I _______ rich, I would help the poor.', options: ['am', 'was', 'were', 'had been'], correctAnswer: 2, explanation: 'Câu điều kiện loại 2.' },
      { id: 170, text: 'If you _______ your homework, the teacher will be happy.', options: ['do', 'did', 'will do', 'had done'], correctAnswer: 0, explanation: 'Câu điều kiện loại 1.' },
      { id: 171, text: 'If they _______ the map, they wouldn\'t have got lost.', options: ['have', 'had', 'had had', 'will have'], correctAnswer: 2, explanation: 'Câu điều kiện loại 3.' },
      { id: 172, text: 'If I _______ a lot of money, I would buy a car.', options: ['have', 'had', 'will have', 'had had'], correctAnswer: 1, explanation: 'Câu điều kiện loại 2.' },
      { id: 173, text: 'If it _______, the grass gets wet.', options: ['rains', 'will rain', 'rained', 'is raining'], correctAnswer: 0, explanation: 'Câu điều kiện loại 0.' },
      { id: 174, text: 'If she _______ hard, she will pass the exam.', options: ['studies', 'studied', 'will study', 'had studied'], correctAnswer: 0, explanation: 'Câu điều kiện loại 1.' },
      { id: 175, text: 'If I _______ you, I would go to the doctor.', options: ['am', 'was', 'were', 'had been'], correctAnswer: 2, explanation: 'Câu điều kiện loại 2.' },
      { id: 176, text: 'If he _______ earlier, he would have caught the bus.', options: ['leaves', 'left', 'had left', 'will leave'], correctAnswer: 2, explanation: 'Câu điều kiện loại 3.' },
      { id: 177, text: 'If you _______ me, I will tell you the truth.', options: ['ask', 'asked', 'will ask', 'had asked'], correctAnswer: 0, explanation: 'Câu điều kiện loại 1.' },
      { id: 178, text: 'If I _______ a million dollars, I would travel the world.', options: ['have', 'had', 'will have', 'had had'], correctAnswer: 1, explanation: 'Câu điều kiện loại 2.' },
      { id: 179, text: 'If she _______ the answer, she would have told us.', options: ['knows', 'knew', 'had known', 'will know'], correctAnswer: 2, explanation: 'Câu điều kiện loại 3.' },
      { id: 180, text: 'If you _______ the button, the machine starts.', options: ['press', 'pressed', 'will press', 'had pressed'], correctAnswer: 0, explanation: 'Câu điều kiện loại 0.' },
      { id: 181, text: 'If I _______ time, I will help you.', options: ['have', 'had', 'will have', 'had had'], correctAnswer: 0, explanation: 'Câu điều kiện loại 1.' },
      { id: 182, text: 'If he _______ more careful, he wouldn\'t have made that mistake.', options: ['is', 'was', 'had been', 'will be'], correctAnswer: 2, explanation: 'Câu điều kiện loại 3.' },
      { id: 183, text: 'If she _______ here, she would know what to do.', options: ['is', 'was', 'were', 'had been'], correctAnswer: 2, explanation: 'Câu điều kiện loại 2.' },
      { id: 184, text: 'If you _______ the plant, it will die.', options: ['don\'t water', 'didn\'t water', 'won\'t water', 'hadn\'t watered'], correctAnswer: 0, explanation: 'Câu điều kiện loại 1.' },
      { id: 185, text: 'If I _______ you were in trouble, I would have helped you.', options: ['know', 'knew', 'had known', 'will know'], correctAnswer: 2, explanation: 'Câu điều kiện loại 3.' },
      { id: 186, text: 'If it _______ cold, I wear a coat.', options: ['is', 'was', 'will be', 'had been'], correctAnswer: 0, explanation: 'Câu điều kiện loại 0.' },
      { id: 187, text: 'If he _______ the race, he would have been very happy.', options: ['wins', 'won', 'had won', 'will win'], correctAnswer: 2, explanation: 'Câu điều kiện loại 3.' },
      { id: 188, text: 'If I _______ a lot of money, I would buy a house.', options: ['have', 'had', 'will have', 'had had'], correctAnswer: 1, explanation: 'Câu điều kiện loại 2.' },
      { id: 189, text: 'If she _______ hard, she will pass the exam.', options: ['studies', 'studied', 'will study', 'had studied'], correctAnswer: 0, explanation: 'Câu điều kiện loại 1.' },
      { id: 190, text: 'If I _______ you, I would go to the doctor.', options: ['am', 'was', 'were', 'had been'], correctAnswer: 2, explanation: 'Câu điều kiện loại 2.' },
      { id: 191, text: 'If he _______ earlier, he would have caught the bus.', options: ['leaves', 'left', 'had left', 'will leave'], correctAnswer: 2, explanation: 'Câu điều kiện loại 3.' },
      { id: 192, text: 'If you _______ me, I will tell you the truth.', options: ['ask', 'asked', 'will ask', 'had asked'], correctAnswer: 0, explanation: 'Câu điều kiện loại 1.' },
      { id: 193, text: 'If I _______ a million dollars, I would travel the world.', options: ['have', 'had', 'will have', 'had had'], correctAnswer: 1, explanation: 'Câu điều kiện loại 2.' },
      { id: 194, text: 'If she _______ the answer, she would have told us.', options: ['knows', 'knew', 'had known', 'will know'], correctAnswer: 2, explanation: 'Câu điều kiện loại 3.' },
      { id: 195, text: 'If you _______ the button, the machine starts.', options: ['press', 'pressed', 'will press', 'had pressed'], correctAnswer: 0, explanation: 'Câu điều kiện loại 0.' },
      { id: 196, text: 'If I _______ time, I will help you.', options: ['have', 'had', 'will have', 'had had'], correctAnswer: 0, explanation: 'Câu điều kiện loại 1.' },
      { id: 197, text: 'If he _______ more careful, he wouldn\'t have made that mistake.', options: ['is', 'was', 'had been', 'will be'], correctAnswer: 2, explanation: 'Câu điều kiện loại 3.' },
      { id: 198, text: 'If she _______ here, she would know what to do.', options: ['is', 'was', 'were', 'had been'], correctAnswer: 2, explanation: 'Câu điều kiện loại 2.' },
      { id: 199, text: 'If you _______ the plant, it will die.', options: ['don\'t water', 'didn\'t water', 'won\'t water', 'hadn\'t watered'], correctAnswer: 0, explanation: 'Câu điều kiện loại 1.' },
      { id: 200, text: 'If I _______ you were in trouble, I would have helped you.', options: ['know', 'knew', 'had known', 'will know'], correctAnswer: 2, explanation: 'Câu điều kiện loại 3.' }
    ]
  },
  {
    id: 'passive-voice',
    title: 'Passive voice',
    theory: {
      title: 'Passive Voice (Câu bị động)',
      rules: [
        '1. Công thức chung: Be + V3/ed. (Thì của "Be" chia theo thì của câu chủ động).',
        '2. Quy tắc chuyển đổi: Tân ngữ (O) của câu chủ động làm Chủ ngữ (S) của câu bị động. Thêm "by + O" ở cuối câu (bỏ qua nếu là people, they, someone...).',
        '3. Passive with Modals: Modal + be + V3/ed (can be done, must be finished...).',
        '4. Double Objects (Hai tân ngữ): Một số động từ như give, send, show, buy... có 2 cách viết bị động. Ưu tiên đưa tân ngữ chỉ người lên làm chủ ngữ.',
        '5. Impersonal Passive (Bị động khách quan): It is said/thought/believed that + S + V... hoặc S + is said/thought... + to V-inf / to have V3.',
        '6. Causative Form (Thể nhờ vả): Have someone do something = Have something done (by someone). Get someone to do something = Get something done.'
      ],
      examples: [
        'The house was built in 1990. (Past Simple)',
        'This room is being cleaned now. (Present Continuous)',
        'The homework must be finished today. (Modals)',
        'I was given a gift. / A gift was given to me. (Double Objects)',
        'It is believed that he is a genius. (Impersonal)',
        'I had my hair cut yesterday. (Causative)'
      ],
      tip: 'Lưu ý: Vị trí của trạng từ: Trạng từ chỉ nơi chốn + by + O + trạng từ chỉ thời gian. (Ví dụ: The book was found in the garden by my mom yesterday.)'
    },
    questions: [
      {
        id: 1,
        text: 'This house ______ in 1990.',
        options: ['built', 'was built', 'is built', 'has built'],
        correctAnswer: 1,
        explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed) vì có mốc thời gian "in 1990".'
      },
      {
        id: 2,
        text: 'English ______ all over the world.',
        options: ['speaks', 'is spoken', 'was spoken', 'has spoken'],
        correctAnswer: 1,
        explanation: 'Câu bị động ở thì Hiện tại đơn (am/is/are + V3/ed) diễn tả một sự thật hiển nhiên.'
      },
      {
        id: 3,
        text: 'The letter ______ by her yesterday.',
        options: ['wrote', 'was written', 'is written', 'has written'],
        correctAnswer: 1,
        explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed) vì có "yesterday".'
      },
      {
        id: 4,
        text: 'Many trees ______ in the park every year.',
        options: ['plant', 'are planted', 'were planted', 'have planted'],
        correctAnswer: 1,
        explanation: 'Câu bị động ở thì Hiện tại đơn (am/is/are + V3/ed) vì có "every year".'
      },
      {
        id: 5,
        text: 'The car ______ at the moment.',
        options: ['repairs', 'is repairing', 'is being repaired', 'was repaired'],
        correctAnswer: 2,
        explanation: 'Câu bị động ở thì Hiện tại tiếp diễn (am/is/are + being + V3/ed) vì có "at the moment".'
      },
      {
        id: 6,
        text: 'The homework ______ by the students already.',
        options: ['finishes', 'was finished', 'has been finished', 'is finished'],
        correctAnswer: 2,
        explanation: 'Câu bị động ở thì Hiện tại hoàn thành (have/has + been + V3/ed) vì có "already".'
      },
      {
        id: 7,
        text: 'Rice ______ in tropical countries.',
        options: ['grows', 'is grown', 'was grown', 'has grown'],
        correctAnswer: 1,
        explanation: 'Câu bị động ở thì Hiện tại đơn (am/is/are + V3/ed) diễn tả một sự thật hiển nhiên.'
      },
      {
        id: 8,
        text: 'The window ______ by the wind last night.',
        options: ['broke', 'was broken', 'is broken', 'has broken'],
        correctAnswer: 1,
        explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed) vì có "last night".'
      },
      {
        id: 9,
        text: 'A new bridge ______ across the river next month.',
        options: ['builds', 'will build', 'will be built', 'is built'],
        correctAnswer: 2,
        explanation: 'Câu bị động ở thì Tương lai đơn (will + be + V3/ed) vì có "next month".'
      },
      {
        id: 10,
        text: 'The room ______ every day.',
        options: ['cleans', 'is cleaned', 'was cleaned', 'has cleaned'],
        correctAnswer: 1,
        explanation: 'Câu bị động ở thì Hiện tại đơn (am/is/are + V3/ed) vì có "every day".'
      },
      {
        id: 11,
        text: 'English _______ all over the world.',
        options: ['speaks', 'is spoken', 'is speaking', 'has spoken'],
        correctAnswer: 1
      },
      {
        id: 12,
        text: 'The window _______ by the boy yesterday.',
        options: ['broke', 'was broken', 'is broken', 'has broken'],
        correctAnswer: 1
      },
      {
        id: 13,
        text: 'The letters _______ every morning.',
        options: ['deliver', 'are delivered', 'delivered', 'are delivering'],
        correctAnswer: 1
      },
      {
        id: 14,
        text: 'A new hospital _______ in our town next year.',
        options: ['will build', 'will be built', 'is built', 'was built'],
        correctAnswer: 1
      },
      {
        id: 15,
        text: 'The car _______ at the moment.',
        options: ['is repairing', 'is being repaired', 'repairs', 'was repaired'],
        correctAnswer: 1
      },
      {
        id: 16,
        text: 'The dinner _______ when we arrived.',
        options: ['was cooking', 'was being cooked', 'cooked', 'has cooked'],
        correctAnswer: 1
      },
      {
        id: 17,
        text: 'This book _______ by a famous writer.',
        options: ['wrote', 'was written', 'is writing', 'has written'],
        correctAnswer: 1
      },
      {
        id: 18,
        text: 'The flowers _______ every day.',
        options: ['water', 'are watered', 'watered', 'are watering'],
        correctAnswer: 1
      },
      {
        id: 19,
        text: 'The problem _______ yet.',
        options: ['hasn\'t solved', 'hasn\'t been solved', 'didn\'t solve', 'isn\'t solved'],
        correctAnswer: 1
      },
      {
        id: 20,
        text: 'The room _______ twice a week.',
        options: ['cleans', 'is cleaned', 'cleaned', 'is cleaning'],
        correctAnswer: 1
      },
      {
        id: 21,
        text: 'The bridge _______ last year.',
        options: ['built', 'was built', 'is built', 'has built'],
        correctAnswer: 1
      },
      {
        id: 22,
        text: 'The cake _______ by my mother now.',
        options: ['is making', 'is being made', 'makes', 'was made'],
        correctAnswer: 1
      },
      {
        id: 23,
        text: 'The results _______ tomorrow.',
        options: ['will announce', 'will be announced', 'announce', 'are announced'],
        correctAnswer: 1
      },
      {
        id: 24,
        text: 'The thief _______ by the police.',
        options: ['caught', 'was caught', 'catches', 'is catching'],
        correctAnswer: 1
      },
      {
        id: 25,
        text: 'Rice _______ in many countries.',
        options: ['grows', 'is grown', 'is growing', 'has grown'],
        correctAnswer: 1
      },
      { id: 26, text: 'The house _______ last year.', options: ['built', 'was built', 'is built', 'has built'], correctAnswer: 1 },
      { id: 27, text: 'English _______ all over the world.', options: ['speaks', 'is spoken', 'is speaking', 'has spoken'], correctAnswer: 1 },
      { id: 28, text: 'The car _______ yesterday.', options: ['repaired', 'was repaired', 'is repaired', 'has repaired'], correctAnswer: 1 },
      { id: 29, text: 'The flowers _______ every morning.', options: ['water', 'are watered', 'is watered', 'have watered'], correctAnswer: 1 },
      { id: 30, text: 'The letter _______ by him.', options: ['wrote', 'was written', 'is written', 'has written'], correctAnswer: 1 },
      { id: 31, text: 'The cake _______ by my mother.', options: ['made', 'was made', 'is made', 'has made'], correctAnswer: 1 },
      { id: 32, text: 'The window _______ by the boy.', options: ['broke', 'was broken', 'is broken', 'has broken'], correctAnswer: 1 },
      { id: 33, text: 'The work _______ by tomorrow.', options: ['will finish', 'will be finished', 'is finished', 'has finished'], correctAnswer: 1 },
      { id: 34, text: 'The room _______ every day.', options: ['cleans', 'is cleaned', 'is cleaning', 'has cleaned'], correctAnswer: 1 },
      { id: 35, text: 'The bridge _______ in 1990.', options: ['built', 'was built', 'is built', 'has built'], correctAnswer: 1 },
      { id: 36, text: 'The report _______ by the manager.', options: ['signed', 'was signed', 'is signed', 'has signed'], correctAnswer: 1 },
      { id: 37, text: 'The problem _______ now.', options: ['solves', 'is being solved', 'is solved', 'has solved'], correctAnswer: 1 },
      { id: 38, text: 'The dinner _______ by her.', options: ['cooked', 'was cooked', 'is cooked', 'has cooked'], correctAnswer: 1 },
      { id: 39, text: 'The song _______ by the singer.', options: ['sang', 'was sung', 'is sung', 'has sung'], correctAnswer: 1 },
      { id: 40, text: 'The trees _______ last month.', options: ['planted', 'were planted', 'is planted', 'have planted'], correctAnswer: 1 },
      { id: 41, text: 'The movie _______ by many people.', options: ['watched', 'is watched', 'is watching', 'has watched'], correctAnswer: 1 },
      { id: 42, text: 'The bike _______ by my father.', options: ['bought', 'was bought', 'is bought', 'has bought'], correctAnswer: 1 },
      { id: 43, text: 'The exercise _______ by the students.', options: ['did', 'was done', 'is done', 'has done'], correctAnswer: 1 },
      { id: 44, text: 'The city _______ by many tourists.', options: ['visits', 'is visited', 'is visiting', 'has visited'], correctAnswer: 1 },
      { id: 45, text: 'The computer _______ by him.', options: ['used', 'was used', 'is used', 'has used'], correctAnswer: 1 },
      { id: 46, text: 'The story _______ by the teacher.', options: ['told', 'was told', 'is told', 'has told'], correctAnswer: 1 },
      { id: 47, text: 'The bread _______ every day.', options: ['bakes', 'is baked', 'is baking', 'has baked'], correctAnswer: 1 },
      { id: 48, text: 'The match _______ by millions of people.', options: ['watched', 'was watched', 'is watched', 'has watched'], correctAnswer: 1 },
      { id: 49, text: 'The car _______ by the mechanic.', options: ['fixed', 'was fixed', 'is fixed', 'has fixed'], correctAnswer: 1 },
      { id: 50, text: 'The house _______ by the fire.', options: ['destroyed', 'was destroyed', 'is destroyed', 'has destroyed'], correctAnswer: 1 },
      { id: 51, text: 'The new school _______ next year.', options: ['will build', 'will be built', 'is built', 'was built'], correctAnswer: 1, explanation: 'Câu bị động ở thì Tương lai đơn (will + be + V3/ed).' },
      { id: 52, text: 'The book _______ by millions of people so far.', options: ['reads', 'is read', 'has been read', 'was read'], correctAnswer: 2, explanation: 'Câu bị động ở thì Hiện tại hoàn thành (have/has + been + V3/ed) vì có "so far".' },
      { id: 53, text: 'The children _______ to the zoo yesterday.', options: ['took', 'were taken', 'are taken', 'have been taken'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 54, text: 'The room _______ at the moment.', options: ['is cleaning', 'is being cleaned', 'cleans', 'was cleaned'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại tiếp diễn (am/is/are + being + V3/ed).' },
      { id: 55, text: 'The report _______ by the end of this week.', options: ['will finish', 'will be finished', 'is finished', 'has finished'], correctAnswer: 1, explanation: 'Câu bị động ở thì Tương lai đơn.' },
      { id: 56, text: 'The cake _______ by my sister now.', options: ['is making', 'is being made', 'makes', 'was made'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại tiếp diễn.' },
      { id: 57, text: 'The letters _______ every morning.', options: ['deliver', 'are delivered', 'delivered', 'are delivering'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại đơn.' },
      { id: 58, text: 'The window _______ by the wind last night.', options: ['broke', 'was broken', 'is broken', 'has broken'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn.' },
      { id: 59, text: 'The problem _______ yet.', options: ['hasn\'t solved', 'hasn\'t been solved', 'didn\'t solve', 'isn\'t solved'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại hoàn thành.' },
      { id: 60, text: 'The flowers _______ every day.', options: ['water', 'are watered', 'watered', 'are watering'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại đơn.' },
      { id: 61, text: 'The car _______ when we arrived.', options: ['was repairing', 'was being repaired', 'repaired', 'has repaired'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ tiếp diễn (was/were + being + V3/ed).' },
      { id: 62, text: 'The bridge _______ in 1990.', options: ['built', 'was built', 'is built', 'has built'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn.' },
      { id: 63, text: 'The dinner _______ by her every evening.', options: ['cooked', 'is cooked', 'was cooked', 'has cooked'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại đơn.' },
      { id: 64, text: 'The song _______ by the singer last night.', options: ['sang', 'was sung', 'is sung', 'has sung'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn.' },
      { id: 65, text: 'The trees _______ last month.', options: ['planted', 'were planted', 'is planted', 'have planted'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn.' },
      { id: 66, text: 'The movie _______ by many people.', options: ['watched', 'is watched', 'is watching', 'has watched'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại đơn.' },
      { id: 67, text: 'The bike _______ by my father yesterday.', options: ['bought', 'was bought', 'is bought', 'has bought'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn.' },
      { id: 68, text: 'The exercise _______ by the students now.', options: ['is doing', 'is being done', 'does', 'was done'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại tiếp diễn.' },
      { id: 69, text: 'The city _______ by many tourists every year.', options: ['visits', 'is visited', 'is visiting', 'has visited'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại đơn.' },
      { id: 70, text: 'The computer _______ by him since last year.', options: ['used', 'has been used', 'is used', 'was used'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại hoàn thành.' },
      { id: 71, text: 'The story _______ by the teacher yesterday.', options: ['told', 'was told', 'is told', 'has told'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn.' },
      { id: 72, text: 'The bread _______ every day.', options: ['bakes', 'is baked', 'is baking', 'has baked'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại đơn.' },
      { id: 73, text: 'The match _______ by millions of people.', options: ['watched', 'is watched', 'is watching', 'has watched'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại đơn.' },
      { id: 74, text: 'The car _______ by the mechanic now.', options: ['is fixing', 'is being fixed', 'fixes', 'was fixed'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại tiếp diễn.' },
      { id: 75, text: 'The house _______ by the fire last night.', options: ['destroyed', 'was destroyed', 'is destroyed', 'has destroyed'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn.' },
      { id: 76, text: 'The work _______ by tomorrow.', options: ['will finish', 'will be finished', 'is finished', 'has finished'], correctAnswer: 1, explanation: 'Câu bị động ở thì Tương lai đơn.' },
      { id: 77, text: 'The results _______ tomorrow.', options: ['will announce', 'will be announced', 'announce', 'are announced'], correctAnswer: 1, explanation: 'Câu bị động ở thì Tương lai đơn.' },
      { id: 78, text: 'The thief _______ by the police yesterday.', options: ['caught', 'was caught', 'catches', 'is catching'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn.' },
      { id: 79, text: 'Rice _______ in many countries.', options: ['grows', 'is grown', 'is growing', 'has grown'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại đơn.' },
      { id: 80, text: 'The window _______ by the boy yesterday.', options: ['broke', 'was broken', 'is broken', 'has broken'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn.' },
      { id: 81, text: 'The letters _______ every morning.', options: ['deliver', 'are delivered', 'delivered', 'are delivering'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại đơn.' },
      { id: 82, text: 'A new hospital _______ in our town next year.', options: ['will build', 'will be built', 'is built', 'was built'], correctAnswer: 1, explanation: 'Câu bị động ở thì Tương lai đơn.' },
      { id: 83, text: 'The car _______ at the moment.', options: ['is repairing', 'is being repaired', 'repairs', 'was repaired'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại tiếp diễn.' },
      { id: 84, text: 'The dinner _______ when we arrived.', options: ['was cooking', 'was being cooked', 'cooked', 'has cooked'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ tiếp diễn.' },
      { id: 85, text: 'This book _______ by a famous writer.', options: ['wrote', 'was written', 'is writing', 'has written'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn.' },
      { id: 86, text: 'The flowers _______ every day.', options: ['water', 'are watered', 'watered', 'are watering'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại đơn.' },
      { id: 87, text: 'The problem _______ yet.', options: ['hasn\'t solved', 'hasn\'t been solved', 'didn\'t solve', 'isn\'t solved'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại hoàn thành.' },
      { id: 88, text: 'The room _______ twice a week.', options: ['cleans', 'is cleaned', 'cleaned', 'is cleaning'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại đơn.' },
      { id: 89, text: 'The bridge _______ last year.', options: ['built', 'was built', 'is built', 'has built'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn.' },
      { id: 90, text: 'The cake _______ by my mother now.', options: ['is making', 'is being made', 'makes', 'was made'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại tiếp diễn.' },
      { id: 91, text: 'The results _______ tomorrow.', options: ['will announce', 'will be announced', 'announce', 'are announced'], correctAnswer: 1, explanation: 'Câu bị động ở thì Tương lai đơn.' },
      { id: 92, text: 'The thief _______ by the police.', options: ['caught', 'was caught', 'catches', 'is catching'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn.' },
      { id: 93, text: 'Rice _______ in many countries.', options: ['grows', 'is grown', 'is growing', 'has grown'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại đơn.' },
      { id: 94, text: 'The house _______ last year.', options: ['built', 'was built', 'is built', 'has built'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn.' },
      { id: 95, text: 'English _______ all over the world.', options: ['speaks', 'is spoken', 'is speaking', 'has spoken'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại đơn.' },
      { id: 96, text: 'The car _______ yesterday.', options: ['repaired', 'was repaired', 'is repaired', 'has repaired'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn.' },
      { id: 97, text: 'The flowers _______ every morning.', options: ['water', 'are watered', 'is watered', 'have watered'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại đơn.' },
      { id: 98, text: 'The letter _______ by him.', options: ['wrote', 'was written', 'is written', 'has written'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn.' },
      { id: 99, text: 'The cake _______ by my mother.', options: ['made', 'was made', 'is made', 'has made'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn.' },
      { id: 100, text: 'The window _______ by the boy.', options: ['broke', 'was broken', 'is broken', 'has broken'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn.' },
      { id: 101, text: 'The new stadium _______ by the end of next year.', options: ['will complete', 'will be completed', 'is completed', 'was completed'], correctAnswer: 1, explanation: 'Câu bị động ở thì Tương lai đơn (will + be + V3/ed) vì có "by the end of next year".' },
      { id: 102, text: 'Many people _______ by the earthquake last month.', options: ['injured', 'were injured', 'are injured', 'have been injured'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed) vì có "last month".' },
      { id: 103, text: 'The decision _______ at the meeting yesterday.', options: ['made', 'was made', 'is made', 'has been made'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed) vì có "yesterday".' },
      { id: 104, text: 'This book _______ into many languages.', options: ['translated', 'is translated', 'has been translated', 'was translated'], correctAnswer: 2, explanation: 'Câu bị động ở thì Hiện tại hoàn thành (have/has + been + V3/ed) diễn tả hành động vừa hoàn thành hoặc có kết quả ở hiện tại.' },
      { id: 105, text: 'The suspect _______ by the police for two hours.', options: ['questioned', 'was questioned', 'is questioned', 'has questioned'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed) tập trung vào hành động đã xảy ra.' },
      { id: 106, text: 'The plants _______ by the gardener every morning.', options: ['water', 'are watered', 'is watered', 'were watered'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại đơn (am/is/are + V3/ed) vì có "every morning".' },
      { id: 107, text: 'A lot of money _______ on the project so far.', options: ['spent', 'has been spent', 'is spent', 'was spent'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại hoàn thành (have/has + been + V3/ed) vì có "so far".' },
      { id: 108, text: 'The bridge _______ when the storm hit.', options: ['built', 'was building', 'was being built', 'is built'], correctAnswer: 2, explanation: 'Câu bị động ở thì Quá khứ tiếp diễn (was/were + being + V3/ed) diễn tả hành động đang xảy ra tại một thời điểm trong quá khứ.' },
      { id: 109, text: 'The letters _______ by the postman at 8 AM.', options: ['deliver', 'are delivered', 'delivered', 'were delivered'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại đơn (am/is/are + V3/ed) diễn tả một lịch trình lặp lại.' },
      { id: 110, text: 'The room _______ for the guests right now.', options: ['prepares', 'is preparing', 'is being prepared', 'was prepared'], correctAnswer: 2, explanation: 'Câu bị động ở thì Hiện tại tiếp diễn (am/is/are + being + V3/ed) vì có "right now".' },
      { id: 111, text: 'The exhibition _______ by thousands of people last week.', options: ['visited', 'was visited', 'is visited', 'has been visited'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed) vì có "last week".' },
      { id: 112, text: 'The old building _______ to make room for a park.', options: ['demolished', 'was demolished', 'is demolished', 'has demolished'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed) diễn tả sự việc đã kết thúc.' },
      { id: 113, text: 'The results _______ to the students tomorrow.', options: ['will send', 'will be sent', 'are sent', 'were sent'], correctAnswer: 1, explanation: 'Câu bị động ở thì Tương lai đơn (will + be + V3/ed) vì có "tomorrow".' },
      { id: 114, text: 'The car _______ since it was bought.', options: ['maintained', 'is maintained', 'has been well-maintained', 'was maintained'], correctAnswer: 2, explanation: 'Câu bị động ở thì Hiện tại hoàn thành (have/has + been + V3/ed) vì có "since".' },
      { id: 115, text: 'The problem _______ by the experts at the moment.', options: ['discusses', 'is discussing', 'is being discussed', 'was discussed'], correctAnswer: 2, explanation: 'Câu bị động ở thì Hiện tại tiếp diễn (am/is/are + being + V3/ed) vì có "at the moment".' },
      { id: 116, text: 'The cake _______ by the time the guests arrived.', options: ['ate', 'was eaten', 'had been eaten', 'is eaten'], correctAnswer: 2, explanation: 'Câu bị động ở thì Quá khứ hoàn thành (had + been + V3/ed) diễn tả hành động xảy ra trước một hành động khác trong quá khứ.' },
      { id: 117, text: 'The children _______ to stay at home yesterday.', options: ['told', 'were told', 'are told', 'have been told'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 118, text: 'The trees _______ along the street last week.', options: ['planted', 'were planted', 'are planted', 'have been planted'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed) vì có "last week".' },
      { id: 119, text: 'The computer _______ by several people before it broke.', options: ['used', 'was used', 'had been used', 'is used'], correctAnswer: 2, explanation: 'Câu bị động ở thì Quá khứ hoàn thành (had + been + V3/ed) diễn tả hành động xảy ra trước khi máy tính hỏng.' },
      { id: 120, text: 'The window _______ by a stone yesterday.', options: ['broke', 'was broken', 'is broken', 'has broken'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed) vì có "yesterday".' },
      { id: 121, text: 'The package _______ to your house tomorrow.', options: ['will deliver', 'will be delivered', 'is delivered', 'was delivered'], correctAnswer: 1, explanation: 'Câu bị động ở thì Tương lai đơn (will + be + V3/ed) vì có "tomorrow".' },
      { id: 122, text: 'The office _______ every evening.', options: ['cleans', 'is cleaned', 'was cleaned', 'is cleaning'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại đơn (am/is/are + V3/ed) vì có "every evening".' },
      { id: 123, text: 'The movie _______ by millions of people worldwide.', options: ['watched', 'is watched', 'has been seen', 'was seen'], correctAnswer: 2, explanation: 'Câu bị động ở thì Hiện tại hoàn thành (have/has + been + V3/ed) diễn tả trải nghiệm.' },
      { id: 124, text: 'The song _______ by a famous singer.', options: ['composed', 'was composed', 'is composed', 'has composed'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 125, text: 'The match _______ because of the rain yesterday.', options: ['cancelled', 'was cancelled', 'is cancelled', 'has been cancelled'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 126, text: 'The house _______ by the owner last week.', options: ['sold', 'was sold', 'is sold', 'has been sold'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed) vì có "last week".' },
      { id: 127, text: 'The flowers _______ by the children just now.', options: ['picked', 'were picked', 'are picked', 'have been picked'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 128, text: 'The report _______ by the manager right now.', options: ['reviews', 'is reviewing', 'is being reviewed', 'was reviewed'], correctAnswer: 2, explanation: 'Câu bị động ở thì Hiện tại tiếp diễn (am/is/are + being + V3/ed) vì có "right now".' },
      { id: 129, text: 'The truth _______ eventually.', options: ['will know', 'will be known', 'is known', 'was known'], correctAnswer: 1, explanation: 'Câu bị động ở thì Tương lai đơn (will + be + V3/ed).' },
      { id: 130, text: 'The cake _______ into eight pieces by the chef.', options: ['cut', 'was cut', 'is cut', 'has cut'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 131, text: 'The students _______ about the change in schedule.', options: ['informed', 'were informed', 'are informed', 'have informed'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 132, text: 'The museum _______ on Mondays.', options: ['closed', 'is closed', 'was closed', 'is closing'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại đơn (am/is/are + V3/ed) diễn tả một quy định.' },
      { id: 133, text: 'The work _______ by the end of the day.', options: ['must finish', 'must be finished', 'is finished', 'has finished'], correctAnswer: 1, explanation: 'Câu bị động với động từ khuyết thiếu (modal + be + V3/ed).' },
      { id: 134, text: 'The car _______ at the garage now.', options: ['is fixing', 'is being fixed', 'fixes', 'was fixed'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại tiếp diễn (am/is/are + being + V3/ed).' },
      { id: 135, text: 'The bridge _______ by the engineers last year.', options: ['designed', 'was designed', 'is designed', 'has designed'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 136, text: 'The food _______ to the poor every Sunday.', options: ['gives', 'is given', 'was given', 'is giving'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại đơn (am/is/are + V3/ed).' },
      { id: 137, text: 'The room _______ since last year.', options: ['hasn\'t painted', 'hasn\'t been painted', 'wasn\'t painted', 'isn\'t painted'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại hoàn thành (have/has + been + V3/ed) vì có "since".' },
      { id: 138, text: 'The thief _______ by the security guard.', options: ['seen', 'was seen', 'is seen', 'has seen'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 139, text: 'The project _______ by the team next week.', options: ['will start', 'will be started', 'is started', 'was started'], correctAnswer: 1, explanation: 'Câu bị động ở thì Tương lai đơn (will + be + V3/ed) vì có "next week".' },
      { id: 140, text: 'The keys _______ in the drawer yesterday.', options: ['found', 'were found', 'are found', 'have been found'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 141, text: 'The meeting _______ in the conference room now.', options: ['is holding', 'is being held', 'holds', 'was held'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại tiếp diễn (am/is/are + being + V3/ed).' },
      { id: 142, text: 'The letter _______ by hand.', options: ['wrote', 'was written', 'is written', 'has written'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 143, text: 'The trees _______ by the storm last night.', options: ['blown down', 'were blown down', 'are blown down', 'have blown down'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 144, text: 'The road _______ at the moment.', options: ['is repairing', 'is being repaired', 'repairs', 'was repaired'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại tiếp diễn (am/is/are + being + V3/ed).' },
      { id: 145, text: 'The winner _______ by the judges yesterday.', options: ['chosen', 'was chosen', 'is chosen', 'has chosen'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 146, text: 'The house _______ by the architect in 2010.', options: ['designed', 'was designed', 'is designed', 'has designed'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 147, text: 'The book _______ by the student yesterday.', options: ['borrowed', 'was borrowed', 'is borrowed', 'has borrowed'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 148, text: 'The cake _______ by the chef for the party.', options: ['baked', 'was baked', 'is baked', 'has baked'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 149, text: 'The car _______ by the driver carefully.', options: ['driven', 'was driven', 'is driven', 'has driven'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 150, text: 'The room _______ by the maid every morning.', options: ['cleaned', 'is cleaned', 'was cleaned', 'is cleaning'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại đơn (am/is/are + V3/ed).' },
      { id: 151, text: 'The cake _______ by my mother for my birthday.', options: ['made', 'was made', 'is made', 'has made'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 152, text: 'The window _______ by the boy yesterday.', options: ['broke', 'was broken', 'is broken', 'has broken'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 153, text: 'The homework _______ by the students now.', options: ['is doing', 'is being done', 'does', 'was done'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại tiếp diễn (am/is/are + being + V3/ed).' },
      { id: 154, text: 'The car _______ by the mechanic at the moment.', options: ['is repairing', 'is being repaired', 'repairs', 'was repaired'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại tiếp diễn (am/is/are + being + V3/ed).' },
      { id: 155, text: 'The letter _______ by the postman tomorrow.', options: ['will deliver', 'will be delivered', 'is delivered', 'was delivered'], correctAnswer: 1, explanation: 'Câu bị động ở thì Tương lai đơn (will + be + V3/ed).' },
      { id: 156, text: 'The house _______ by the fire last night.', options: ['destroyed', 'was destroyed', 'is destroyed', 'has destroyed'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 157, text: 'The bridge _______ by the engineers in 1990.', options: ['built', 'was built', 'is built', 'has built'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 158, text: 'The flowers _______ by the gardener every day.', options: ['water', 'are watered', 'is watered', 'was watered'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại đơn (am/is/are + V3/ed).' },
      { id: 159, text: 'The song _______ by the singer beautifully.', options: ['sung', 'was sung', 'is sung', 'has sung'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 160, text: 'The food _______ by the chef right now.', options: ['is cooking', 'is being cooked', 'cooks', 'was cooked'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại tiếp diễn (am/is/are + being + V3/ed).' },
      { id: 161, text: 'The story _______ by the grandmother to the children.', options: ['told', 'was told', 'is told', 'has told'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 162, text: 'The computer _______ by the technician yesterday.', options: ['fixed', 'was fixed', 'is fixed', 'has fixed'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 163, text: 'The room _______ by the staff every day.', options: ['cleans', 'is cleaned', 'was cleaned', 'is cleaning'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại đơn (am/is/are + V3/ed).' },
      { id: 164, text: 'The movie _______ by millions of people.', options: ['watched', 'is watched', 'was watched', 'has watched'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại đơn (am/is/are + V3/ed).' },
      { id: 165, text: 'The dinner _______ by the time we arrived.', options: ['prepared', 'had been prepared', 'is prepared', 'was prepared'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ hoàn thành (had + been + V3/ed).' },
      { id: 166, text: 'The report _______ by the manager next week.', options: ['will write', 'will be written', 'is written', 'was written'], correctAnswer: 1, explanation: 'Câu bị động ở thì Tương lai đơn (will + be + V3/ed).' },
      { id: 167, text: 'The keys _______ in the car.', options: ['left', 'were left', 'are left', 'have left'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 168, text: 'The problem _______ by the teacher now.', options: ['is explaining', 'is being explained', 'explains', 'was explained'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại tiếp diễn (am/is/are + being + V3/ed).' },
      { id: 169, text: 'The trees _______ by the wind last night.', options: ['blown down', 'were blown down', 'are blown down', 'have blown down'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 170, text: 'The house _______ by the family for many years.', options: ['owned', 'is owned', 'was owned', 'has been owned'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại đơn (am/is/are + V3/ed).' },
      { id: 171, text: 'The winner _______ by the judges tomorrow.', options: ['will announce', 'will be announced', 'is announced', 'was announced'], correctAnswer: 1, explanation: 'Câu bị động ở thì Tương lai đơn (will + be + V3/ed).' },
      { id: 172, text: 'The book _______ by the author in 2005.', options: ['written', 'was written', 'is written', 'has written'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 173, text: 'The cake _______ by the children now.', options: ['is eating', 'is being eaten', 'eats', 'was eaten'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại tiếp diễn (am/is/are + being + V3/ed).' },
      { id: 174, text: 'The car _______ by the driver carefully.', options: ['driven', 'was driven', 'is driven', 'has driven'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 175, text: 'The room _______ by the maid every morning.', options: ['cleaned', 'is cleaned', 'was cleaned', 'is cleaning'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại đơn (am/is/are + V3/ed).' },
      { id: 176, text: 'The cake _______ by my mother for my birthday.', options: ['made', 'was made', 'is made', 'has made'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 177, text: 'The window _______ by the boy yesterday.', options: ['broke', 'was broken', 'is broken', 'has broken'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 178, text: 'The homework _______ by the students now.', options: ['is doing', 'is being done', 'does', 'was done'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại tiếp diễn (am/is/are + being + V3/ed).' },
      { id: 179, text: 'The car _______ by the mechanic at the moment.', options: ['is repairing', 'is being repaired', 'repairs', 'was repaired'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại tiếp diễn (am/is/are + being + V3/ed).' },
      { id: 180, text: 'The letter _______ by the postman tomorrow.', options: ['will deliver', 'will be delivered', 'is delivered', 'was delivered'], correctAnswer: 1, explanation: 'Câu bị động ở thì Tương lai đơn (will + be + V3/ed).' },
      { id: 181, text: 'The house _______ by the fire last night.', options: ['destroyed', 'was destroyed', 'is destroyed', 'has destroyed'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 182, text: 'The bridge _______ by the engineers in 1990.', options: ['built', 'was built', 'is built', 'has built'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 183, text: 'The flowers _______ by the gardener every day.', options: ['water', 'are watered', 'is watered', 'was watered'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại đơn (am/is/are + V3/ed).' },
      { id: 184, text: 'The song _______ by the singer beautifully.', options: ['sung', 'was sung', 'is sung', 'has sung'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 185, text: 'The food _______ by the chef right now.', options: ['is cooking', 'is being cooked', 'cooks', 'was cooked'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại tiếp diễn (am/is/are + being + V3/ed).' },
      { id: 186, text: 'The story _______ by the grandmother to the children.', options: ['told', 'was told', 'is told', 'has told'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 187, text: 'The computer _______ by the technician yesterday.', options: ['fixed', 'was fixed', 'is fixed', 'has fixed'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 188, text: 'The room _______ by the staff every day.', options: ['cleans', 'is cleaned', 'was cleaned', 'is cleaning'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại đơn (am/is/are + V3/ed).' },
      { id: 189, text: 'The movie _______ by millions of people.', options: ['watched', 'is watched', 'was watched', 'has watched'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại đơn (am/is/are + V3/ed).' },
      { id: 190, text: 'The dinner _______ by the time we arrived.', options: ['prepared', 'had been prepared', 'is prepared', 'was prepared'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ hoàn thành (had + been + V3/ed).' },
      { id: 191, text: 'The report _______ by the manager next week.', options: ['will write', 'will be written', 'is written', 'was written'], correctAnswer: 1, explanation: 'Câu bị động ở thì Tương lai đơn (will + be + V3/ed).' },
      { id: 192, text: 'The keys _______ in the car.', options: ['left', 'were left', 'are left', 'have left'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 193, text: 'The problem _______ by the teacher now.', options: ['is explaining', 'is being explained', 'explains', 'was explained'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại tiếp diễn (am/is/are + being + V3/ed).' },
      { id: 194, text: 'The trees _______ by the wind last night.', options: ['blown down', 'were blown down', 'are blown down', 'have blown down'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 195, text: 'The house _______ by the family for many years.', options: ['owned', 'is owned', 'was owned', 'has been owned'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại đơn (am/is/are + V3/ed).' },
      { id: 196, text: 'The winner _______ by the judges tomorrow.', options: ['will announce', 'will be announced', 'is announced', 'was announced'], correctAnswer: 1, explanation: 'Câu bị động ở thì Tương lai đơn (will + be + V3/ed).' },
      { id: 197, text: 'The book _______ by the author in 2005.', options: ['written', 'was written', 'is written', 'has written'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 198, text: 'The cake _______ by the children now.', options: ['is eating', 'is being eaten', 'eats', 'was eaten'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại tiếp diễn (am/is/are + being + V3/ed).' },
      { id: 199, text: 'The car _______ by the driver carefully.', options: ['driven', 'was driven', 'is driven', 'has driven'], correctAnswer: 1, explanation: 'Câu bị động ở thì Quá khứ đơn (was/were + V3/ed).' },
      { id: 200, text: 'The room _______ by the maid every morning.', options: ['cleaned', 'is cleaned', 'was cleaned', 'is cleaning'], correctAnswer: 1, explanation: 'Câu bị động ở thì Hiện tại đơn (am/is/are + V3/ed).' },
    ]
  },
  {
    id: 'reported-speech',
    title: 'Reported speech',
    theory: {
      title: 'Reported Speech (Câu gián tiếp)',
      rules: [
        '1. Lùi thì: Hiện tại -> Quá khứ, Quá khứ -> Quá khứ hoàn thành, Will -> Would, Can -> Could, Must -> Had to.',
        '2. Đổi đại từ: I -> he/she, we -> they, my -> his/her, me -> him/her, us -> them.',
        '3. Đổi trạng ngữ: now -> then, today -> that day, tomorrow -> the next day, yesterday -> the day before, here -> there, this -> that.',
        '4. Câu hỏi Yes/No: S + asked + if/whether + S + V (lùi thì). (Bỏ trợ động từ do/does/did).',
        '5. Câu hỏi Wh-: S + asked + Wh-word + S + V (lùi thì).',
        '6. Câu mệnh lệnh: S + told/asked + O + (not) to + V-inf.',
        '7. Động từ tường thuật khác: suggest + V-ing, offer + to V, promise + to V, remind + O + to V.'
      ],
      examples: [
        '"I will go tomorrow," he said. -> He said he would go the next day.',
        '"Do you like music?" she asked. -> She asked me if I liked music.',
        '"Where are you going?" they asked. -> They asked me where I was going.',
        '"Please sit down," the teacher said. -> The teacher asked us to sit down.',
        '"Let\'s go to the zoo," he suggested. -> He suggested going to the zoo.'
      ],
      tip: 'Cạm bẫy: Trong câu hỏi gián tiếp, tuyệt đối KHÔNG đảo trợ động từ lên trước chủ ngữ. (Ví dụ: She asked where I was going - ĐÚNG; She asked where was I going - SAI).'
    },
    questions: [
      {
        id: 1,
        text: 'He said that he ______ a new car the following week.',
        options: ['buys', 'bought', 'will buy', 'would buy'],
        correctAnswer: 3
      },
      {
        id: 2,
        text: 'She told me that she ______ very tired.',
        options: ['is', 'was', 'has been', 'will be'],
        correctAnswer: 1
      },
      {
        id: 3,
        text: 'They said they ______ to the beach the day before.',
        options: ['go', 'went', 'had gone', 'have gone'],
        correctAnswer: 2
      },
      {
        id: 4,
        text: 'He asked me where I ______ from.',
        options: ['come', 'came', 'have come', 'am coming'],
        correctAnswer: 1
      },
      {
        id: 5,
        text: 'She asked him ______ he liked coffee.',
        options: ['that', 'if', 'what', 'which'],
        correctAnswer: 1
      },
      {
        id: 6,
        text: 'My mother told me ______ late.',
        options: ['not stay up', 'not to stay up', 'don\'t stay up', 'to not stay up'],
        correctAnswer: 1
      },
      {
        id: 7,
        text: 'He said he ______ his homework then.',
        options: ['is doing', 'was doing', 'did', 'has done'],
        correctAnswer: 1
      },
      {
        id: 8,
        text: 'She said she ______ there for two days.',
        options: ['is', 'was', 'had been', 'has been'],
        correctAnswer: 2
      },
      {
        id: 9,
        text: 'They asked us ______ we were going.',
        options: ['where', 'when', 'why', 'how'],
        correctAnswer: 0
      },
      {
        id: 10,
        text: 'He said he ______ help me with my project.',
        options: ['will', 'would', 'can', 'may'],
        correctAnswer: 1
      },
      {
        id: 11,
        text: 'She asked me where I _______.',
        options: ['live', 'lived', 'am living', 'will live'],
        correctAnswer: 1
      },
      {
        id: 12,
        text: 'They told us that they _______ the film before.',
        options: ['see', 'saw', 'have seen', 'had seen'],
        correctAnswer: 3
      },
      {
        id: 13,
        text: 'He asked me if I _______ help him.',
        options: ['can', 'could', 'will', 'may'],
        correctAnswer: 1
      },
      {
        id: 14,
        text: 'She said that she _______ busy then.',
        options: ['is', 'was', 'will be', 'has been'],
        correctAnswer: 1
      },
      {
        id: 15,
        text: 'He told me _______ the door.',
        options: ['close', 'to close', 'closing', 'closed'],
        correctAnswer: 1
      },
      {
        id: 16,
        text: 'She asked me what I _______ doing.',
        options: ['am', 'was', 'were', 'will be'],
        correctAnswer: 1
      },
      {
        id: 17,
        text: 'They said that they _______ for two hours.',
        options: ['wait', 'waited', 'have waited', 'had waited'],
        correctAnswer: 3
      },
      {
        id: 18,
        text: 'He asked her where she _______ the next day.',
        options: ['goes', 'will go', 'would go', 'is going'],
        correctAnswer: 2
      },
      {
        id: 19,
        text: 'She told him _______ late.',
        options: ['not be', 'not to be', 'to not be', 'don\'t be'],
        correctAnswer: 1
      },
      {
        id: 20,
        text: 'He said that he _______ his keys.',
        options: ['loses', 'lost', 'has lost', 'had lost'],
        correctAnswer: 3
      },
      {
        id: 21,
        text: 'She asked me if I _______ like coffee.',
        options: ['do', 'did', 'will', 'would'],
        correctAnswer: 1
      },
      {
        id: 22,
        text: 'They told me that they _______ to London twice.',
        options: ['are', 'were', 'have been', 'had been'],
        correctAnswer: 3
      },
      {
        id: 23,
        text: 'He said that he _______ the answer.',
        options: ['knows', 'knew', 'will know', 'has known'],
        correctAnswer: 1
      },
      {
        id: 24,
        text: 'She asked me how old I _______.',
        options: ['am', 'was', 'were', 'will be'],
        correctAnswer: 1
      },
      {
        id: 25,
        text: 'He told me that he _______ me later.',
        options: ['calls', 'will call', 'would call', 'called'],
        correctAnswer: 2
      },
      { id: 26, text: 'She said that she _______ busy.', options: ['is', 'was', 'will be', 'has been'], correctAnswer: 1 },
      { id: 27, text: 'They said that they _______ their homework.', options: ['finish', 'finished', 'had finished', 'have finished'], correctAnswer: 2 },
      { id: 28, text: 'He asked me where I _______ from.', options: ['am', 'was', 'will be', 'has been'], correctAnswer: 1 },
      { id: 29, text: 'She said that she _______ a new car.', options: ['buys', 'bought', 'had bought', 'is buying'], correctAnswer: 2 },
      { id: 30, text: 'They said that they _______ to London.', options: ['go', 'went', 'had gone', 'have gone'], correctAnswer: 2 },
      { id: 31, text: 'He asked me if I _______ English.', options: ['speak', 'spoke', 'will speak', 'am speaking'], correctAnswer: 1 },
      { id: 32, text: 'She said that she _______ her keys.', options: ['loses', 'lost', 'had lost', 'has lost'], correctAnswer: 2 },
      { id: 33, text: 'They said that they _______ happy.', options: ['are', 'were', 'will be', 'have been'], correctAnswer: 1 },
      { id: 34, text: 'He asked me what I _______ doing.', options: ['am', 'was', 'will be', 'have been'], correctAnswer: 1 },
      { id: 35, text: 'She said that she _______ to bed early.', options: ['goes', 'went', 'had gone', 'is going'], correctAnswer: 2 },
      { id: 36, text: 'They said that they _______ the movie.', options: ['see', 'saw', 'had seen', 'have seen'], correctAnswer: 2 },
      { id: 37, text: 'He asked me if I _______ help him.', options: ['can', 'could', 'will', 'may'], correctAnswer: 1 },
      { id: 38, text: 'She said that she _______ a letter.', options: ['writes', 'wrote', 'had written', 'is writing'], correctAnswer: 2 },
      { id: 39, text: 'They said that they _______ their work.', options: ['do', 'did', 'had done', 'have done'], correctAnswer: 2 },
      { id: 40, text: 'He asked me where I _______ going.', options: ['am', 'was', 'will be', 'have been'], correctAnswer: 1 },
      { id: 41, text: 'She said that she _______ a new dress.', options: ['buys', 'bought', 'had bought', 'is buying'], correctAnswer: 2 },
      { id: 42, text: 'They said that they _______ to the beach.', options: ['go', 'went', 'had gone', 'have gone'], correctAnswer: 2 },
      { id: 43, text: 'He asked me if I _______ swim.', options: ['can', 'could', 'will', 'may'], correctAnswer: 1 },
      { id: 44, text: 'She said that she _______ her dinner.', options: ['eats', 'ate', 'had eaten', 'has eaten'], correctAnswer: 2 },
      { id: 45, text: 'They said that they _______ the news.', options: ['know', 'knew', 'had known', 'have known'], correctAnswer: 2 },
      { id: 46, text: 'He asked me what I _______ seen.', options: ['have', 'had', 'will have', 'am having'], correctAnswer: 1 },
      { id: 47, text: 'She said that she _______ to the cinema.', options: ['goes', 'went', 'had gone', 'is going'], correctAnswer: 2 },
      { id: 48, text: 'They said that they _______ their keys.', options: ['lose', 'lost', 'had lost', 'has lost'], correctAnswer: 2 },
      { id: 49, text: 'He asked me if I _______ come.', options: ['will', 'would', 'can', 'may'], correctAnswer: 1 },
      { id: 50, text: 'They said that they _______ happy.', options: ['are', 'were', 'will be', 'has been'], correctAnswer: 1 },
      { id: 51, text: 'He asked me where I _______ the previous night.', options: ['go', 'went', 'had gone', 'have gone'], correctAnswer: 2, explanation: 'Câu gián tiếp: lùi thì từ Quá khứ đơn sang Quá khứ hoàn thành (had gone).' },
      { id: 52, text: 'She said that she _______ a new car the following month.', options: ['buys', 'bought', 'would buy', 'will buy'], correctAnswer: 2, explanation: 'Câu gián tiếp: lùi thì từ "will buy" sang "would buy".' },
      { id: 53, text: 'They told us that they _______ for two hours.', options: ['wait', 'waited', 'had been waiting', 'have waited'], correctAnswer: 2, explanation: 'Câu gián tiếp: lùi thì sang Quá khứ hoàn thành tiếp diễn.' },
      { id: 54, text: 'He asked her if she _______ help him.', options: ['can', 'could', 'will', 'may'], correctAnswer: 1, explanation: 'Câu gián tiếp: lùi thì từ "can" sang "could".' },
      { id: 55, text: 'She asked me what I _______ doing then.', options: ['am', 'was', 'were', 'will be'], correctAnswer: 1, explanation: 'Câu gián tiếp: lùi thì từ Hiện tại tiếp diễn sang Quá khứ tiếp diễn.' },
      { id: 56, text: 'He said that he _______ his keys.', options: ['loses', 'lost', 'had lost', 'has lost'], correctAnswer: 2, explanation: 'Câu gián tiếp: lùi thì sang Quá khứ hoàn thành.' },
      { id: 57, text: 'They said that they _______ to London twice.', options: ['are', 'were', 'have been', 'had been'], correctAnswer: 3, explanation: 'Câu gián tiếp: lùi thì từ Hiện tại hoàn thành sang Quá khứ hoàn thành.' },
      { id: 58, text: 'She asked him _______ he liked coffee.', options: ['that', 'if', 'what', 'which'], correctAnswer: 1, explanation: 'Câu hỏi Yes/No trong câu gián tiếp dùng "if" hoặc "whether".' },
      { id: 59, text: 'My mother told me _______ late.', options: ['not stay up', 'not to stay up', 'don\'t stay up', 'to not stay up'], correctAnswer: 1, explanation: 'Câu mệnh lệnh gián tiếp: told + O + (not) to V.' },
      { id: 60, text: 'He said he _______ his homework then.', options: ['is doing', 'was doing', 'did', 'has done'], correctAnswer: 1, explanation: 'Lùi thì từ Hiện tại tiếp diễn sang Quá khứ tiếp diễn.' },
      { id: 61, text: 'She said she _______ there for two days.', options: ['is', 'was', 'had been', 'has been'], correctAnswer: 2, explanation: 'Lùi thì sang Quá khứ hoàn thành.' },
      { id: 62, text: 'They asked us _______ we were going.', options: ['where', 'when', 'why', 'how'], correctAnswer: 0, explanation: 'Câu hỏi Wh- trong câu gián tiếp.' },
      { id: 63, text: 'He said he _______ help me with my project.', options: ['will', 'would', 'can', 'may'], correctAnswer: 1, explanation: 'Lùi thì từ "will" sang "would".' },
      { id: 64, text: 'She asked me where I _______.', options: ['live', 'lived', 'am living', 'will live'], correctAnswer: 1, explanation: 'Lùi thì từ Hiện tại đơn sang Quá khứ đơn.' },
      { id: 65, text: 'They told us that they _______ the film before.', options: ['see', 'saw', 'have seen', 'had seen'], correctAnswer: 3, explanation: 'Lùi thì sang Quá khứ hoàn thành.' },
      { id: 66, text: 'He asked me if I _______ help him.', options: ['can', 'could', 'will', 'may'], correctAnswer: 1, explanation: 'Lùi thì từ "can" sang "could".' },
      { id: 67, text: 'She said that she _______ busy then.', options: ['is', 'was', 'will be', 'has been'], correctAnswer: 1, explanation: 'Lùi thì từ "is" sang "was".' },
      { id: 68, text: 'He told me _______ the door.', options: ['close', 'to close', 'closing', 'closed'], correctAnswer: 1, explanation: 'Câu mệnh lệnh gián tiếp.' },
      { id: 69, text: 'She asked me what I _______ doing.', options: ['am', 'was', 'were', 'will be'], correctAnswer: 1, explanation: 'Lùi thì sang Quá khứ tiếp diễn.' },
      { id: 70, text: 'They said that they _______ for two hours.', options: ['wait', 'waited', 'have waited', 'had waited'], correctAnswer: 3, explanation: 'Lùi thì sang Quá khứ hoàn thành.' },
      { id: 71, text: 'He asked her where she _______ the next day.', options: ['goes', 'will go', 'would go', 'is going'], correctAnswer: 2, explanation: 'Lùi thì từ "will" sang "would".' },
      { id: 72, text: 'She told him _______ late.', options: ['not be', 'not to be', 'to not be', 'don\'t be'], correctAnswer: 1, explanation: 'Câu mệnh lệnh gián tiếp.' },
      { id: 73, text: 'He said that he _______ his keys.', options: ['loses', 'lost', 'has lost', 'had lost'], correctAnswer: 3, explanation: 'Lùi thì sang Quá khứ hoàn thành.' },
      { id: 74, text: 'She asked me if I _______ like coffee.', options: ['do', 'did', 'will', 'would'], correctAnswer: 1, explanation: 'Lùi thì sang Quá khứ đơn.' },
      { id: 75, text: 'They told me that they _______ to London twice.', options: ['are', 'were', 'have been', 'had been'], correctAnswer: 3, explanation: 'Lùi thì sang Quá khứ hoàn thành.' },
      { id: 76, text: 'He said that he _______ the answer.', options: ['knows', 'knew', 'will know', 'has known'], correctAnswer: 1, explanation: 'Lùi thì sang Quá khứ đơn.' },
      { id: 77, text: 'She asked me how old I _______.', options: ['am', 'was', 'were', 'will be'], correctAnswer: 1, explanation: 'Lùi thì sang Quá khứ đơn.' },
      { id: 78, text: 'He told me that he _______ me later.', options: ['calls', 'will call', 'would call', 'called'], correctAnswer: 2, explanation: 'Lùi thì sang "would".' },
      { id: 79, text: 'She said that she _______ busy.', options: ['is', 'was', 'will be', 'has been'], correctAnswer: 1, explanation: 'Lùi thì sang "was".' },
      { id: 80, text: 'They said that they _______ their homework.', options: ['finish', 'finished', 'had finished', 'have finished'], correctAnswer: 2, explanation: 'Lùi thì sang Quá khứ hoàn thành.' },
      { id: 81, text: 'He asked me where I _______ from.', options: ['am', 'was', 'will be', 'has been'], correctAnswer: 1, explanation: 'Lùi thì sang "was".' },
      { id: 82, text: 'She said that she _______ a new car.', options: ['buys', 'bought', 'had bought', 'is buying'], correctAnswer: 2, explanation: 'Lùi thì sang Quá khứ hoàn thành.' },
      { id: 83, text: 'They said that they _______ to London.', options: ['go', 'went', 'had gone', 'have gone'], correctAnswer: 2, explanation: 'Lùi thì sang Quá khứ hoàn thành.' },
      { id: 84, text: 'He asked me if I _______ English.', options: ['speak', 'spoke', 'will speak', 'am speaking'], correctAnswer: 1, explanation: 'Lùi thì sang Quá khứ đơn.' },
      { id: 85, text: 'She said that she _______ her keys.', options: ['loses', 'lost', 'had lost', 'has lost'], correctAnswer: 2, explanation: 'Lùi thì sang Quá khứ hoàn thành.' },
      { id: 86, text: 'They said that they _______ happy.', options: ['are', 'were', 'will be', 'have been'], correctAnswer: 1, explanation: 'Lùi thì sang Quá khứ đơn.' },
      { id: 87, text: 'He asked me what I _______ doing.', options: ['am', 'was', 'will be', 'have been'], correctAnswer: 1, explanation: 'Lùi thì sang Quá khứ tiếp diễn.' },
      { id: 88, text: 'She said that she _______ to bed early.', options: ['goes', 'went', 'had gone', 'is going'], correctAnswer: 2, explanation: 'Lùi thì sang Quá khứ hoàn thành.' },
      { id: 89, text: 'They said that they _______ the movie.', options: ['see', 'saw', 'had seen', 'have seen'], correctAnswer: 2, explanation: 'Lùi thì sang Quá khứ hoàn thành.' },
      { id: 90, text: 'He asked me if I _______ help him.', options: ['can', 'could', 'will', 'may'], correctAnswer: 1, explanation: 'Lùi thì sang "could".' },
      { id: 91, text: 'She said that she _______ a letter.', options: ['writes', 'wrote', 'had written', 'is writing'], correctAnswer: 2, explanation: 'Lùi thì sang Quá khứ hoàn thành.' },
      { id: 92, text: 'They said that they _______ their work.', options: ['do', 'did', 'had done', 'have done'], correctAnswer: 2, explanation: 'Lùi thì sang Quá khứ hoàn thành.' },
      { id: 93, text: 'He asked me where I _______ going.', options: ['am', 'was', 'will be', 'have been'], correctAnswer: 1, explanation: 'Lùi thì sang Quá khứ tiếp diễn.' },
      { id: 94, text: 'She said that she _______ a new dress.', options: ['buys', 'bought', 'had bought', 'is buying'], correctAnswer: 2, explanation: 'Lùi thì sang Quá khứ hoàn thành.' },
      { id: 95, text: 'They said that they _______ to the beach.', options: ['go', 'went', 'had gone', 'have gone'], correctAnswer: 2, explanation: 'Lùi thì sang Quá khứ hoàn thành.' },
      { id: 96, text: 'He asked me if I _______ swim.', options: ['can', 'could', 'will', 'may'], correctAnswer: 1, explanation: 'Lùi thì sang "could".' },
      { id: 97, text: 'She said that she _______ her dinner.', options: ['eats', 'ate', 'had eaten', 'has eaten'], correctAnswer: 2, explanation: 'Lùi thì sang Quá khứ hoàn thành.' },
      { id: 98, text: 'They said that they _______ the news.', options: ['know', 'knew', 'had known', 'have known'], correctAnswer: 2, explanation: 'Lùi thì sang Quá khứ hoàn thành.' },
      { id: 99, text: 'He asked me what I _______ seen.', options: ['have', 'had', 'will have', 'am having'], correctAnswer: 1, explanation: 'Lùi thì sang Quá khứ hoàn thành.' },
      { id: 100, text: 'She said that she _______ happy.', options: ['is', 'was', 'will be', 'has been'], correctAnswer: 1, explanation: 'Lùi thì sang Quá khứ đơn.' },
      { id: 101, text: 'He said, "I am reading a book." -> He said that he _______ a book.', options: ['is reading', 'was reading', 'read', 'has read'], correctAnswer: 1, explanation: 'Hiện tại tiếp diễn lùi sang Quá khứ tiếp diễn.' },
      { id: 102, text: 'She said, "I will go to Paris." -> She said that she _______ to Paris.', options: ['will go', 'would go', 'went', 'goes'], correctAnswer: 1, explanation: '"Will" lùi sang "would".' },
      { id: 103, text: 'They said, "We have finished our work." -> They said that they _______ their work.', options: ['finish', 'finished', 'had finished', 'have finished'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành lùi sang Quá khứ hoàn thành.' },
      { id: 104, text: 'He said, "I saw her yesterday." -> He said that he _______ her the day before.', options: ['saw', 'had seen', 'sees', 'has seen'], correctAnswer: 1, explanation: 'Quá khứ đơn lùi sang Quá khứ hoàn thành.' },
      { id: 105, text: 'She said, "I can swim." -> She said that she _______ swim.', options: ['can', 'could', 'will', 'shall'], correctAnswer: 1, explanation: '"Can" lùi sang "could".' },
      { id: 106, text: 'He said, "I must go now." -> He said that he _______ go then.', options: ['must', 'had to', 'will have to', 'should'], correctAnswer: 1, explanation: '"Must" lùi sang "had to".' },
      { id: 107, text: 'They said, "We are playing football." -> They said that they _______ football.', options: ['are playing', 'were playing', 'played', 'have played'], correctAnswer: 1, explanation: 'Hiện tại tiếp diễn lùi sang Quá khứ tiếp diễn.' },
      { id: 108, text: 'She said, "I have been here for an hour." -> She said that she _______ there for an hour.', options: ['is', 'was', 'had been', 'has been'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành lùi sang Quá khứ hoàn thành.' },
      { id: 109, text: 'He said, "I will call you tomorrow." -> He said that he _______ me the next day.', options: ['will call', 'would call', 'called', 'calls'], correctAnswer: 1, explanation: '"Will" lùi sang "would".' },
      { id: 110, text: 'They said, "We went to the cinema last night." -> They said that they _______ to the cinema the night before.', options: ['go', 'went', 'had gone', 'have gone'], correctAnswer: 2, explanation: 'Quá khứ đơn lùi sang Quá khứ hoàn thành.' },
      { id: 111, text: 'She said, "I am happy." -> She said that she _______ happy.', options: ['is', 'was', 'will be', 'has been'], correctAnswer: 1, explanation: 'Hiện tại đơn lùi sang Quá khứ đơn.' },
      { id: 112, text: 'He said, "I have a new car." -> He said that he _______ a new car.', options: ['has', 'had', 'will have', 'is having'], correctAnswer: 1, explanation: 'Hiện tại đơn lùi sang Quá khứ đơn.' },
      { id: 113, text: 'They said, "We are going to the beach." -> They said that they _______ to the beach.', options: ['are going', 'were going', 'went', 'have gone'], correctAnswer: 1, explanation: 'Hiện tại tiếp diễn lùi sang Quá khứ tiếp diễn.' },
      { id: 114, text: 'She said, "I will help you." -> She said that she _______ help me.', options: ['will', 'would', 'shall', 'should'], correctAnswer: 1, explanation: '"Will" lùi sang "would".' },
      { id: 115, text: 'He said, "I have finished my homework." -> He said that he _______ his homework.', options: ['finish', 'finished', 'had finished', 'have finished'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành lùi sang Quá khứ hoàn thành.' },
      { id: 116, text: 'They said, "We saw a movie yesterday." -> They said that they _______ a movie the day before.', options: ['see', 'saw', 'had seen', 'have seen'], correctAnswer: 2, explanation: 'Quá khứ đơn lùi sang Quá khứ hoàn thành.' },
      { id: 117, text: 'She said, "I can speak English." -> She said that she _______ speak English.', options: ['can', 'could', 'will', 'shall'], correctAnswer: 1, explanation: '"Can" lùi sang "could".' },
      { id: 118, text: 'He said, "I must leave now." -> He said that he _______ leave then.', options: ['must', 'had to', 'will have to', 'should'], correctAnswer: 1, explanation: '"Must" lùi sang "had to".' },
      { id: 119, text: 'They said, "We are studying English." -> They said that they _______ English.', options: ['are studying', 'were studying', 'studied', 'have studied'], correctAnswer: 1, explanation: 'Hiện tại tiếp diễn lùi sang Quá khứ tiếp diễn.' },
      { id: 120, text: 'She said, "I have been to London." -> She said that she _______ to London.', options: ['is', 'was', 'had been', 'has been'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành lùi sang Quá khứ hoàn thành.' },
      { id: 121, text: 'He said, "I will call you." -> He said that he _______ call me.', options: ['will', 'would', 'shall', 'should'], correctAnswer: 1, explanation: '"Will" lùi sang "would".' },
      { id: 122, text: 'They said, "We went to the park." -> They said that they _______ to the park.', options: ['go', 'went', 'had gone', 'have gone'], correctAnswer: 2, explanation: 'Quá khứ đơn lùi sang Quá khứ hoàn thành.' },
      { id: 123, text: 'She said, "I am tired." -> She said that she _______ tired.', options: ['is', 'was', 'will be', 'has been'], correctAnswer: 1, explanation: 'Hiện tại đơn lùi sang Quá khứ đơn.' },
      { id: 124, text: 'He said, "I have a big house." -> He said that he _______ a big house.', options: ['has', 'had', 'will have', 'is having'], correctAnswer: 1, explanation: 'Hiện tại đơn lùi sang Quá khứ đơn.' },
      { id: 125, text: 'They said, "We are having dinner." -> They said that they _______ dinner.', options: ['are having', 'were having', 'had', 'have had'], correctAnswer: 1, explanation: 'Hiện tại tiếp diễn lùi sang Quá khứ tiếp diễn.' },
      { id: 126, text: 'She said, "I will be there." -> She said that she _______ be there.', options: ['will', 'would', 'shall', 'should'], correctAnswer: 1, explanation: '"Will" lùi sang "would".' },
      { id: 127, text: 'He said, "I have done my best." -> He said that he _______ his best.', options: ['do', 'did', 'had done', 'has done'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành lùi sang Quá khứ hoàn thành.' },
      { id: 128, text: 'They said, "We saw her last week." -> They said that they _______ her the week before.', options: ['see', 'saw', 'had seen', 'have seen'], correctAnswer: 2, explanation: 'Quá khứ đơn lùi sang Quá khứ hoàn thành.' },
      { id: 129, text: 'She said, "I can do it." -> She said that she _______ do it.', options: ['can', 'could', 'will', 'shall'], correctAnswer: 1, explanation: '"Can" lùi sang "could".' },
      { id: 130, text: 'He said, "I must work hard." -> He said that he _______ work hard.', options: ['must', 'had to', 'will have to', 'should'], correctAnswer: 1, explanation: '"Must" lùi sang "had to".' },
      { id: 131, text: 'They said, "We are working on a project." -> They said that they _______ on a project.', options: ['are working', 'were working', 'worked', 'have worked'], correctAnswer: 1, explanation: 'Hiện tại tiếp diễn lùi sang Quá khứ tiếp diễn.' },
      { id: 132, text: 'She said, "I have seen that movie." -> She said that she _______ that movie.', options: ['see', 'saw', 'had seen', 'have seen'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành lùi sang Quá khứ hoàn thành.' },
      { id: 133, text: 'He said, "I will tell you the truth." -> He said that he _______ tell me the truth.', options: ['will', 'would', 'shall', 'should'], correctAnswer: 1, explanation: '"Will" lùi sang "would".' },
      { id: 134, text: 'They said, "We went to the beach yesterday." -> They said that they _______ to the beach the day before.', options: ['go', 'went', 'had gone', 'have gone'], correctAnswer: 2, explanation: 'Quá khứ đơn lùi sang Quá khứ hoàn thành.' },
      { id: 135, text: 'She said, "I am busy." -> She said that she _______ busy.', options: ['is', 'was', 'will be', 'has been'], correctAnswer: 1, explanation: 'Hiện tại đơn lùi sang Quá khứ đơn.' },
      { id: 136, text: 'He said, "I have a lot of work." -> He said that he _______ a lot of work.', options: ['has', 'had', 'will have', 'is having'], correctAnswer: 1, explanation: 'Hiện tại đơn lùi sang Quá khứ đơn.' },
      { id: 137, text: 'They said, "We are playing a game." -> They said that they _______ a game.', options: ['are playing', 'were playing', 'played', 'have played'], correctAnswer: 1, explanation: 'Hiện tại tiếp diễn lùi sang Quá khứ tiếp diễn.' },
      { id: 138, text: 'She said, "I will help her." -> She said that she _______ help her.', options: ['will', 'would', 'shall', 'should'], correctAnswer: 1, explanation: '"Will" lùi sang "would".' },
      { id: 139, text: 'He said, "I have finished the report." -> He said that he _______ the report.', options: ['finish', 'finished', 'had finished', 'have finished'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành lùi sang Quá khứ hoàn thành.' },
      { id: 140, text: 'They said, "We saw him last night." -> They said that they _______ him the night before.', options: ['see', 'saw', 'had seen', 'have seen'], correctAnswer: 2, explanation: 'Quá khứ đơn lùi sang Quá khứ hoàn thành.' },
      { id: 141, text: 'She said, "I can swim well." -> She said that she _______ swim well.', options: ['can', 'could', 'will', 'shall'], correctAnswer: 1, explanation: '"Can" lùi sang "could".' },
      { id: 142, text: 'He said, "I must go to the doctor." -> He said that he _______ go to the doctor.', options: ['must', 'had to', 'will have to', 'should'], correctAnswer: 1, explanation: '"Must" lùi sang "had to".' },
      { id: 143, text: 'They said, "We are studying for the test." -> They said that they _______ for the test.', options: ['are studying', 'were studying', 'studied', 'have studied'], correctAnswer: 1, explanation: 'Hiện tại tiếp diễn lùi sang Quá khứ tiếp diễn.' },
      { id: 144, text: 'She said, "I have been to Paris." -> She said that she _______ to Paris.', options: ['is', 'was', 'had been', 'has been'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành lùi sang Quá khứ hoàn thành.' },
      { id: 145, text: 'He said, "I will call her tomorrow." -> He said that he _______ call her the next day.', options: ['will', 'would', 'shall', 'should'], correctAnswer: 1, explanation: '"Will" lùi sang "would".' },
      { id: 146, text: 'They said, "We went to the cinema." -> They said that they _______ to the cinema.', options: ['go', 'went', 'had gone', 'have gone'], correctAnswer: 2, explanation: 'Quá khứ đơn lùi sang Quá khứ hoàn thành.' },
      { id: 147, text: 'She said, "I am hungry." -> She said that she _______ hungry.', options: ['is', 'was', 'will be', 'has been'], correctAnswer: 1, explanation: 'Hiện tại đơn lùi sang Quá khứ đơn.' },
      { id: 148, text: 'He said, "I have a new job." -> He said that he _______ a new job.', options: ['has', 'had', 'will have', 'is having'], correctAnswer: 1, explanation: 'Hiện tại đơn lùi sang Quá khứ đơn.' },
      { id: 149, text: 'They said, "We are going to the party." -> They said that they _______ to the party.', options: ['are going', 'were going', 'went', 'have gone'], correctAnswer: 1, explanation: 'Hiện tại tiếp diễn lùi sang Quá khứ tiếp diễn.' },
      { id: 150, text: 'She said, "I will be there on time." -> She said that she _______ be there on time.', options: ['will', 'would', 'shall', 'should'], correctAnswer: 1, explanation: '"Will" lùi sang "would".' },
      { id: 151, text: 'He said, "I have seen this movie." -> He said that he _______ that movie.', options: ['has seen', 'had seen', 'saw', 'sees'], correctAnswer: 1, explanation: 'Hiện tại hoàn thành lùi sang Quá khứ hoàn thành.' },
      { id: 152, text: 'They said, "We are working hard." -> They said that they _______ hard.', options: ['are working', 'were working', 'worked', 'have worked'], correctAnswer: 1, explanation: 'Hiện tại tiếp diễn lùi sang Quá khứ tiếp diễn.' },
      { id: 153, text: 'She said, "I will go to the market." -> She said that she _______ to the market.', options: ['will go', 'would go', 'goes', 'went'], correctAnswer: 1, explanation: '"Will" lùi sang "would".' },
      { id: 154, text: 'He said, "I have finished my homework." -> He said that he _______ his homework.', options: ['finish', 'finished', 'had finished', 'have finished'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành lùi sang Quá khứ hoàn thành.' },
      { id: 155, text: 'They said, "We saw him yesterday." -> They said that they _______ him the day before.', options: ['see', 'saw', 'had seen', 'have seen'], correctAnswer: 2, explanation: 'Quá khứ đơn lùi sang Quá khứ hoàn thành.' },
      { id: 156, text: 'She said, "I can speak English." -> She said that she _______ speak English.', options: ['can', 'could', 'will', 'shall'], correctAnswer: 1, explanation: '"Can" lùi sang "could".' },
      { id: 157, text: 'He said, "I must leave now." -> He said that he _______ leave then.', options: ['must', 'had to', 'will have to', 'should'], correctAnswer: 1, explanation: '"Must" lùi sang "had to".' },
      { id: 158, text: 'They said, "We are studying for the exam." -> They said that they _______ for the exam.', options: ['are studying', 'were studying', 'studied', 'have studied'], correctAnswer: 1, explanation: 'Hiện tại tiếp diễn lùi sang Quá khứ tiếp diễn.' },
      { id: 159, text: 'She said, "I have been to London." -> She said that she _______ to London.', options: ['is', 'was', 'had been', 'has been'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành lùi sang Quá khứ hoàn thành.' },
      { id: 160, text: 'He said, "I will call you tomorrow." -> He said that he _______ call me the next day.', options: ['will', 'would', 'shall', 'should'], correctAnswer: 1, explanation: '"Will" lùi sang "would".' },
      { id: 161, text: 'They said, "We went to the park." -> They said that they _______ to the park.', options: ['go', 'went', 'had gone', 'have gone'], correctAnswer: 2, explanation: 'Quá khứ đơn lùi sang Quá khứ hoàn thành.' },
      { id: 162, text: 'She said, "I am happy." -> She said that she _______ happy.', options: ['is', 'was', 'will be', 'has been'], correctAnswer: 1, explanation: 'Hiện tại đơn lùi sang Quá khứ đơn.' },
      { id: 163, text: 'He said, "I have a new car." -> He said that he _______ a new car.', options: ['has', 'had', 'will have', 'is having'], correctAnswer: 1, explanation: 'Hiện tại đơn lùi sang Quá khứ đơn.' },
      { id: 164, text: 'They said, "We are going to the cinema." -> They said that they _______ to the cinema.', options: ['are going', 'were going', 'went', 'have gone'], correctAnswer: 1, explanation: 'Hiện tại tiếp diễn lùi sang Quá khứ tiếp diễn.' },
      { id: 165, text: 'She said, "I will be there at 8." -> She said that she _______ be there at 8.', options: ['will', 'would', 'shall', 'should'], correctAnswer: 1, explanation: '"Will" lùi sang "would".' },
      { id: 166, text: 'He said, "I have seen this film." -> He said that he _______ that film.', options: ['has seen', 'had seen', 'saw', 'sees'], correctAnswer: 1, explanation: 'Hiện tại hoàn thành lùi sang Quá khứ hoàn thành.' },
      { id: 167, text: 'They said, "We are working hard." -> They said that they _______ hard.', options: ['are working', 'were working', 'worked', 'have worked'], correctAnswer: 1, explanation: 'Hiện tại tiếp diễn lùi sang Quá khứ tiếp diễn.' },
      { id: 168, text: 'She said, "I will go to the market." -> She said that she _______ to the market.', options: ['will go', 'would go', 'goes', 'went'], correctAnswer: 1, explanation: '"Will" lùi sang "would".' },
      { id: 169, text: 'He said, "I have finished my homework." -> He said that he _______ his homework.', options: ['finish', 'finished', 'had finished', 'have finished'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành lùi sang Quá khứ hoàn thành.' },
      { id: 170, text: 'They said, "We saw him yesterday." -> They said that they _______ him the day before.', options: ['see', 'saw', 'had seen', 'have seen'], correctAnswer: 2, explanation: 'Quá khứ đơn lùi sang Quá khứ hoàn thành.' },
      { id: 171, text: 'She said, "I can speak English." -> She said that she _______ speak English.', options: ['can', 'could', 'will', 'shall'], correctAnswer: 1, explanation: '"Can" lùi sang "could".' },
      { id: 172, text: 'He said, "I must leave now." -> He said that he _______ leave then.', options: ['must', 'had to', 'will have to', 'should'], correctAnswer: 1, explanation: '"Must" lùi sang "had to".' },
      { id: 173, text: 'They said, "We are studying for the exam." -> They said that they _______ for the exam.', options: ['are studying', 'were studying', 'studied', 'have studied'], correctAnswer: 1, explanation: 'Hiện tại tiếp diễn lùi sang Quá khứ tiếp diễn.' },
      { id: 174, text: 'She said, "I have been to London." -> She said that she _______ to London.', options: ['is', 'was', 'had been', 'has been'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành lùi sang Quá khứ hoàn thành.' },
      { id: 175, text: 'He said, "I will call you tomorrow." -> He said that he _______ call me the next day.', options: ['will', 'would', 'shall', 'should'], correctAnswer: 1, explanation: '"Will" lùi sang "would".' },
      { id: 176, text: 'They said, "We went to the park." -> They said that they _______ to the park.', options: ['go', 'went', 'had gone', 'have gone'], correctAnswer: 2, explanation: 'Quá khứ đơn lùi sang Quá khứ hoàn thành.' },
      { id: 177, text: 'She said, "I am happy." -> She said that she _______ happy.', options: ['is', 'was', 'will be', 'has been'], correctAnswer: 1, explanation: 'Hiện tại đơn lùi sang Quá khứ đơn.' },
      { id: 178, text: 'He said, "I have a new car." -> He said that he _______ a new car.', options: ['has', 'had', 'will have', 'is having'], correctAnswer: 1, explanation: 'Hiện tại đơn lùi sang Quá khứ đơn.' },
      { id: 179, text: 'They said, "We are going to the cinema." -> They said that they _______ to the cinema.', options: ['are going', 'were going', 'went', 'have gone'], correctAnswer: 1, explanation: 'Hiện tại tiếp diễn lùi sang Quá khứ tiếp diễn.' },
      { id: 180, text: 'She said, "I will be there at 8." -> She said that she _______ be there at 8.', options: ['will', 'would', 'shall', 'should'], correctAnswer: 1, explanation: '"Will" lùi sang "would".' },
      { id: 181, text: 'He said, "I have seen this film." -> He said that he _______ that film.', options: ['has seen', 'had seen', 'saw', 'sees'], correctAnswer: 1, explanation: 'Hiện tại hoàn thành lùi sang Quá khứ hoàn thành.' },
      { id: 182, text: 'They said, "We are working hard." -> They said that they _______ hard.', options: ['are working', 'were working', 'worked', 'have worked'], correctAnswer: 1, explanation: 'Hiện tại tiếp diễn lùi sang Quá khứ tiếp diễn.' },
      { id: 183, text: 'She said, "I will go to the market." -> She said that she _______ to the market.', options: ['will go', 'would go', 'goes', 'went'], correctAnswer: 1, explanation: '"Will" lùi sang "would".' },
      { id: 184, text: 'He said, "I have finished my homework." -> He said that he _______ his homework.', options: ['finish', 'finished', 'had finished', 'have finished'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành lùi sang Quá khứ hoàn thành.' },
      { id: 185, text: 'They said, "We saw him yesterday." -> They said that they _______ him the day before.', options: ['see', 'saw', 'had seen', 'have seen'], correctAnswer: 2, explanation: 'Quá khứ đơn lùi sang Quá khứ hoàn thành.' },
      { id: 186, text: 'She said, "I can speak English." -> She said that she _______ speak English.', options: ['can', 'could', 'will', 'shall'], correctAnswer: 1, explanation: '"Can" lùi sang "could".' },
      { id: 187, text: 'He said, "I must leave now." -> He said that he _______ leave then.', options: ['must', 'had to', 'will have to', 'should'], correctAnswer: 1, explanation: '"Must" lùi sang "had to".' },
      { id: 188, text: 'They said, "We are studying for the exam." -> They said that they _______ for the exam.', options: ['are studying', 'were studying', 'studied', 'have studied'], correctAnswer: 1, explanation: 'Hiện tại tiếp diễn lùi sang Quá khứ tiếp diễn.' },
      { id: 189, text: 'She said, "I have been to London." -> She said that she _______ to London.', options: ['is', 'was', 'had been', 'has been'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành lùi sang Quá khứ hoàn thành.' },
      { id: 190, text: 'He said, "I will call you tomorrow." -> He said that he _______ call me the next day.', options: ['will', 'would', 'shall', 'should'], correctAnswer: 1, explanation: '"Will" lùi sang "would".' },
      { id: 191, text: 'They said, "We went to the park." -> They said that they _______ to the park.', options: ['go', 'went', 'had gone', 'have gone'], correctAnswer: 2, explanation: 'Quá khứ đơn lùi sang Quá khứ hoàn thành.' },
      { id: 192, text: 'She said, "I am happy." -> She said that she _______ happy.', options: ['is', 'was', 'will be', 'has been'], correctAnswer: 1, explanation: 'Hiện tại đơn lùi sang Quá khứ đơn.' },
      { id: 193, text: 'He said, "I have a new car." -> He said that he _______ a new car.', options: ['has', 'had', 'will have', 'is having'], correctAnswer: 1, explanation: 'Hiện tại đơn lùi sang Quá khứ đơn.' },
      { id: 194, text: 'They said, "We are going to the cinema." -> They said that they _______ to the cinema.', options: ['are going', 'were going', 'went', 'have gone'], correctAnswer: 1, explanation: 'Hiện tại tiếp diễn lùi sang Quá khứ tiếp diễn.' },
      { id: 195, text: 'She said, "I will be there at 8." -> She said that she _______ be there at 8.', options: ['will', 'would', 'shall', 'should'], correctAnswer: 1, explanation: '"Will" lùi sang "would".' },
      { id: 196, text: 'He said, "I have seen this film." -> He said that he _______ that film.', options: ['has seen', 'had seen', 'saw', 'sees'], correctAnswer: 1, explanation: 'Hiện tại hoàn thành lùi sang Quá khứ hoàn thành.' },
      { id: 197, text: 'They said, "We are working hard." -> They said that they _______ hard.', options: ['are working', 'were working', 'worked', 'have worked'], correctAnswer: 1, explanation: 'Hiện tại tiếp diễn lùi sang Quá khứ tiếp diễn.' },
      { id: 198, text: 'She said, "I will go to the market." -> She said that she _______ to the market.', options: ['will go', 'would go', 'goes', 'went'], correctAnswer: 1, explanation: '"Will" lùi sang "would".' },
      { id: 199, text: 'He said, "I have finished my homework." -> He said that he _______ his homework.', options: ['finish', 'finished', 'had finished', 'have finished'], correctAnswer: 2, explanation: 'Hiện tại hoàn thành lùi sang Quá khứ hoàn thành.' },
      { id: 200, text: 'They said, "We saw him yesterday." -> They said that they _______ him the day before.', options: ['see', 'saw', 'had seen', 'have seen'], correctAnswer: 2, explanation: 'Quá khứ đơn lùi sang Quá khứ hoàn thành.' }
    ]
  },
  {
    id: 'relative-clauses',
    title: 'Relative clauses',
    theory: {
      title: 'Relative Clauses (Mệnh đề quan hệ)',
      rules: [
        '1. Who: Thay cho người, làm chủ ngữ (S).',
        '2. Whom: Thay cho người, làm tân ngữ (O). (Có thể dùng Who thay Whom nhưng Whom trang trọng hơn).',
        '3. Which: Thay cho vật, làm chủ ngữ hoặc tân ngữ.',
        '4. That: Thay cho Who, Whom, Which trong mệnh đề xác định. (BẮT BUỘC dùng sau: so sánh nhất, all, every, some, any, none, only...).',
        '5. Whose: Thay cho tính từ sở hữu (his, her, their...). Sau Whose luôn là một danh từ.',
        '6. Where/When/Why: Thay cho trạng từ chỉ nơi chốn/thời gian/lý do. (Where = in/at which).',
        '7. Mệnh đề không xác định: Có dấu phẩy. Dùng cho danh từ riêng, danh từ có "this/that/my...". KHÔNG dùng "That" trong mệnh đề này.'
      ],
      examples: [
        'The girl who is standing there is my sister.',
        'The book which I bought yesterday is interesting.',
        'Mr. Brown, who is my teacher, is very kind. (MĐ không xác định)',
        'The house where I was born is old. (= The house in which I was born)',
        'That is the man whose car was stolen.'
      ],
      tip: 'Lưu ý: "That" không bao giờ đứng sau dấu phẩy hoặc giới từ. (Ví dụ: The house in which I live - ĐÚNG; The house in that I live - SAI).'
    },
    questions: [
      {
        id: 1,
        text: 'The girl ______ is standing there is my sister.',
        options: ['which', 'who', 'whom', 'whose'],
        correctAnswer: 1
      },
      {
        id: 2,
        text: 'The book ______ I bought yesterday is very interesting.',
        options: ['who', 'whom', 'which', 'whose'],
        correctAnswer: 2
      },
      {
        id: 3,
        text: 'The man ______ car was stolen is very sad.',
        options: ['who', 'whom', 'which', 'whose'],
        correctAnswer: 3
      },
      {
        id: 4,
        text: 'The house ______ they live is very old.',
        options: ['which', 'where', 'when', 'who'],
        correctAnswer: 1
      },
      {
        id: 5,
        text: 'I don\'t know the reason ______ he left early.',
        options: ['which', 'why', 'when', 'where'],
        correctAnswer: 1
      },
      {
        id: 6,
        text: 'The doctor ______ she visited is very famous.',
        options: ['who', 'whom', 'which', 'whose'],
        correctAnswer: 1
      },
      {
        id: 7,
        text: 'The year ______ I was born was 2010.',
        options: ['which', 'where', 'when', 'who'],
        correctAnswer: 2
      },
      {
        id: 8,
        text: 'This is the best movie ______ I have ever seen.',
        options: ['who', 'which', 'that', 'whom'],
        correctAnswer: 2
      },
      {
        id: 9,
        text: 'The students ______ are talking in class are noisy.',
        options: ['who', 'which', 'whom', 'whose'],
        correctAnswer: 0
      },
      {
        id: 10,
        text: 'The city ______ we visited last summer is beautiful.',
        options: ['who', 'whom', 'which', 'where'],
        correctAnswer: 2
      },
      {
        id: 11,
        text: 'The man _______ is talking to my father is my uncle.',
        options: ['who', 'whom', 'which', 'whose'],
        correctAnswer: 0
      },
      {
        id: 12,
        text: 'The book _______ I bought yesterday is very interesting.',
        options: ['who', 'whom', 'which', 'whose'],
        correctAnswer: 2
      },
      {
        id: 13,
        text: 'The girl _______ mother is a doctor is my friend.',
        options: ['who', 'whom', 'which', 'whose'],
        correctAnswer: 3
      },
      {
        id: 14,
        text: 'The house _______ they live is very old.',
        options: ['which', 'where', 'when', 'who'],
        correctAnswer: 1
      },
      {
        id: 15,
        text: 'The day _______ we met was very cold.',
        options: ['which', 'where', 'when', 'who'],
        correctAnswer: 2
      },
      {
        id: 16,
        text: 'The person _______ you met yesterday is my teacher.',
        options: ['who', 'whom', 'which', 'whose'],
        correctAnswer: 1
      },
      {
        id: 17,
        text: 'The car _______ color is red belongs to him.',
        options: ['who', 'whom', 'which', 'whose'],
        correctAnswer: 3
      },
      {
        id: 18,
        text: 'The reason _______ he was late is unknown.',
        options: ['why', 'where', 'when', 'which'],
        correctAnswer: 0
      },
      {
        id: 19,
        text: 'The students _______ passed the exam are very happy.',
        options: ['who', 'whom', 'which', 'whose'],
        correctAnswer: 0
      },
      {
        id: 20,
        text: 'The place _______ we stayed was very comfortable.',
        options: ['which', 'where', 'when', 'who'],
        correctAnswer: 1
      },
      {
        id: 21,
        text: 'The woman _______ you were talking to is my aunt.',
        options: ['who', 'whom', 'which', 'whose'],
        correctAnswer: 1
      },
      {
        id: 22,
        text: 'The dog _______ is barking is mine.',
        options: ['who', 'whom', 'which', 'whose'],
        correctAnswer: 2
      },
      {
        id: 23,
        text: 'The year _______ I started school was 2005.',
        options: ['which', 'where', 'when', 'who'],
        correctAnswer: 2
      },
      {
        id: 24,
        text: 'The boy _______ bike was stolen is crying.',
        options: ['who', 'whom', 'which', 'whose'],
        correctAnswer: 3
      },
      {
        id: 25,
        text: 'The film _______ we saw last night was boring.',
        options: ['who', 'whom', 'which', 'whose'],
        correctAnswer: 2
      },
      { id: 26, text: 'The man _______ is talking to my father is my uncle.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 0 },
      { id: 27, text: 'The book _______ I bought yesterday is very interesting.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 2 },
      { id: 28, text: 'The girl _______ mother is a doctor is my friend.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 3 },
      { id: 29, text: 'The house _______ they live is very old.', options: ['which', 'where', 'when', 'who'], correctAnswer: 1 },
      { id: 30, text: 'The day _______ we met was very cold.', options: ['which', 'where', 'when', 'who'], correctAnswer: 2 },
      { id: 31, text: 'The person _______ you met yesterday is my teacher.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 1 },
      { id: 32, text: 'The car _______ color is red belongs to him.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 3 },
      { id: 33, text: 'The reason _______ he was late is unknown.', options: ['why', 'where', 'when', 'which'], correctAnswer: 0 },
      { id: 34, text: 'The students _______ passed the exam are very happy.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 0 },
      { id: 35, text: 'The place _______ we stayed was very comfortable.', options: ['which', 'where', 'when', 'who'], correctAnswer: 1 },
      { id: 36, text: 'The woman _______ you were talking to is my aunt.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 1 },
      { id: 37, text: 'The dog _______ is barking is mine.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 2 },
      { id: 38, text: 'The year _______ I started school was 2005.', options: ['which', 'where', 'when', 'who'], correctAnswer: 2 },
      { id: 39, text: 'The boy _______ bike was stolen is crying.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 3 },
      { id: 40, text: 'The film _______ we saw last night was boring.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 2 },
      { id: 41, text: 'The man _______ is talking to my father is my uncle.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 0 },
      { id: 42, text: 'The book _______ I bought yesterday is very interesting.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 2 },
      { id: 43, text: 'The girl _______ mother is a doctor is my friend.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 3 },
      { id: 44, text: 'The house _______ they live is very old.', options: ['which', 'where', 'when', 'who'], correctAnswer: 1 },
      { id: 45, text: 'The day _______ we met was very cold.', options: ['which', 'where', 'when', 'who'], correctAnswer: 2 },
      { id: 46, text: 'The person _______ you met yesterday is my teacher.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 1 },
      { id: 47, text: 'The car _______ color is red belongs to him.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 3 },
      { id: 48, text: 'The reason _______ he was late is unknown.', options: ['why', 'where', 'when', 'which'], correctAnswer: 0 },
      { id: 49, text: 'The students _______ passed the exam are very happy.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 0 },
      { id: 50, text: 'The place _______ we stayed was very comfortable.', options: ['which', 'where', 'when', 'who'], correctAnswer: 1 },
      { id: 51, text: 'The man _______ is standing there is my uncle.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 0, explanation: 'Dùng "who" làm chủ ngữ thay cho người.' },
      { id: 52, text: 'The book _______ I bought yesterday is very interesting.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 2, explanation: 'Dùng "which" thay cho vật.' },
      { id: 53, text: 'The girl _______ you met at the party is my cousin.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 1, explanation: 'Dùng "whom" làm tân ngữ thay cho người.' },
      { id: 54, text: 'The house _______ they live is very old.', options: ['which', 'where', 'when', 'who'], correctAnswer: 1, explanation: 'Dùng "where" thay cho nơi chốn.' },
      { id: 55, text: 'The reason _______ he was late is unknown.', options: ['why', 'where', 'when', 'which'], correctAnswer: 0, explanation: 'Dùng "why" thay cho lý do.' },
      { id: 56, text: 'The students _______ passed the exam are very happy.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 0, explanation: 'Dùng "who" làm chủ ngữ thay cho người.' },
      { id: 57, text: 'The car _______ color is red belongs to him.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 3, explanation: 'Dùng "whose" chỉ sở hữu.' },
      { id: 58, text: 'The year _______ I was born was 2010.', options: ['which', 'where', 'when', 'who'], correctAnswer: 2, explanation: 'Dùng "when" thay cho thời gian.' },
      { id: 59, text: 'The doctor _______ she visited is very famous.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 1, explanation: 'Dùng "whom" làm tân ngữ thay cho người.' },
      { id: 60, text: 'The city _______ we visited last summer is beautiful.', options: ['who', 'whom', 'which', 'where'], correctAnswer: 2, explanation: 'Dùng "which" thay cho vật (tân ngữ của visit).' },
      { id: 61, text: 'The man _______ is talking to my father is my uncle.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 0, explanation: 'Dùng "who" làm chủ ngữ thay cho người.' },
      { id: 62, text: 'The book _______ I bought yesterday is very interesting.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 2, explanation: 'Dùng "which" thay cho vật.' },
      { id: 63, text: 'The girl _______ you met at the party is my cousin.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 1, explanation: 'Dùng "whom" làm tân ngữ thay cho người.' },
      { id: 64, text: 'The house _______ they live is very old.', options: ['which', 'where', 'when', 'who'], correctAnswer: 1, explanation: 'Dùng "where" thay cho nơi chốn.' },
      { id: 65, text: 'The reason _______ he was late is unknown.', options: ['why', 'where', 'when', 'which'], correctAnswer: 0, explanation: 'Dùng "why" thay cho lý do.' },
      { id: 66, text: 'The students _______ passed the exam are very happy.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 0, explanation: 'Dùng "who" làm chủ ngữ thay cho người.' },
      { id: 67, text: 'The car _______ color is red belongs to him.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 3, explanation: 'Dùng "whose" chỉ sở hữu.' },
      { id: 68, text: 'The year _______ I was born was 2010.', options: ['which', 'where', 'when', 'who'], correctAnswer: 2, explanation: 'Dùng "when" thay cho thời gian.' },
      { id: 69, text: 'The doctor _______ she visited is very famous.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 1, explanation: 'Dùng "whom" làm tân ngữ thay cho người.' },
      { id: 70, text: 'The city _______ we visited last summer is beautiful.', options: ['who', 'whom', 'which', 'where'], correctAnswer: 2, explanation: 'Dùng "which" thay cho vật (tân ngữ của visit).' },
      { id: 71, text: 'The man _______ is talking to my father is my uncle.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 0, explanation: 'Dùng "who" làm chủ ngữ thay cho người.' },
      { id: 72, text: 'The book _______ I bought yesterday is very interesting.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 2, explanation: 'Dùng "which" thay cho vật.' },
      { id: 73, text: 'The girl _______ you met at the party is my cousin.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 1, explanation: 'Dùng "whom" làm tân ngữ thay cho người.' },
      { id: 74, text: 'The house _______ they live is very old.', options: ['which', 'where', 'when', 'who'], correctAnswer: 1, explanation: 'Dùng "where" thay cho nơi chốn.' },
      { id: 75, text: 'The reason _______ he was late is unknown.', options: ['why', 'where', 'when', 'which'], correctAnswer: 0, explanation: 'Dùng "why" thay cho lý do.' },
      { id: 76, text: 'The students _______ passed the exam are very happy.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 0, explanation: 'Dùng "who" làm chủ ngữ thay cho người.' },
      { id: 77, text: 'The car _______ color is red belongs to him.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 3, explanation: 'Dùng "whose" chỉ sở hữu.' },
      { id: 78, text: 'The year _______ I was born was 2010.', options: ['which', 'where', 'when', 'who'], correctAnswer: 2, explanation: 'Dùng "when" thay cho thời gian.' },
      { id: 79, text: 'The doctor _______ she visited is very famous.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 1, explanation: 'Dùng "whom" làm tân ngữ thay cho người.' },
      { id: 80, text: 'The city _______ we visited last summer is beautiful.', options: ['who', 'whom', 'which', 'where'], correctAnswer: 2, explanation: 'Dùng "which" thay cho vật (tân ngữ của visit).' },
      { id: 81, text: 'The man _______ is talking to my father is my uncle.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 0, explanation: 'Dùng "who" làm chủ ngữ thay cho người.' },
      { id: 82, text: 'The book _______ I bought yesterday is very interesting.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 2, explanation: 'Dùng "which" thay cho vật.' },
      { id: 83, text: 'The girl _______ you met at the party is my cousin.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 1, explanation: 'Dùng "whom" làm tân ngữ thay cho người.' },
      { id: 84, text: 'The house _______ they live is very old.', options: ['which', 'where', 'when', 'who'], correctAnswer: 1, explanation: 'Dùng "where" thay cho nơi chốn.' },
      { id: 85, text: 'The reason _______ he was late is unknown.', options: ['why', 'where', 'when', 'which'], correctAnswer: 0, explanation: 'Dùng "why" thay cho lý do.' },
      { id: 86, text: 'The students _______ passed the exam are very happy.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 0, explanation: 'Dùng "who" làm chủ ngữ thay cho người.' },
      { id: 87, text: 'The car _______ color is red belongs to him.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 3, explanation: 'Dùng "whose" chỉ sở hữu.' },
      { id: 88, text: 'The year _______ I was born was 2010.', options: ['which', 'where', 'when', 'who'], correctAnswer: 2, explanation: 'Dùng "when" thay cho thời gian.' },
      { id: 89, text: 'The doctor _______ she visited is very famous.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 1, explanation: 'Dùng "whom" làm tân ngữ thay cho người.' },
      { id: 90, text: 'The city _______ we visited last summer is beautiful.', options: ['who', 'whom', 'which', 'where'], correctAnswer: 2, explanation: 'Dùng "which" thay cho vật (tân ngữ của visit).' },
      { id: 91, text: 'The man _______ is talking to my father is my uncle.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 0, explanation: 'Dùng "who" làm chủ ngữ thay cho người.' },
      { id: 92, text: 'The book _______ I bought yesterday is very interesting.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 2, explanation: 'Dùng "which" thay cho vật.' },
      { id: 93, text: 'The girl _______ you met at the party is my cousin.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 1, explanation: 'Dùng "whom" làm tân ngữ thay cho người.' },
      { id: 94, text: 'The house _______ they live is very old.', options: ['which', 'where', 'when', 'who'], correctAnswer: 1, explanation: 'Dùng "where" thay cho nơi chốn.' },
      { id: 95, text: 'The reason _______ he was late is unknown.', options: ['why', 'where', 'when', 'which'], correctAnswer: 0, explanation: 'Dùng "why" thay cho lý do.' },
      { id: 96, text: 'The students _______ passed the exam are very happy.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 0, explanation: 'Dùng "who" làm chủ ngữ thay cho người.' },
      { id: 97, text: 'The car _______ color is red belongs to him.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 3, explanation: 'Dùng "whose" chỉ sở hữu.' },
      { id: 98, text: 'The year _______ I was born was 2010.', options: ['which', 'where', 'when', 'who'], correctAnswer: 2, explanation: 'Dùng "when" thay cho thời gian.' },
      { id: 99, text: 'The doctor _______ she visited is very famous.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 1, explanation: 'Dùng "whom" làm tân ngữ thay cho người.' },
      { id: 100, text: 'The city _______ we visited last summer is beautiful.', options: ['who', 'whom', 'which', 'where'], correctAnswer: 2, explanation: 'Dùng "which" thay cho vật (tân ngữ của visit).' },
      { id: 101, text: 'The man _______ is standing there is my uncle.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 0, explanation: 'Dùng "who" làm chủ ngữ thay cho người.' },
      { id: 102, text: 'The book _______ I bought yesterday is very interesting.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 2, explanation: 'Dùng "which" thay cho vật.' },
      { id: 103, text: 'The girl _______ you met at the party is my cousin.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 1, explanation: 'Dùng "whom" làm tân ngữ thay cho người.' },
      { id: 104, text: 'The house _______ they live is very old.', options: ['which', 'where', 'when', 'who'], correctAnswer: 1, explanation: 'Dùng "where" thay cho nơi chốn.' },
      { id: 105, text: 'The reason _______ he was late is unknown.', options: ['why', 'where', 'when', 'which'], correctAnswer: 0, explanation: 'Dùng "why" thay cho lý do.' },
      { id: 106, text: 'The students _______ passed the exam are very happy.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 0, explanation: 'Dùng "who" làm chủ ngữ thay cho người.' },
      { id: 107, text: 'The car _______ color is red belongs to him.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 3, explanation: 'Dùng "whose" chỉ sở hữu.' },
      { id: 108, text: 'The year _______ I was born was 2010.', options: ['which', 'where', 'when', 'who'], correctAnswer: 2, explanation: 'Dùng "when" thay cho thời gian.' },
      { id: 109, text: 'The doctor _______ she visited is very famous.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 1, explanation: 'Dùng "whom" làm tân ngữ thay cho người.' },
      { id: 110, text: 'The city _______ we visited last summer is beautiful.', options: ['who', 'whom', 'which', 'where'], correctAnswer: 2, explanation: 'Dùng "which" thay cho vật (tân ngữ của visit).' },
      { id: 111, text: 'The man _______ is talking to my father is my uncle.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 0, explanation: 'Dùng "who" làm chủ ngữ thay cho người.' },
      { id: 112, text: 'The book _______ I bought yesterday is very interesting.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 2, explanation: 'Dùng "which" thay cho vật.' },
      { id: 113, text: 'The girl _______ you met at the party is my cousin.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 1, explanation: 'Dùng "whom" làm tân ngữ thay cho người.' },
      { id: 114, text: 'The house _______ they live is very old.', options: ['which', 'where', 'when', 'who'], correctAnswer: 1, explanation: 'Dùng "where" thay cho nơi chốn.' },
      { id: 115, text: 'The reason _______ he was late is unknown.', options: ['why', 'where', 'when', 'which'], correctAnswer: 0, explanation: 'Dùng "why" thay cho lý do.' },
      { id: 116, text: 'The students _______ passed the exam are very happy.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 0, explanation: 'Dùng "who" làm chủ ngữ thay cho người.' },
      { id: 117, text: 'The car _______ color is red belongs to him.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 3, explanation: 'Dùng "whose" chỉ sở hữu.' },
      { id: 118, text: 'The year _______ I was born was 2010.', options: ['which', 'where', 'when', 'who'], correctAnswer: 2, explanation: 'Dùng "when" thay cho thời gian.' },
      { id: 119, text: 'The doctor _______ she visited is very famous.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 1, explanation: 'Dùng "whom" làm tân ngữ thay cho người.' },
      { id: 120, text: 'The city _______ we visited last summer is beautiful.', options: ['who', 'whom', 'which', 'where'], correctAnswer: 2, explanation: 'Dùng "which" thay cho vật (tân ngữ của visit).' },
      { id: 121, text: 'The man _______ is talking to my father is my uncle.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 0, explanation: 'Dùng "who" làm chủ ngữ thay cho người.' },
      { id: 122, text: 'The book _______ I bought yesterday is very interesting.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 2, explanation: 'Dùng "which" thay cho vật.' },
      { id: 123, text: 'The girl _______ you met at the party is my cousin.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 1, explanation: 'Dùng "whom" làm tân ngữ thay cho người.' },
      { id: 124, text: 'The house _______ they live is very old.', options: ['which', 'where', 'when', 'who'], correctAnswer: 1, explanation: 'Dùng "where" thay cho nơi chốn.' },
      { id: 125, text: 'The reason _______ he was late is unknown.', options: ['why', 'where', 'when', 'which'], correctAnswer: 0, explanation: 'Dùng "why" thay cho lý do.' },
      { id: 126, text: 'The students _______ passed the exam are very happy.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 0, explanation: 'Dùng "who" làm chủ ngữ thay cho người.' },
      { id: 127, text: 'The car _______ color is red belongs to him.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 3, explanation: 'Dùng "whose" chỉ sở hữu.' },
      { id: 128, text: 'The year _______ I was born was 2010.', options: ['which', 'where', 'when', 'who'], correctAnswer: 2, explanation: 'Dùng "when" thay cho thời gian.' },
      { id: 129, text: 'The doctor _______ she visited is very famous.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 1, explanation: 'Dùng "whom" làm tân ngữ thay cho người.' },
      { id: 130, text: 'The city _______ we visited last summer is beautiful.', options: ['who', 'whom', 'which', 'where'], correctAnswer: 2, explanation: 'Dùng "which" thay cho vật (tân ngữ của visit).' },
      { id: 131, text: 'The man _______ is talking to my father is my uncle.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 0, explanation: 'Dùng "who" làm chủ ngữ thay cho người.' },
      { id: 132, text: 'The book _______ I bought yesterday is very interesting.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 2, explanation: 'Dùng "which" thay cho vật.' },
      { id: 133, text: 'The girl _______ you met at the party is my cousin.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 1, explanation: 'Dùng "whom" làm tân ngữ thay cho người.' },
      { id: 134, text: 'The house _______ they live is very old.', options: ['which', 'where', 'when', 'who'], correctAnswer: 1, explanation: 'Dùng "where" thay cho nơi chốn.' },
      { id: 135, text: 'The reason _______ he was late is unknown.', options: ['why', 'where', 'when', 'which'], correctAnswer: 0, explanation: 'Dùng "why" thay cho lý do.' },
      { id: 136, text: 'The students _______ passed the exam are very happy.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 0, explanation: 'Dùng "who" làm chủ ngữ thay cho người.' },
      { id: 137, text: 'The car _______ color is red belongs to him.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 3, explanation: 'Dùng "whose" chỉ sở hữu.' },
      { id: 138, text: 'The year _______ I was born was 2010.', options: ['which', 'where', 'when', 'who'], correctAnswer: 2, explanation: 'Dùng "when" thay cho thời gian.' },
      { id: 139, text: 'The doctor _______ she visited is very famous.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 1, explanation: 'Dùng "whom" làm tân ngữ thay cho người.' },
      { id: 140, text: 'The city _______ we visited last summer is beautiful.', options: ['who', 'whom', 'which', 'where'], correctAnswer: 2, explanation: 'Dùng "which" thay cho vật (tân ngữ của visit).' },
      { id: 141, text: 'The man _______ is talking to my father is my uncle.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 0, explanation: 'Dùng "who" làm chủ ngữ thay cho người.' },
      { id: 142, text: 'The book _______ I bought yesterday is very interesting.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 2, explanation: 'Dùng "which" thay cho vật.' },
      { id: 143, text: 'The girl _______ you met at the party is my cousin.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 1, explanation: 'Dùng "whom" làm tân ngữ thay cho người.' },
      { id: 144, text: 'The house _______ they live is very old.', options: ['which', 'where', 'when', 'who'], correctAnswer: 1, explanation: 'Dùng "where" thay cho nơi chốn.' },
      { id: 145, text: 'The reason _______ he was late is unknown.', options: ['why', 'where', 'when', 'which'], correctAnswer: 0, explanation: 'Dùng "why" thay cho lý do.' },
      { id: 146, text: 'The students _______ passed the exam are very happy.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 0, explanation: 'Dùng "who" làm chủ ngữ thay cho người.' },
      { id: 147, text: 'The car _______ color is red belongs to him.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 3, explanation: 'Dùng "whose" chỉ sở hữu.' },
      { id: 148, text: 'The year _______ I was born was 2010.', options: ['which', 'where', 'when', 'who'], correctAnswer: 2, explanation: 'Dùng "when" thay cho thời gian.' },
      { id: 149, text: 'The doctor _______ she visited is very famous.', options: ['who', 'whom', 'which', 'whose'], correctAnswer: 1, explanation: 'Dùng "whom" làm tân ngữ thay cho người.' },
      { id: 150, text: 'The city _______ we visited last summer is beautiful.', options: ['who', 'whom', 'which', 'where'], correctAnswer: 2, explanation: 'Dùng "which" thay cho vật (tân ngữ của visit).' }
    ]
  },
  {
    id: 'conjunctions',
    title: 'Conjunctions',
    theory: {
      title: 'Conjunctions & Connectors (Liên từ và Từ nối)',
      rules: [
        '1. And (và), But (nhưng), Or (hoặc), So (vì vậy).',
        '2. Because / Since / As + Mệnh đề (S + V): Bởi vì.',
        '3. Because of / Due to + Cụm danh từ / V-ing: Bởi vì.',
        '4. Although / Even though / Though + Mệnh đề: Mặc dù.',
        '5. Despite / In spite of + Cụm danh từ / V-ing: Mặc dù.',
        '6. However / Nevertheless: Tuy nhiên. Thường đứng giữa hai dấu phẩy hoặc sau dấu chấm phẩy.',
        '7. Therefore / Consequently: Vì vậy. Thường đứng sau dấu chấm phẩy và trước dấu phẩy.'
      ],
      examples: [
        'I was tired, so I went to bed early.',
        'Although it rained heavily, they went out.',
        'Despite the heavy rain, they went out.',
        'She stayed at home because she was sick.',
        'He is very rich; however, he is not happy.'
      ],
      tip: 'Bí kíp: Để chuyển từ Although sang Despite: Nếu hai vế cùng chủ ngữ, dùng V-ing. Nếu khác chủ ngữ, dùng Cụm danh từ hoặc thêm "the fact that".'
    },
    questions: [
      {
        id: 1,
        text: '______ the heavy rain, we went to school on time.',
        options: ['Although', 'Despite', 'Because', 'Because of'],
        correctAnswer: 1
      },
      {
        id: 2,
        text: 'I was tired, ______ I went to bed early.',
        options: ['but', 'so', 'and', 'or'],
        correctAnswer: 1
      },
      {
        id: 3,
        text: 'She didn\'t go to school ______ she was sick.',
        options: ['because', 'because of', 'although', 'despite'],
        correctAnswer: 0
      },
      {
        id: 4,
        text: 'He is very rich, ______ he is not happy.',
        options: ['and', 'so', 'but', 'or'],
        correctAnswer: 2
      },
      {
        id: 5,
        text: 'You can have tea ______ coffee.',
        options: ['and', 'but', 'or', 'so'],
        correctAnswer: 2
      },
      {
        id: 6,
        text: '______ it was raining, they played football.',
        options: ['Because', 'Although', 'Despite', 'However'],
        correctAnswer: 1
      },
      {
        id: 7,
        text: 'We stayed at home ______ the bad weather.',
        options: ['because', 'because of', 'although', 'despite'],
        correctAnswer: 1
      },
      {
        id: 8,
        text: 'He studied hard, ______ he passed the exam.',
        options: ['so', 'but', 'because', 'although'],
        correctAnswer: 0
      },
      {
        id: 9,
        text: 'I like English ______ it is interesting.',
        options: ['but', 'so', 'because', 'and'],
        correctAnswer: 2
      },
      {
        id: 10,
        text: '______ he is old, he still works hard.',
        options: ['Because', 'Although', 'Despite', 'However'],
        correctAnswer: 1
      },
      {
        id: 11,
        text: 'I like tea _______ I don\'t like coffee.',
        options: ['and', 'but', 'or', 'so'],
        correctAnswer: 1
      },
      {
        id: 12,
        text: 'She stayed at home _______ it was raining.',
        options: ['because', 'although', 'but', 'so'],
        correctAnswer: 0
      },
      {
        id: 13,
        text: '_______ it was late, he continued working.',
        options: ['Because', 'Although', 'But', 'So'],
        correctAnswer: 1
      },
      {
        id: 14,
        text: 'You can have tea _______ coffee.',
        options: ['and', 'but', 'or', 'so'],
        correctAnswer: 2
      },
      {
        id: 15,
        text: 'He is rich, _______ he is not happy.',
        options: ['and', 'but', 'or', 'so'],
        correctAnswer: 1
      },
      {
        id: 16,
        text: 'I was hungry, _______ I ate a sandwich.',
        options: ['because', 'although', 'but', 'so'],
        correctAnswer: 3
      },
      {
        id: 17,
        text: '_______ he is young, he is very experienced.',
        options: ['Because', 'Although', 'But', 'So'],
        correctAnswer: 1
      },
      {
        id: 18,
        text: 'We went for a walk _______ the weather was nice.',
        options: ['because', 'although', 'but', 'so'],
        correctAnswer: 0
      },
      {
        id: 19,
        text: 'He didn\'t go to school _______ he was ill.',
        options: ['because', 'although', 'but', 'so'],
        correctAnswer: 0
      },
      {
        id: 20,
        text: 'She is beautiful _______ intelligent.',
        options: ['and', 'but', 'or', 'so'],
        correctAnswer: 0
      },
      {
        id: 21,
        text: 'I will call you _______ I arrive.',
        options: ['when', 'if', 'because', 'although'],
        correctAnswer: 0
      },
      {
        id: 22,
        text: 'He failed the exam _______ he didn\'t study.',
        options: ['because', 'although', 'but', 'so'],
        correctAnswer: 0
      },
      {
        id: 23,
        text: '_______ it was raining, we went out.',
        options: ['Because', 'Although', 'But', 'So'],
        correctAnswer: 1
      },
      {
        id: 24,
        text: 'You must study hard, _______ you will fail.',
        options: ['and', 'but', 'or', 'so'],
        correctAnswer: 2
      },
      {
        id: 25,
        text: 'He is very old, _______ he is still active.',
        options: ['and', 'but', 'or', 'so'],
        correctAnswer: 1
      },
      { id: 26, text: 'I like tea _______ I don\'t like coffee.', options: ['and', 'but', 'or', 'so'], correctAnswer: 1 },
      { id: 27, text: 'She stayed at home _______ it was raining.', options: ['because', 'although', 'but', 'so'], correctAnswer: 0 },
      { id: 28, text: '_______ it was late, he continued working.', options: ['Because', 'Although', 'But', 'So'], correctAnswer: 1 },
      { id: 29, text: 'You can have tea _______ coffee.', options: ['and', 'but', 'or', 'so'], correctAnswer: 2 },
      { id: 30, text: 'He is rich, _______ he is not happy.', options: ['and', 'but', 'or', 'so'], correctAnswer: 1 },
      { id: 31, text: 'I was hungry, _______ I ate a sandwich.', options: ['because', 'although', 'but', 'so'], correctAnswer: 3 },
      { id: 32, text: '_______ he is young, he is very experienced.', options: ['Because', 'Although', 'But', 'So'], correctAnswer: 1 },
      { id: 33, text: 'We went for a walk _______ the weather was nice.', options: ['because', 'although', 'but', 'so'], correctAnswer: 0 },
      { id: 34, text: 'He didn\'t go to school _______ he was ill.', options: ['because', 'although', 'but', 'so'], correctAnswer: 0 },
      { id: 35, text: 'She is beautiful _______ intelligent.', options: ['and', 'but', 'or', 'so'], correctAnswer: 0 },
      { id: 36, text: 'I will call you _______ I arrive.', options: ['when', 'if', 'because', 'although'], correctAnswer: 0 },
      { id: 37, text: 'He failed the exam _______ he didn\'t study.', options: ['because', 'although', 'but', 'so'], correctAnswer: 0 },
      { id: 38, text: '_______ it was raining, we went out.', options: ['Because', 'Although', 'But', 'So'], correctAnswer: 1 },
      { id: 39, text: 'You must study hard, _______ you will fail.', options: ['and', 'but', 'or', 'so'], correctAnswer: 2 },
      { id: 40, text: 'He is very old, _______ he is still active.', options: ['and', 'but', 'or', 'so'], correctAnswer: 1 },
      { id: 41, text: 'I like tea _______ I don\'t like coffee.', options: ['and', 'but', 'or', 'so'], correctAnswer: 1 },
      { id: 42, text: 'She stayed at home _______ it was raining.', options: ['because', 'although', 'but', 'so'], correctAnswer: 0 },
      { id: 43, text: '_______ it was late, he continued working.', options: ['Because', 'Although', 'But', 'So'], correctAnswer: 1 },
      { id: 44, text: 'You can have tea _______ coffee.', options: ['and', 'but', 'or', 'so'], correctAnswer: 2 },
      { id: 45, text: 'He is rich, _______ he is not happy.', options: ['and', 'but', 'or', 'so'], correctAnswer: 1 },
      { id: 46, text: 'I was hungry, _______ I ate a sandwich.', options: ['because', 'although', 'but', 'so'], correctAnswer: 3 },
      { id: 47, text: '_______ he is young, he is very experienced.', options: ['Because', 'Although', 'But', 'So'], correctAnswer: 1 },
      { id: 48, text: 'We went for a walk _______ the weather was nice.', options: ['because', 'although', 'but', 'so'], correctAnswer: 0 },
      { id: 49, text: 'He didn\'t go to school _______ he was ill.', options: ['because', 'although', 'but', 'so'], correctAnswer: 0 },
      { id: 50, text: 'She is beautiful _______ intelligent.', options: ['and', 'but', 'or', 'so'], correctAnswer: 0 }
    ]
  },
  {
    id: 'comparisons',
    title: 'Comparisons',
    theory: {
      title: 'Comparisons (So sánh)',
      rules: [
        '1. So sánh bằng: as + adj/adv + as. (Phủ định: not as/so + adj/adv + as).',
        '2. So sánh hơn: Tính từ ngắn (1 âm tiết): adj-er + than. Tính từ dài (2 âm tiết trở lên): more + adj + than.',
        '3. So sánh nhất: Tính từ ngắn: the + adj-est. Tính từ dài: the most + adj.',
        '4. So sánh kép: The + comparative + S + V, the + comparative + S + V (Càng... càng...).',
        '5. Bất quy tắc: good/well -> better -> the best; bad/badly -> worse -> the worst; far -> farther/further -> the farthest/furthest; little -> less -> the least; many/much -> more -> the most.'
      ],
      examples: [
        'She is as tall as her mother.',
        'This car is more expensive than that one.',
        'He is the best student in my class.',
        'The harder you study, the better your results will be.',
        'Today is hotter than yesterday.'
      ],
      tip: 'Lưu ý: Với tính từ 2 âm tiết kết thúc bằng -y (happy, lucky, early), ta đổi y thành i rồi thêm -er/-est (happier, the happiest). Một số tính từ 2 âm tiết khác cũng dùng như tính từ ngắn: clever, narrow, simple, gentle.'
    },
    questions: [
      {
        id: 1,
        text: 'This car is ______ than that one.',
        options: ['expensive', 'more expensive', 'most expensive', 'the most expensive'],
        correctAnswer: 1
      },
      {
        id: 2,
        text: 'She is ______ student in my class.',
        options: ['good', 'better', 'the best', 'best'],
        correctAnswer: 2
      },
      {
        id: 3,
        text: 'He runs ______ than I do.',
        options: ['fast', 'faster', 'fastest', 'the fastest'],
        correctAnswer: 1
      },
      {
        id: 4,
        text: 'This is ______ book I have ever read.',
        options: ['interesting', 'more interesting', 'the most interesting', 'most interesting'],
        correctAnswer: 2
      },
      {
        id: 5,
        text: 'My house is ______ than yours.',
        options: ['big', 'bigger', 'biggest', 'the biggest'],
        correctAnswer: 1
      },
      {
        id: 6,
        text: 'He is not as ______ as his brother.',
        options: ['tall', 'taller', 'tallest', 'the tallest'],
        correctAnswer: 0
      },
      {
        id: 7,
        text: 'This exercise is ______ than the last one.',
        options: ['easy', 'easier', 'easiest', 'the easiest'],
        correctAnswer: 1
      },
      {
        id: 8,
        text: 'Who is ______ person in your family?',
        options: ['old', 'older', 'the oldest', 'oldest'],
        correctAnswer: 2
      },
      {
        id: 9,
        text: 'Health is ______ than money.',
        options: ['important', 'more important', 'most important', 'the most important'],
        correctAnswer: 1
      },
      {
        id: 10,
        text: 'This is ______ film of the year.',
        options: ['bad', 'worse', 'the worst', 'worst'],
        correctAnswer: 2
      },
      {
        id: 11,
        text: 'He is _______ than his brother.',
        options: ['tall', 'taller', 'tallest', 'more tall'],
        correctAnswer: 1
      },
      {
        id: 12,
        text: 'This car is _______ expensive than that one.',
        options: ['more', 'most', 'as', 'than'],
        correctAnswer: 0
      },
      {
        id: 13,
        text: 'She is the _______ girl in her class.',
        options: ['beautiful', 'more beautiful', 'most beautiful', 'as beautiful'],
        correctAnswer: 2
      },
      {
        id: 14,
        text: 'He runs _______ than I do.',
        options: ['fast', 'faster', 'fastest', 'more fast'],
        correctAnswer: 1
      },
      {
        id: 15,
        text: 'This exercise is _______ difficult than the last one.',
        options: ['more', 'most', 'as', 'than'],
        correctAnswer: 0
      },
      {
        id: 16,
        text: 'He is not _______ tall as his father.',
        options: ['more', 'most', 'as', 'than'],
        correctAnswer: 2
      },
      {
        id: 17,
        text: 'This is the _______ day of my life.',
        options: ['happy', 'happier', 'happiest', 'more happy'],
        correctAnswer: 2
      },
      {
        id: 18,
        text: 'She speaks English _______ than her sister.',
        options: ['good', 'better', 'best', 'well'],
        correctAnswer: 1
      },
      {
        id: 19,
        text: 'This film is _______ interesting than that one.',
        options: ['more', 'most', 'as', 'than'],
        correctAnswer: 0
      },
      {
        id: 20,
        text: 'He is the _______ student in the class.',
        options: ['intelligent', 'more intelligent', 'most intelligent', 'as intelligent'],
        correctAnswer: 2
      },
      {
        id: 21,
        text: 'It is _______ today than it was yesterday.',
        options: ['hot', 'hotter', 'hottest', 'more hot'],
        correctAnswer: 1
      },
      {
        id: 22,
        text: 'She is _______ than me.',
        options: ['young', 'younger', 'youngest', 'more young'],
        correctAnswer: 1
      },
      {
        id: 23,
        text: 'This is the _______ mountain in the world.',
        options: ['high', 'higher', 'highest', 'more high'],
        correctAnswer: 2
      },
      {
        id: 24,
        text: 'He is _______ than he looks.',
        options: ['old', 'older', 'oldest', 'more old'],
        correctAnswer: 1
      },
      {
        id: 25,
        text: 'This is the _______ expensive watch in the shop.',
        options: ['more', 'most', 'as', 'than'],
        correctAnswer: 1
      },
      { id: 26, text: 'He is _______ than his brother.', options: ['tall', 'taller', 'tallest', 'more tall'], correctAnswer: 1 },
      { id: 27, text: 'This car is _______ expensive than that one.', options: ['more', 'most', 'as', 'than'], correctAnswer: 0 },
      { id: 28, text: 'She is the _______ girl in her class.', options: ['beautiful', 'more beautiful', 'most beautiful', 'as beautiful'], correctAnswer: 2 },
      { id: 29, text: 'He runs _______ than I do.', options: ['fast', 'faster', 'fastest', 'more fast'], correctAnswer: 1 },
      { id: 30, text: 'This exercise is _______ difficult than the last one.', options: ['more', 'most', 'as', 'than'], correctAnswer: 0 },
      { id: 31, text: 'He is not _______ tall as his father.', options: ['more', 'most', 'as', 'than'], correctAnswer: 2 },
      { id: 32, text: 'This is the _______ day of my life.', options: ['happy', 'happier', 'happiest', 'more happy'], correctAnswer: 2 },
      { id: 33, text: 'She speaks English _______ than her sister.', options: ['good', 'better', 'best', 'well'], correctAnswer: 1 },
      { id: 34, text: 'This film is _______ interesting than that one.', options: ['more', 'most', 'as', 'than'], correctAnswer: 0 },
      { id: 35, text: 'He is the _______ student in the class.', options: ['intelligent', 'more intelligent', 'most intelligent', 'as intelligent'], correctAnswer: 2 },
      { id: 36, text: 'It is _______ today than it was yesterday.', options: ['hot', 'hotter', 'hottest', 'more hot'], correctAnswer: 1 },
      { id: 37, text: 'She is _______ than me.', options: ['young', 'younger', 'youngest', 'more young'], correctAnswer: 1 },
      { id: 38, text: 'This is the _______ mountain in the world.', options: ['high', 'higher', 'highest', 'more high'], correctAnswer: 2 },
      { id: 39, text: 'He is _______ than he looks.', options: ['old', 'older', 'oldest', 'more old'], correctAnswer: 1 },
      { id: 40, text: 'This is the _______ expensive watch in the shop.', options: ['more', 'most', 'as', 'than'], correctAnswer: 1 },
      { id: 41, text: 'He is _______ than his brother.', options: ['tall', 'taller', 'tallest', 'more tall'], correctAnswer: 1 },
      { id: 42, text: 'This car is _______ expensive than that one.', options: ['more', 'most', 'as', 'than'], correctAnswer: 0 },
      { id: 43, text: 'She is the _______ girl in her class.', options: ['beautiful', 'more beautiful', 'most beautiful', 'as beautiful'], correctAnswer: 2 },
      { id: 44, text: 'He runs _______ than I do.', options: ['fast', 'faster', 'fastest', 'more fast'], correctAnswer: 1 },
      { id: 45, text: 'This exercise is _______ difficult than the last one.', options: ['more', 'most', 'as', 'than'], correctAnswer: 0 },
      { id: 46, text: 'He is not _______ tall as his father.', options: ['more', 'most', 'as', 'than'], correctAnswer: 2 },
      { id: 47, text: 'This is the _______ day of my life.', options: ['happy', 'happier', 'happiest', 'more happy'], correctAnswer: 2 },
      { id: 48, text: 'She speaks English _______ than her sister.', options: ['good', 'better', 'best', 'well'], correctAnswer: 1 },
      { id: 49, text: 'This film is _______ interesting than that one.', options: ['more', 'most', 'as', 'than'], correctAnswer: 0 },
      { id: 50, text: 'He is the _______ student in the class.', options: ['intelligent', 'more intelligent', 'most intelligent', 'as intelligent'], correctAnswer: 2 }
    ]
  },
  {
    id: 'gerunds-infinitives',
    title: 'Gerunds and infinitives',
    theory: {
      title: 'Gerunds & Infinitives (V-ing và To V)',
      rules: [
        '1. To-Infinitive (To V): Sau các động từ: decide, hope, want, plan, agree, promise, refuse, afford, fail, learn, manage, offer, seem, threaten...',
        '2. Gerund (V-ing): Sau các động từ: enjoy, finish, mind, suggest, avoid, consider, keep, dislike, imagine, postpone, risk, practice, miss...',
        '3. Sau giới từ (in, on, at, about, of, with, without...): luôn dùng V-ing.',
        '4. Động từ thay đổi ý nghĩa: Stop to V (dừng để làm gì) / Stop V-ing (dừng hẳn việc đang làm). Remember/Forget to V (nhớ/quên phải làm) / Remember/Forget V-ing (nhớ/quên đã làm). Try to V (cố gắng) / Try V-ing (thử). Regret to V (tiếc khi sắp nói) / Regret V-ing (hối hận vì đã làm).',
        '5. Cấu trúc đặc biệt: It takes + O + time + to V; spend + time + V-ing; be busy + V-ing; it is no use/good + V-ing; have difficulty (in) + V-ing.'
      ],
      examples: [
        'I decided to study abroad.',
        'She enjoys listening to music.',
        'I remember meeting him before.',
        'Please remember to lock the door.',
        'I spent two hours doing my homework.'
      ],
      tip: 'Mẹo: Các cụm từ như "look forward to", "be used to", "get used to", "object to", "confess to" luôn đi với V-ing dù có chữ "to"!'
    },
    questions: [
      {
        id: 1,
        text: 'I suggest ______ to the cinema tonight.',
        options: ['go', 'to go', 'going', 'goes'],
        correctAnswer: 2
      },
      {
        id: 2,
        text: 'She decided ______ a new car.',
        options: ['buy', 'to buy', 'buying', 'bought'],
        correctAnswer: 1
      },
      {
        id: 3,
        text: 'He enjoys ______ football in his free time.',
        options: ['play', 'to play', 'playing', 'plays'],
        correctAnswer: 2
      },
      {
        id: 4,
        text: 'They want ______ a lot of money.',
        options: ['earn', 'to earn', 'earning', 'earned'],
        correctAnswer: 1
      },
      {
        id: 5,
        text: 'I am looking forward to ______ you again.',
        options: ['see', 'to see', 'seeing', 'seen'],
        correctAnswer: 2
      },
      {
        id: 6,
        text: 'He promised ______ me with my homework.',
        options: ['help', 'to help', 'helping', 'helped'],
        correctAnswer: 1
      },
      {
        id: 7,
        text: 'Avoid ______ too much fast food.',
        options: ['eat', 'to eat', 'eating', 'eats'],
        correctAnswer: 2
      },
      {
        id: 8,
        text: 'It is difficult ______ English well.',
        options: ['learn', 'to learn', 'learning', 'learned'],
        correctAnswer: 1
      },
      {
        id: 9,
        text: 'Would you mind ______ the window?',
        options: ['open', 'to open', 'opening', 'opened'],
        correctAnswer: 2
      },
      {
        id: 10,
        text: 'She forgot ______ the door.',
        options: ['lock', 'to lock', 'locking', 'locked'],
        correctAnswer: 1
      },
      {
        id: 11,
        text: 'I suggest _______ a taxi.',
        options: ['take', 'to take', 'taking', 'taken'],
        correctAnswer: 2
      },
      {
        id: 12,
        text: 'She decided _______ a new job.',
        options: ['find', 'to find', 'finding', 'found'],
        correctAnswer: 1
      },
      {
        id: 13,
        text: 'He enjoys _______ books in his free time.',
        options: ['read', 'to read', 'reading', 'reads'],
        correctAnswer: 2
      },
      {
        id: 14,
        text: 'They want _______ to London next summer.',
        options: ['go', 'to go', 'going', 'gone'],
        correctAnswer: 1
      },
      {
        id: 15,
        text: 'I am looking forward to _______ you soon.',
        options: ['meet', 'to meet', 'meeting', 'met'],
        correctAnswer: 2
      },
      {
        id: 16,
        text: 'He promised _______ me with my project.',
        options: ['help', 'to help', 'helping', 'helped'],
        correctAnswer: 1
      },
      {
        id: 17,
        text: 'Avoid _______ too much sugar.',
        options: ['eat', 'to eat', 'eating', 'eats'],
        correctAnswer: 2
      },
      {
        id: 18,
        text: 'It is difficult _______ a foreign language.',
        options: ['learn', 'to learn', 'learning', 'learned'],
        correctAnswer: 1
      },
      {
        id: 19,
        text: 'Would you mind _______ the door?',
        options: ['close', 'to close', 'closing', 'closed'],
        correctAnswer: 2
      },
      {
        id: 20,
        text: 'She forgot _______ the window.',
        options: ['close', 'to close', 'closing', 'closed'],
        correctAnswer: 1
      },
      {
        id: 21,
        text: 'I hope _______ you again.',
        options: ['see', 'to see', 'seeing', 'seen'],
        correctAnswer: 1
      },
      {
        id: 22,
        text: 'He finished _______ his homework.',
        options: ['do', 'to do', 'doing', 'done'],
        correctAnswer: 2
      },
      {
        id: 23,
        text: 'She agreed _______ me.',
        options: ['help', 'to help', 'helping', 'helped'],
        correctAnswer: 1
      },
      {
        id: 24,
        text: 'They plan _______ a new house.',
        options: ['build', 'to build', 'building', 'built'],
        correctAnswer: 1
      },
      {
        id: 25,
        text: 'I enjoy _______ to music.',
        options: ['listen', 'to listen', 'listening', 'listened'],
        correctAnswer: 2
      },
      { id: 26, text: 'I suggest _______ a taxi.', options: ['take', 'to take', 'taking', 'taken'], correctAnswer: 2 },
      { id: 27, text: 'She decided _______ a new job.', options: ['find', 'to find', 'finding', 'found'], correctAnswer: 1 },
      { id: 28, text: 'He enjoys _______ books in his free time.', options: ['read', 'to read', 'reading', 'reads'], correctAnswer: 2 },
      { id: 29, text: 'They want _______ to London next summer.', options: ['go', 'to go', 'going', 'gone'], correctAnswer: 1 },
      { id: 30, text: 'I am looking forward to _______ you soon.', options: ['meet', 'to meet', 'meeting', 'met'], correctAnswer: 2 },
      { id: 31, text: 'He promised _______ me with my project.', options: ['help', 'to help', 'helping', 'helped'], correctAnswer: 1 },
      { id: 32, text: 'Avoid _______ too much sugar.', options: ['eat', 'to eat', 'eating', 'eats'], correctAnswer: 2 },
      { id: 33, text: 'It is difficult _______ a foreign language.', options: ['learn', 'to learn', 'learning', 'learned'], correctAnswer: 1 },
      { id: 34, text: 'Would you mind _______ the door?', options: ['close', 'to close', 'closing', 'closed'], correctAnswer: 2 },
      { id: 35, text: 'She forgot _______ the window.', options: ['close', 'to close', 'closing', 'closed'], correctAnswer: 1 },
      { id: 36, text: 'I hope _______ you again.', options: ['see', 'to see', 'seeing', 'seen'], correctAnswer: 1 },
      { id: 37, text: 'He finished _______ his homework.', options: ['do', 'to do', 'doing', 'done'], correctAnswer: 2 },
      { id: 38, text: 'She agreed _______ me.', options: ['help', 'to help', 'helping', 'helped'], correctAnswer: 1 },
      { id: 39, text: 'They plan _______ a new house.', options: ['build', 'to build', 'building', 'built'], correctAnswer: 1 },
      { id: 40, text: 'I enjoy _______ to music.', options: ['listen', 'to listen', 'listening', 'listened'], correctAnswer: 2 },
      { id: 41, text: 'I suggest _______ a taxi.', options: ['take', 'to take', 'taking', 'taken'], correctAnswer: 2 },
      { id: 42, text: 'She decided _______ a new job.', options: ['find', 'to find', 'finding', 'found'], correctAnswer: 1 },
      { id: 43, text: 'He enjoys _______ books in his free time.', options: ['read', 'to read', 'reading', 'reads'], correctAnswer: 2 },
      { id: 44, text: 'They want _______ to London next summer.', options: ['go', 'to go', 'going', 'gone'], correctAnswer: 1 },
      { id: 45, text: 'I am looking forward to _______ you soon.', options: ['meet', 'to meet', 'meeting', 'met'], correctAnswer: 2 },
      { id: 46, text: 'He promised _______ me with my project.', options: ['help', 'to help', 'helping', 'helped'], correctAnswer: 1 },
      { id: 47, text: 'Avoid _______ too much sugar.', options: ['eat', 'to eat', 'eating', 'eats'], correctAnswer: 2 },
      { id: 48, text: 'It is difficult _______ a foreign language.', options: ['learn', 'to learn', 'learning', 'learned'], correctAnswer: 1 },
      { id: 49, text: 'Would you mind _______ the door?', options: ['close', 'to close', 'closing', 'closed'], correctAnswer: 2 },
      { id: 50, text: 'She forgot _______ the window.', options: ['close', 'to close', 'closing', 'closed'], correctAnswer: 1 }
    ]
  },
  {
    id: 'modal-verbs',
    title: 'Modal verbs',
    theory: {
      title: 'Modal Verbs (Động từ khuyết thiếu)',
      rules: [
        '1. Can/Could: Khả năng (hiện tại/quá khứ), xin phép, yêu cầu.',
        '2. Must: Bắt buộc (từ phía người nói). Mustn\'t: Cấm đoán.',
        '3. Have to: Bắt buộc (do nội quy, hoàn cảnh). Don\'t have to: Không cần thiết (không bắt buộc).',
        '4. Should / Ought to / Had better: Lời khuyên (nên làm gì).',
        '5. May/Might: Khả năng xảy ra (không chắc chắn). May dùng để xin phép trang trọng.',
        '6. Will/Would: Dự đoán tương lai, lời mời, yêu cầu lịch sự.'
      ],
      examples: [
        'You should study harder.',
        'I can swim very well.',
        'You mustn\'t smoke here. (Cấm)',
        'You don\'t have to wear a tie. (Không bắt buộc)',
        'It might rain later.'
      ],
      tip: 'Ghi nhớ: Động từ khuyết thiếu luôn đi với động từ nguyên mẫu không "to" (V-bare), ngoại trừ "Ought to" và "Used to".'
    },
    questions: [
      {
        id: 1,
        text: 'You ______ park your car here. It\'s forbidden.',
        options: ['mustn\'t', 'shouldn\'t', 'can\'t', 'don\'t have to'],
        correctAnswer: 0
      },
      {
        id: 2,
        text: 'I ______ swim when I was five years old.',
        options: ['can', 'could', 'must', 'should'],
        correctAnswer: 1
      },
      {
        id: 3,
        text: 'You ______ study harder if you want to pass the exam.',
        options: ['can', 'may', 'should', 'might'],
        correctAnswer: 2
      },
      {
        id: 4,
        text: 'It ______ rain tonight, so take an umbrella.',
        options: ['must', 'might', 'should', 'can'],
        correctAnswer: 1
      },
      {
        id: 5,
        text: '______ I borrow your pen, please?',
        options: ['Must', 'Should', 'May', 'Will'],
        correctAnswer: 2
      },
      {
        id: 6,
        text: 'He ______ be at home. I saw his car in the garage.',
        options: ['must', 'can', 'should', 'may'],
        correctAnswer: 0
      },
      {
        id: 7,
        text: 'You ______ wash the dishes. I\'ll do it later.',
        options: ['mustn\'t', 'shouldn\'t', 'don\'t have to', 'can\'t'],
        correctAnswer: 2
      },
      {
        id: 8,
        text: 'We ______ hurry or we will be late.',
        options: ['must', 'can', 'may', 'might'],
        correctAnswer: 0
      },
      {
        id: 9,
        text: 'I ______ go to the party tonight. I\'m not sure yet.',
        options: ['must', 'should', 'may', 'can'],
        correctAnswer: 2
      },
      {
        id: 10,
        text: 'You ______ be late for the meeting.',
        options: ['mustn\'t', 'don\'t have to', 'can', 'may'],
        correctAnswer: 0
      },
      {
        id: 11,
        text: 'You _______ study hard to pass the exam.',
        options: ['can', 'could', 'must', 'may'],
        correctAnswer: 2
      },
      {
        id: 12,
        text: 'I _______ swim when I was five.',
        options: ['can', 'could', 'must', 'should'],
        correctAnswer: 1
      },
      {
        id: 13,
        text: 'You _______ smoke in the hospital.',
        options: ['mustn\'t', 'shouldn\'t', 'can\'t', 'don\'t'],
        correctAnswer: 0
      },
      {
        id: 14,
        text: '_______ I borrow your pen?',
        options: ['May', 'Must', 'Should', 'Will'],
        correctAnswer: 0
      },
      {
        id: 15,
        text: 'You _______ see a doctor if you feel sick.',
        options: ['should', 'must', 'can', 'may'],
        correctAnswer: 0
      },
      {
        id: 16,
        text: 'He _______ be at home now.',
        options: ['must', 'can', 'should', 'will'],
        correctAnswer: 0
      },
      {
        id: 17,
        text: 'You _______ not park here.',
        options: ['must', 'should', 'can', 'may'],
        correctAnswer: 0
      },
      {
        id: 18,
        text: '_______ you help me with this bag?',
        options: ['Can', 'Must', 'Should', 'Will'],
        correctAnswer: 0
      },
      {
        id: 19,
        text: 'I _______ go now or I will be late.',
        options: ['must', 'can', 'should', 'may'],
        correctAnswer: 0
      },
      {
        id: 20,
        text: 'You _______ to study harder.',
        options: ['must', 'should', 'ought', 'can'],
        correctAnswer: 2
      },
      {
        id: 21,
        text: 'She _______ speak three languages.',
        options: ['can', 'must', 'should', 'may'],
        correctAnswer: 0
      },
      {
        id: 22,
        text: 'We _______ follow the traffic rules.',
        options: ['must', 'can', 'may', 'will'],
        correctAnswer: 0
      },
      {
        id: 23,
        text: 'You _______ take an umbrella. It might rain.',
        options: ['should', 'must', 'can', 'may'],
        correctAnswer: 0
      },
      {
        id: 24,
        text: 'He _______ not come today.',
        options: ['may', 'must', 'should', 'will'],
        correctAnswer: 0
      },
      {
        id: 25,
        text: '_______ you like some tea?',
        options: ['Would', 'Will', 'Can', 'Should'],
        correctAnswer: 0
      },
      {
        id: 26,
        text: 'You ______ not park your car here. It\'s a no-parking zone.',
        options: ['must', 'can', 'may', 'should'],
        correctAnswer: 0
      },
      {
        id: 27,
        text: '______ you mind opening the window?',
        options: ['Would', 'Should', 'Could', 'Must'],
        correctAnswer: 0
      },
      {
        id: 28,
        text: 'He ______ be at home. I saw his car in the driveway.',
        options: ['must', 'can', 'may', 'should'],
        correctAnswer: 0
      },
      {
        id: 29,
        text: 'You ______ better see a doctor about that cough.',
        options: ['had', 'should', 'would', 'could'],
        correctAnswer: 0
      },
      {
        id: 30,
        text: 'I ______ like to have a cup of tea, please.',
        options: ['would', 'should', 'could', 'must'],
        correctAnswer: 0
      },
      {
        id: 31,
        text: '______ I borrow your pen for a moment?',
        options: ['May', 'Must', 'Should', 'Would'],
        correctAnswer: 0
      },
      {
        id: 32,
        text: 'You ______ not smoke in the hospital.',
        options: ['must', 'can', 'may', 'should'],
        correctAnswer: 0
      },
      {
        id: 33,
        text: 'He ______ speak three languages fluently.',
        options: ['can', 'must', 'should', 'may'],
        correctAnswer: 0
      },
      {
        id: 34,
        text: 'We ______ to help the poor.',
        options: ['ought', 'should', 'must', 'can'],
        correctAnswer: 0
      },
      {
        id: 35,
        text: 'It ______ rain later, so take an umbrella.',
        options: ['might', 'must', 'should', 'can'],
        correctAnswer: 0
      },
      {
        id: 36,
        text: 'You ______ have told me the truth.',
        options: ['should', 'must', 'can', 'may'],
        correctAnswer: 0
      },
      {
        id: 37,
        text: 'I ______ go now, or I\'ll be late.',
        options: ['must', 'can', 'may', 'should'],
        correctAnswer: 0
      },
      {
        id: 38,
        text: '______ you like to join us for dinner?',
        options: ['Would', 'Should', 'Could', 'Must'],
        correctAnswer: 0
      },
      {
        id: 39,
        text: 'He ______ not be the thief. He was with me all night.',
        options: ['can', 'must', 'should', 'may'],
        correctAnswer: 0
      },
      {
        id: 40,
        text: 'You ______ not worry about it. Everything will be fine.',
        options: ['need', 'must', 'should', 'can'],
        correctAnswer: 0
      },
      {
        id: 41,
        text: '______ I help you with your bags?',
        options: ['Shall', 'Will', 'Would', 'Should'],
        correctAnswer: 0
      },
      {
        id: 42,
        text: 'We ______ respect our teachers.',
        options: ['should', 'must', 'can', 'may'],
        correctAnswer: 0
      },
      {
        id: 43,
        text: 'He ______ have been very tired after the long journey.',
        options: ['must', 'can', 'may', 'should'],
        correctAnswer: 0
      },
      {
        id: 44,
        text: 'You ______ not eat too much junk food.',
        options: ['should', 'must', 'can', 'may'],
        correctAnswer: 0
      },
      {
        id: 45,
        text: '______ you please pass me the salt?',
        options: ['Could', 'Should', 'Must', 'May'],
        correctAnswer: 0
      },
      {
        id: 46,
        text: 'I ______ rather stay at home than go out tonight.',
        options: ['would', 'should', 'could', 'must'],
        correctAnswer: 0
      },
      {
        id: 47,
        text: 'You ______ to study harder if you want to pass the exam.',
        options: ['need', 'should', 'must', 'can'],
        correctAnswer: 0
      },
      {
        id: 48,
        text: 'It ______ be true, but I doubt it.',
        options: ['may', 'must', 'should', 'can'],
        correctAnswer: 0
      },
      {
        id: 49,
        text: '______ you like some more coffee?',
        options: ['Would', 'Should', 'Could', 'Must'],
        correctAnswer: 0
      },
      {
        id: 50,
        text: 'We ______ not waste water.',
        options: ['should', 'must', 'can', 'may'],
        correctAnswer: 0
      }
    ]
  },
  {
    id: 'prepositions',
    title: 'Prepositions',
    theory: {
      title: 'Prepositions (Giới từ)',
      rules: [
        '1. Giới từ chỉ thời gian:',
        '   - At: Giờ cụ thể (at 7am), dịp lễ (at Christmas), ban đêm (at night).',
        '   - On: Thứ trong tuần (on Monday), ngày tháng (on May 15th), ngày lễ cụ thể (on Christmas Day).',
        '   - In: Tháng, năm, mùa, thế kỷ, buổi trong ngày (in the morning).',
        '2. Giới từ chỉ nơi chốn:',
        '   - At: Địa điểm cụ thể (at school, at home, at the bus stop).',
        '   - On: Trên bề mặt (on the table, on the wall), số tầng, phương tiện công cộng (on a bus).',
        '   - In: Không gian kín (in a room), quốc gia, thành phố (in Vietnam, in Hanoi).',
        '3. Giới từ đi kèm tính từ: interested in, fond of, proud of, famous for, good/bad at, afraid of, tired of, worried about, satisfied with.'
      ],
      examples: [
        'In 2024, in the morning.',
        'On Monday, on July 4th.',
        'At 7 o\'clock, at school.',
        'She is interested in learning English.',
        'He is very good at playing the guitar.'
      ],
      tip: 'Mẹo: "In the morning/afternoon/evening" nhưng lại dùng "AT night". "On a bus/train/plane" nhưng lại dùng "IN a car/taxi".'
    },
    questions: [
      {
        id: 1,
        text: 'We usually go to the beach ______ summer.',
        options: ['at', 'on', 'in', 'for'],
        correctAnswer: 2
      },
      {
        id: 2,
        text: 'The meeting starts ______ 8 o\'clock.',
        options: ['at', 'on', 'in', 'by'],
        correctAnswer: 0
      },
      {
        id: 3,
        text: 'I was born ______ May 15th.',
        options: ['at', 'on', 'in', 'since'],
        correctAnswer: 1
      },
      {
        id: 4,
        text: 'She is sitting ______ the two boys.',
        options: ['among', 'between', 'in', 'at'],
        correctAnswer: 1
      },
      {
        id: 5,
        text: 'There is a picture ______ the wall.',
        options: ['at', 'on', 'in', 'under'],
        correctAnswer: 1
      },
      {
        id: 6,
        text: 'He is very good ______ playing the guitar.',
        options: ['at', 'on', 'in', 'for'],
        correctAnswer: 0
      },
      {
        id: 7,
        text: 'We are interested ______ learning English.',
        options: ['at', 'on', 'in', 'of'],
        correctAnswer: 2
      },
      {
        id: 8,
        text: 'She is afraid ______ spiders.',
        options: ['at', 'on', 'in', 'of'],
        correctAnswer: 3
      },
      {
        id: 9,
        text: 'The cat is hiding ______ the table.',
        options: ['at', 'on', 'in', 'under'],
        correctAnswer: 3
      },
      {
        id: 10,
        text: 'I will see you ______ the morning.',
        options: ['at', 'on', 'in', 'for'],
        correctAnswer: 2
      },
      {
        id: 11,
        text: 'I am good _______ math.',
        options: ['in', 'at', 'on', 'of'],
        correctAnswer: 1
      },
      {
        id: 12,
        text: 'She is afraid _______ spiders.',
        options: ['in', 'at', 'on', 'of'],
        correctAnswer: 3
      },
      {
        id: 13,
        text: 'We are proud _______ our country.',
        options: ['in', 'at', 'on', 'of'],
        correctAnswer: 3
      },
      {
        id: 14,
        text: 'He is responsible _______ the project.',
        options: ['for', 'at', 'on', 'of'],
        correctAnswer: 0
      },
      {
        id: 15,
        text: 'She is famous _______ her beauty.',
        options: ['for', 'at', 'on', 'of'],
        correctAnswer: 0
      },
      {
        id: 16,
        text: 'I am tired _______ doing the same thing.',
        options: ['of', 'at', 'on', 'in'],
        correctAnswer: 0
      },
      {
        id: 17,
        text: 'He is fond _______ music.',
        options: ['of', 'at', 'on', 'in'],
        correctAnswer: 0
      },
      {
        id: 18,
        text: 'She is keen _______ playing tennis.',
        options: ['on', 'at', 'in', 'of'],
        correctAnswer: 0
      },
      {
        id: 19,
        text: 'We are excited _______ the trip.',
        options: ['about', 'at', 'on', 'of'],
        correctAnswer: 0
      },
      {
        id: 20,
        text: 'He is worried _______ his exam.',
        options: ['about', 'at', 'on', 'of'],
        correctAnswer: 0
      },
      {
        id: 21,
        text: 'She is satisfied _______ her results.',
        options: ['with', 'at', 'on', 'of'],
        correctAnswer: 0
      },
      {
        id: 22,
        text: 'I am bored _______ this film.',
        options: ['with', 'at', 'on', 'of'],
        correctAnswer: 0
      },
      {
        id: 23,
        text: 'He is surprised _______ the news.',
        options: ['at', 'on', 'in', 'of'],
        correctAnswer: 0
      },
      {
        id: 24,
        text: 'She is kind _______ everyone.',
        options: ['to', 'at', 'on', 'of'],
        correctAnswer: 0
      },
      {
        id: 25,
        text: 'I am familiar _______ this place.',
        options: ['with', 'at', 'on', 'of'],
        correctAnswer: 0
      },
      {
        id: 26,
        text: 'She is interested _______ learning more about the culture.',
        options: ['in', 'at', 'on', 'of'],
        correctAnswer: 0
      },
      {
        id: 27,
        text: 'He is capable _______ doing the work by himself.',
        options: ['of', 'at', 'on', 'in'],
        correctAnswer: 0
      },
      {
        id: 28,
        text: 'We are very grateful _______ your help.',
        options: ['for', 'at', 'on', 'of'],
        correctAnswer: 0
      },
      {
        id: 29,
        text: 'She is allergic _______ seafood.',
        options: ['to', 'at', 'on', 'of'],
        correctAnswer: 0
      },
      {
        id: 30,
        text: 'I am not used _______ getting up early.',
        options: ['to', 'at', 'on', 'of'],
        correctAnswer: 0
      },
      {
        id: 31,
        text: 'He is addicted _______ video games.',
        options: ['to', 'at', 'on', 'of'],
        correctAnswer: 0
      },
      {
        id: 32,
        text: 'She is famous _______ her beautiful voice.',
        options: ['for', 'at', 'on', 'of'],
        correctAnswer: 0
      },
      {
        id: 33,
        text: 'I am tired _______ waiting for him.',
        options: ['of', 'at', 'on', 'in'],
        correctAnswer: 0
      },
      {
        id: 34,
        text: 'He is good _______ playing the guitar.',
        options: ['at', 'on', 'in', 'of'],
        correctAnswer: 0
      },
      {
        id: 35,
        text: 'She is afraid _______ heights.',
        options: ['of', 'at', 'on', 'in'],
        correctAnswer: 0
      },
      {
        id: 36,
        text: 'We are excited _______ the upcoming concert.',
        options: ['about', 'at', 'on', 'of'],
        correctAnswer: 0
      },
      {
        id: 37,
        text: 'He is worried _______ his health.',
        options: ['about', 'at', 'on', 'of'],
        correctAnswer: 0
      },
      {
        id: 38,
        text: 'She is satisfied _______ her new job.',
        options: ['with', 'at', 'on', 'of'],
        correctAnswer: 0
      },
      {
        id: 39,
        text: 'I am bored _______ this book.',
        options: ['with', 'at', 'on', 'of'],
        correctAnswer: 0
      },
      {
        id: 40,
        text: 'He is surprised _______ the results.',
        options: ['at', 'on', 'in', 'of'],
        correctAnswer: 0
      },
      {
        id: 41,
        text: 'She is kind _______ animals.',
        options: ['to', 'at', 'on', 'of'],
        correctAnswer: 0
      },
      {
        id: 42,
        text: 'I am familiar _______ the rules.',
        options: ['with', 'at', 'on', 'of'],
        correctAnswer: 0
      },
      {
        id: 43,
        text: 'He is responsible _______ the safety of the children.',
        options: ['for', 'at', 'on', 'of'],
        correctAnswer: 0
      },
      {
        id: 44,
        text: 'She is fond _______ reading novels.',
        options: ['of', 'at', 'on', 'in'],
        correctAnswer: 0
      },
      {
        id: 45,
        text: 'We are proud _______ our achievements.',
        options: ['of', 'at', 'on', 'in'],
        correctAnswer: 0
      },
      {
        id: 46,
        text: 'He is keen _______ learning new languages.',
        options: ['on', 'at', 'in', 'of'],
        correctAnswer: 0
      },
      {
        id: 47,
        text: 'She is ashamed _______ her behavior.',
        options: ['of', 'at', 'on', 'in'],
        correctAnswer: 0
      },
      {
        id: 48,
        text: 'I am interested _______ joining the club.',
        options: ['in', 'at', 'on', 'of'],
        correctAnswer: 0
      },
      {
        id: 49,
        text: 'He is capable _______ solving the puzzle.',
        options: ['of', 'at', 'on', 'in'],
        correctAnswer: 0
      },
      {
        id: 50,
        text: 'We are grateful _______ your hospitality.',
        options: ['for', 'at', 'on', 'of'],
        correctAnswer: 0
      }
    ]
  },
  {
    id: 'articles',
    title: 'Articles',
    theory: {
      title: 'Articles (Mạo từ: A, An, The)',
      rules: [
        '1. A/An: Dùng cho danh từ đếm được số ít, chưa xác định (nhắc đến lần đầu).',
        '   - An: Đứng trước từ bắt đầu bằng nguyên âm (u, e, o, a, i) về mặt PHÁT ÂM (an hour, an apple).',
        '   - A: Đứng trước phụ âm (a book, a university).',
        '2. The: Dùng cho danh từ đã xác định (nhắc đến lần 2), vật duy nhất (the sun), so sánh nhất (the best), nhạc cụ (play the piano), tên sông/biển (the Nile).',
        '3. Zero article (Không dùng mạo từ): Danh từ số nhiều/không đếm được nói chung, tên quốc gia (trừ The USA, The UK), môn thể thao, bữa ăn, môn học.'
      ],
      examples: [
        'I have a cat. The cat is black.',
        'The sun rises in the east.',
        'She plays the violin very well.',
        'I like listening to music. (Không dùng mạo từ)',
        'He is an honest man.'
      ],
      tip: 'Lưu ý: "A university" (phát âm /ju:/ - phụ âm) nhưng "An umbrella" (phát âm /ʌ/ - nguyên âm). "An hour" (h câm) nhưng "A horse".'
    },
    questions: [
      {
        id: 1,
        text: 'He is ______ honest man.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 1
      },
      {
        id: 2,
        text: 'I have ______ apple and two bananas.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 1
      },
      {
        id: 3,
        text: '______ sun rises in the east.',
        options: ['A', 'An', 'The', 'x'],
        correctAnswer: 2
      },
      {
        id: 4,
        text: 'She is ______ most beautiful girl I know.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 2
      },
      {
        id: 5,
        text: 'I like ______ music very much.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 3
      },
      {
        id: 6,
        text: 'They live in ______ small house in the country.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 0
      },
      {
        id: 7,
        text: 'Can you play ______ piano?',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 2
      },
      {
        id: 8,
        text: 'He is ______ engineer.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 1
      },
      {
        id: 9,
        text: 'I go to ______ school by bus.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 3
      },
      {
        id: 10,
        text: '______ Nile is the longest river in the world.',
        options: ['A', 'An', 'The', 'x'],
        correctAnswer: 2
      },
      {
        id: 11,
        text: 'I saw _______ cat in the garden.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 0
      },
      {
        id: 12,
        text: 'He is _______ best student in the class.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 2
      },
      {
        id: 13,
        text: 'I have _______ umbrella.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 1
      },
      {
        id: 14,
        text: 'She is _______ doctor.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 0
      },
      {
        id: 15,
        text: 'I like _______ music.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 3
      },
      {
        id: 16,
        text: 'He lives in _______ London.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 3
      },
      {
        id: 17,
        text: 'I saw _______ elephant at the zoo.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 1
      },
      {
        id: 18,
        text: 'She is _______ engineer.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 1
      },
      {
        id: 19,
        text: 'I have _______ apple.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 1
      },
      {
        id: 20,
        text: 'He is _______ tall boy.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 0
      },
      {
        id: 21,
        text: 'I like _______ apples.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 3
      },
      {
        id: 22,
        text: 'She is _______ most beautiful girl.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 2
      },
      {
        id: 23,
        text: 'I saw _______ movie yesterday.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 0
      },
      {
        id: 24,
        text: 'He is _______ teacher.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 0
      },
      {
        id: 25,
        text: 'I have _______ idea.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 1
      },
      {
        id: 26,
        text: 'She is _______ honest person.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 1
      },
      {
        id: 27,
        text: 'I saw _______ UFO last night.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 0
      },
      {
        id: 28,
        text: 'He is _______ university student.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 0
      },
      {
        id: 29,
        text: 'I have _______ one-dollar bill.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 0
      },
      {
        id: 30,
        text: 'She is _______ European girl.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 0
      },
      {
        id: 31,
        text: 'I saw _______ old man in the street.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 1
      },
      {
        id: 32,
        text: 'He is _______ useful tool.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 0
      },
      {
        id: 33,
        text: 'I have _______ hour to finish the work.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 1
      },
      {
        id: 34,
        text: 'She is _______ unique person.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 0
      },
      {
        id: 35,
        text: 'I saw _______ cat in the garden.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 0
      },
      {
        id: 36,
        text: 'He is _______ best friend.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 2
      },
      {
        id: 37,
        text: 'I have _______ umbrella.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 1
      },
      {
        id: 38,
        text: 'She is _______ doctor.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 0
      },
      {
        id: 39,
        text: 'I like _______ music.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 3
      },
      {
        id: 40,
        text: 'He lives in _______ London.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 3
      },
      {
        id: 41,
        text: 'I saw _______ elephant at the zoo.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 1
      },
      {
        id: 42,
        text: 'She is _______ engineer.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 1
      },
      {
        id: 43,
        text: 'I have _______ apple.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 1
      },
      {
        id: 44,
        text: 'He is _______ tall boy.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 0
      },
      {
        id: 45,
        text: 'I like _______ apples.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 3
      },
      {
        id: 46,
        text: 'She is _______ most beautiful girl.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 2
      },
      {
        id: 47,
        text: 'I saw _______ movie yesterday.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 0
      },
      {
        id: 48,
        text: 'He is _______ teacher.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 0
      },
      {
        id: 49,
        text: 'I have _______ idea.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 1
      },
      {
        id: 50,
        text: 'She is _______ honest girl.',
        options: ['a', 'an', 'the', 'x'],
        correctAnswer: 1
      }
    ]
  },
  {
    id: 'tag-questions',
    title: 'Tag questions',
    theory: {
      title: 'Tag Questions (Câu hỏi đuôi)',
      rules: [
        '1. Quy tắc chung: Câu khẳng định -> Đuôi phủ định. Câu phủ định -> Đuôi khẳng định.',
        '2. Thì của đuôi phải giống thì của câu chính. Dùng trợ động từ (do, does, did, is, are, have, can, will...).',
        '3. Các trường hợp đặc biệt:',
        '   - I am... -> aren\'t I?',
        '   - Let\'s... -> shall we?',
        '   - Câu mệnh lệnh (Do it/Don\'t do it) -> will you?',
        '   - Everyone, someone, nobody... -> dùng đại từ "they".',
        '   - Nothing, something, everything... -> dùng đại từ "it".',
        '   - Câu có từ phủ định (never, seldom, hardly, no...) -> đuôi khẳng định.'
      ],
      examples: [
        'You are a student, aren\'t you?',
        'She doesn\'t like coffee, does she?',
        'Let\'s go for a walk, shall we?',
        'Everyone was happy, weren\'t they?',
        'He never smokes, does he?'
      ],
      tip: 'Cẩn thận: Với câu có "Nobody/No one", đuôi phải ở dạng KHẲNG ĐỊNH vì bản thân chủ ngữ đã mang nghĩa phủ định.'
    },
    questions: [
      {
        id: 1,
        text: 'You like English, ______?',
        options: ['don\'t you', 'do you', 'aren\'t you', 'isn\'t it'],
        correctAnswer: 0
      },
      {
        id: 2,
        text: 'She is a doctor, ______?',
        options: ['is she', 'isn\'t she', 'does she', 'doesn\'t she'],
        correctAnswer: 1
      },
      {
        id: 3,
        text: 'They haven\'t finished yet, ______?',
        options: ['have they', 'haven\'t they', 'do they', 'don\'t they'],
        correctAnswer: 0
      },
      {
        id: 4,
        text: 'He can swim, ______?',
        options: ['can he', 'can\'t he', 'does he', 'doesn\'t he'],
        correctAnswer: 1
      },
      {
        id: 5,
        text: 'I am late, ______?',
        options: ['am I', 'am not I', 'aren\'t I', 'don\'t I'],
        correctAnswer: 2
      },
      {
        id: 6,
        text: 'Let\'s go to the party, ______?',
        options: ['shall we', 'will we', 'do we', 'don\'t we'],
        correctAnswer: 0
      },
      {
        id: 7,
        text: 'Close the door, ______?',
        options: ['do you', 'don\'t you', 'will you', 'shall we'],
        correctAnswer: 2
      },
      {
        id: 8,
        text: 'There is a book on the table, ______?',
        options: ['is there', 'isn\'t there', 'is it', 'isn\'t it'],
        correctAnswer: 1
      },
      {
        id: 9,
        text: 'Nobody was there, ______?',
        options: ['were they', 'weren\'t they', 'was he', 'wasn\'t he'],
        correctAnswer: 0
      },
      {
        id: 10,
        text: 'You don\'t like coffee, ______?',
        options: ['do you', 'don\'t you', 'are you', 'aren\'t you'],
        correctAnswer: 0
      },
      {
        id: 11,
        text: 'You are a student, _______?',
        options: ['are you', 'aren\'t you', 'do you', 'don\'t you'],
        correctAnswer: 1
      },
      {
        id: 12,
        text: 'He doesn\'t like tea, _______?',
        options: ['does he', 'doesn\'t he', 'is he', 'isn\'t he'],
        correctAnswer: 0
      },
      {
        id: 13,
        text: 'She can swim, _______?',
        options: ['can she', 'can\'t she', 'is she', 'isn\'t she'],
        correctAnswer: 1
      },
      {
        id: 14,
        text: 'They went to school, _______?',
        options: ['do they', 'don\'t they', 'did they', 'didn\'t they'],
        correctAnswer: 3
      },
      {
        id: 15,
        text: 'I am right, _______?',
        options: ['am I', 'am not I', 'aren\'t I', 'are I'],
        correctAnswer: 2
      },
      {
        id: 16,
        text: 'He will come, _______?',
        options: ['will he', 'won\'t he', 'shall he', 'shan\'t he'],
        correctAnswer: 1
      },
      {
        id: 17,
        text: 'She has a car, _______?',
        options: ['has she', 'hasn\'t she', 'does she', 'doesn\'t she'],
        correctAnswer: 3
      },
      {
        id: 18,
        text: 'They don\'t know the answer, _______?',
        options: ['do they', 'don\'t they', 'did they', 'didn\'t they'],
        correctAnswer: 0
      },
      {
        id: 19,
        text: 'He is very happy, _______?',
        options: ['is he', 'isn\'t he', 'does he', 'doesn\'t he'],
        correctAnswer: 1
      },
      {
        id: 20,
        text: 'She didn\'t see him, _______?',
        options: ['did she', 'didn\'t she', 'does she', 'doesn\'t she'],
        correctAnswer: 0
      },
      {
        id: 21,
        text: 'They are playing football, _______?',
        options: ['are they', 'aren\'t they', 'do they', 'don\'t they'],
        correctAnswer: 1
      },
      {
        id: 22,
        text: 'He can\'t drive, _______?',
        options: ['can he', 'can\'t he', 'is he', 'isn\'t he'],
        correctAnswer: 0
      },
      {
        id: 23,
        text: 'She will be here, _______?',
        options: ['will she', 'won\'t she', 'shall she', 'shan\'t she'],
        correctAnswer: 1
      },
      {
        id: 24,
        text: 'They have finished, _______?',
        options: ['have they', 'haven\'t they', 'do they', 'don\'t they'],
        correctAnswer: 1
      },
      {
        id: 25,
        text: 'He is a doctor, _______?',
        options: ['is he', 'isn\'t he', 'does he', 'doesn\'t he'],
        correctAnswer: 1
      },
      {
        id: 26,
        text: 'You have a car, _______?',
        options: ['have you', 'haven\'t you', 'do you', 'don\'t you'],
        correctAnswer: 3
      },
      {
        id: 27,
        text: 'She doesn\'t like coffee, _______?',
        options: ['does she', 'doesn\'t she', 'is she', 'isn\'t she'],
        correctAnswer: 0
      },
      {
        id: 28,
        text: 'They can swim, _______?',
        options: ['can they', 'can\'t they', 'do they', 'don\'t they'],
        correctAnswer: 1
      },
      {
        id: 29,
        text: 'He went to the party, _______?',
        options: ['did he', 'didn\'t he', 'does he', 'doesn\'t he'],
        correctAnswer: 1
      },
      {
        id: 30,
        text: 'I am right, _______?',
        options: ['am I', 'am not I', 'aren\'t I', 'are I'],
        correctAnswer: 2
      },
      {
        id: 31,
        text: 'He will come, _______?',
        options: ['will he', 'won\'t he', 'shall he', 'shan\'t he'],
        correctAnswer: 1
      },
      {
        id: 32,
        text: 'She has a car, _______?',
        options: ['has she', 'hasn\'t she', 'does she', 'doesn\'t she'],
        correctAnswer: 3
      },
      {
        id: 33,
        text: 'They don\'t know the answer, _______?',
        options: ['do they', 'don\'t they', 'did they', 'didn\'t they'],
        correctAnswer: 0
      },
      {
        id: 34,
        text: 'He is very happy, _______?',
        options: ['is he', 'isn\'t he', 'does he', 'doesn\'t he'],
        correctAnswer: 1
      },
      {
        id: 35,
        text: 'She didn\'t see him, _______?',
        options: ['did she', 'didn\'t she', 'does she', 'doesn\'t she'],
        correctAnswer: 0
      },
      {
        id: 36,
        text: 'They are playing football, _______?',
        options: ['are they', 'aren\'t they', 'do they', 'don\'t they'],
        correctAnswer: 1
      },
      {
        id: 37,
        text: 'He can\'t drive, _______?',
        options: ['can he', 'can\'t he', 'is he', 'isn\'t he'],
        correctAnswer: 0
      },
      {
        id: 38,
        text: 'She will be here, _______?',
        options: ['will she', 'won\'t she', 'shall she', 'shan\'t she'],
        correctAnswer: 1
      },
      {
        id: 39,
        text: 'They have finished, _______?',
        options: ['have they', 'haven\'t they', 'do they', 'don\'t they'],
        correctAnswer: 1
      },
      {
        id: 40,
        text: 'He is a doctor, _______?',
        options: ['is he', 'isn\'t he', 'does he', 'doesn\'t he'],
        correctAnswer: 1
      },
      {
        id: 41,
        text: 'You like English, _______?',
        options: ['do you', 'don\'t you', 'are you', 'aren\'t you'],
        correctAnswer: 1
      },
      {
        id: 42,
        text: 'She is a doctor, _______?',
        options: ['is she', 'isn\'t she', 'does she', 'doesn\'t she'],
        correctAnswer: 1
      },
      {
        id: 43,
        text: 'They haven\'t finished yet, _______?',
        options: ['have they', 'haven\'t they', 'do they', 'don\'t they'],
        correctAnswer: 0
      },
      {
        id: 44,
        text: 'He can swim, _______?',
        options: ['can he', 'can\'t he', 'does he', 'doesn\'t he'],
        correctAnswer: 1
      },
      {
        id: 45,
        text: 'I am late, _______?',
        options: ['am I', 'am not I', 'aren\'t I', 'don\'t I'],
        correctAnswer: 2
      },
      {
        id: 46,
        text: 'Let\'s go to the party, _______?',
        options: ['shall we', 'will we', 'do we', 'don\'t we'],
        correctAnswer: 0
      },
      {
        id: 47,
        text: 'Close the door, _______?',
        options: ['do you', 'don\'t you', 'will you', 'shall we'],
        correctAnswer: 2
      },
      {
        id: 48,
        text: 'There is a book on the table, _______?',
        options: ['is there', 'isn\'t there', 'is it', 'isn\'t it'],
        correctAnswer: 1
      },
      {
        id: 49,
        text: 'Nobody was there, _______?',
        options: ['were they', 'weren\'t they', 'was he', 'wasn\'t he'],
        correctAnswer: 0
      },
      {
        id: 50,
        text: 'You don\'t like coffee, _______?',
        options: ['do you', 'don\'t you', 'are you', 'aren\'t you'],
        correctAnswer: 0
      }
    ]
  },
  {
    id: 'word-forms',
    title: 'Word forms',
    theory: {
      title: 'Word Forms (Từ loại)',
      rules: [
        '1. Noun (Danh từ): Thường đứng sau tính từ, mạo từ (a/an/the), từ chỉ định (this/that...), tính từ sở hữu (my, his...), hoặc làm chủ ngữ/tân ngữ.',
        '   - Hậu tố: -tion, -ment, -ness, -ity, -ance/ence, -er/or (chỉ người), -ship, -ism.',
        '2. Adjective (Tính từ): Đứng trước danh từ (Adj + N) hoặc đứng sau động từ "to be" và động từ chỉ tri giác (look, feel, seem, sound, taste, smell, become, get).',
        '   - Hậu tố: -ful, -less, -ive, -ous, -able/ible, -al, -ic, -y, -ed/ing.',
        '3. Verb (Động từ): Đứng sau chủ ngữ, sau trạng từ chỉ tần suất, hoặc sau trợ động từ.',
        '   - Hậu tố: -ize/ise, -en, -ate, -ify.',
        '4. Adverb (Trạng từ): Bổ nghĩa cho động từ thường (V + Adv), tính từ (Adv + Adj), hoặc một trạng từ khác. Thường có hậu tố -ly.'
      ],
      examples: [
        'Education (N) is important. (Chủ ngữ)',
        'She is a beautiful (Adj) girl (N). (Adj đứng trước N)',
        'He runs quickly (Adv). (Adv bổ nghĩa cho V)',
        'The weather is extremely (Adv) cold (Adj). (Adv bổ nghĩa cho Adj)',
        'They modernized (V) the building.'
      ],
      tip: 'Mẹo làm bài: Nhìn từ đứng TRƯỚC và SAU chỗ trống để xác định loại từ cần điền. Ví dụ: a/an/the + (Adj) + NOUN; be + ADJ; V + ADV.'
    },
    questions: [
      {
        id: 1,
        text: 'The film was very ______. We all liked it.',
        options: ['interest', 'interested', 'interesting', 'interestingly'],
        correctAnswer: 2
      },
      {
        id: 2,
        text: 'He is a very ______ person.',
        options: ['success', 'succeed', 'successful', 'successfully'],
        correctAnswer: 2
      },
      {
        id: 3,
        text: 'She sings ______.',
        options: ['beautiful', 'beauty', 'beautifully', 'beautify'],
        correctAnswer: 2
      },
      {
        id: 4,
        text: 'We need to find a ______ to this problem.',
        options: ['solve', 'solution', 'soluble', 'solving'],
        correctAnswer: 1
      },
      {
        id: 5,
        text: 'The ______ of the city is very fast.',
        options: ['develop', 'developer', 'development', 'developing'],
        correctAnswer: 2
      },
      {
        id: 6,
        text: 'He is ______ in learning history.',
        options: ['interest', 'interested', 'interesting', 'interestingly'],
        correctAnswer: 1
      },
      {
        id: 7,
        text: 'Please drive ______.',
        options: ['care', 'careful', 'carefully', 'careless'],
        correctAnswer: 2
      },
      {
        id: 8,
        text: 'The ______ was very difficult.',
        options: ['examine', 'examination', 'examiner', 'examining'],
        correctAnswer: 1
      },
      {
        id: 9,
        text: 'She is a ______ girl.',
        options: ['beauty', 'beautiful', 'beautifully', 'beautify'],
        correctAnswer: 1
      },
      {
        id: 10,
        text: 'He ______ in passing the exam.',
        options: ['success', 'succeed', 'successful', 'successfully'],
        correctAnswer: 1
      },
      {
        id: 11,
        text: 'He is a _______ driver.',
        options: ['care', 'careful', 'carefully', 'careless'],
        correctAnswer: 1
      },
      {
        id: 12,
        text: 'She speaks English _______.',
        options: ['fluent', 'fluently', 'fluency', 'fluenter'],
        correctAnswer: 1
      },
      {
        id: 13,
        text: 'The _______ of the city is beautiful.',
        options: ['beauty', 'beautiful', 'beautifully', 'beautify'],
        correctAnswer: 0
      },
      {
        id: 14,
        text: 'He is _______ in learning English.',
        options: ['interest', 'interested', 'interesting', 'interestingly'],
        correctAnswer: 1
      },
      {
        id: 15,
        text: 'She is a _______ girl.',
        options: ['beauty', 'beautiful', 'beautifully', 'beautify'],
        correctAnswer: 1
      },
      {
        id: 16,
        text: 'He works _______.',
        options: ['hard', 'hardly', 'harder', 'hardest'],
        correctAnswer: 0
      },
      {
        id: 17,
        text: 'The _______ of the project was successful.',
        options: ['complete', 'completion', 'completely', 'completing'],
        correctAnswer: 1
      },
      {
        id: 18,
        text: 'She is _______ at math.',
        options: ['good', 'well', 'better', 'best'],
        correctAnswer: 0
      },
      {
        id: 19,
        text: 'He is a _______ student.',
        options: ['intelligence', 'intelligent', 'intelligently', 'intelligenter'],
        correctAnswer: 1
      },
      {
        id: 20,
        text: 'The _______ of the book is interesting.',
        options: ['content', 'contain', 'containing', 'contained'],
        correctAnswer: 0
      },
      {
        id: 21,
        text: 'She is _______ with her results.',
        options: ['satisfy', 'satisfied', 'satisfactory', 'satisfaction'],
        correctAnswer: 1
      },
      {
        id: 22,
        text: 'He is a _______ man.',
        options: ['success', 'successful', 'successfully', 'succeed'],
        correctAnswer: 1
      },
      {
        id: 23,
        text: 'The _______ of the problem is difficult.',
        options: ['solve', 'solution', 'solving', 'solved'],
        correctAnswer: 1
      },
      {
        id: 24,
        text: 'She is _______ in music.',
        options: ['interest', 'interested', 'interesting', 'interestingly'],
        correctAnswer: 1
      },
      {
        id: 25,
        text: 'He works _______.',
        options: ['care', 'careful', 'carefully', 'careless'],
        correctAnswer: 2
      },
      {
        id: 26,
        text: 'The _______ of the city is very fast.',
        options: ['develop', 'developer', 'development', 'developing'],
        correctAnswer: 2
      },
      {
        id: 27,
        text: 'He is _______ in learning history.',
        options: ['interest', 'interested', 'interesting', 'interestingly'],
        correctAnswer: 1
      },
      {
        id: 28,
        text: 'Please drive _______.',
        options: ['care', 'careful', 'carefully', 'careless'],
        correctAnswer: 2
      },
      {
        id: 29,
        text: 'The _______ was very difficult.',
        options: ['examine', 'examination', 'examiner', 'examining'],
        correctAnswer: 1
      },
      {
        id: 30,
        text: 'She is a _______ girl.',
        options: ['beauty', 'beautiful', 'beautifully', 'beautify'],
        correctAnswer: 1
      },
      {
        id: 31,
        text: 'He _______ in passing the exam.',
        options: ['success', 'succeed', 'successful', 'successfully'],
        correctAnswer: 1
      },
      {
        id: 32,
        text: 'He is a _______ driver.',
        options: ['care', 'careful', 'carefully', 'careless'],
        correctAnswer: 1
      },
      {
        id: 33,
        text: 'She speaks English _______.',
        options: ['fluent', 'fluently', 'fluency', 'fluenter'],
        correctAnswer: 1
      },
      {
        id: 34,
        text: 'The _______ of the city is beautiful.',
        options: ['beauty', 'beautiful', 'beautifully', 'beautify'],
        correctAnswer: 0
      },
      {
        id: 35,
        text: 'He is _______ in learning English.',
        options: ['interest', 'interested', 'interesting', 'interestingly'],
        correctAnswer: 1
      },
      {
        id: 36,
        text: 'She is a _______ girl.',
        options: ['beauty', 'beautiful', 'beautifully', 'beautify'],
        correctAnswer: 1
      },
      {
        id: 37,
        text: 'He works _______.',
        options: ['hard', 'hardly', 'harder', 'hardest'],
        correctAnswer: 0
      },
      {
        id: 38,
        text: 'The _______ of the project was successful.',
        options: ['complete', 'completion', 'completely', 'completing'],
        correctAnswer: 1
      },
      {
        id: 39,
        text: 'She is _______ at math.',
        options: ['good', 'well', 'better', 'best'],
        correctAnswer: 0
      },
      {
        id: 40,
        text: 'He is a _______ student.',
        options: ['intelligence', 'intelligent', 'intelligently', 'intelligenter'],
        correctAnswer: 1
      },
      {
        id: 41,
        text: 'The _______ of the book is interesting.',
        options: ['content', 'contain', 'containing', 'contained'],
        correctAnswer: 0
      },
      {
        id: 42,
        text: 'She is _______ with her results.',
        options: ['satisfy', 'satisfied', 'satisfactory', 'satisfaction'],
        correctAnswer: 1
      },
      {
        id: 43,
        text: 'He is a _______ man.',
        options: ['success', 'successful', 'successfully', 'succeed'],
        correctAnswer: 1
      },
      {
        id: 44,
        text: 'The _______ of the problem is difficult.',
        options: ['solve', 'solution', 'solving', 'solved'],
        correctAnswer: 1
      },
      {
        id: 45,
        text: 'She is _______ in music.',
        options: ['interest', 'interested', 'interesting', 'interestingly'],
        correctAnswer: 1
      },
      {
        id: 46,
        text: 'He works _______.',
        options: ['care', 'careful', 'carefully', 'careless'],
        correctAnswer: 2
      },
      {
        id: 47,
        text: 'The _______ of the city is very fast.',
        options: ['develop', 'developer', 'development', 'developing'],
        correctAnswer: 2
      },
      {
        id: 48,
        text: 'He is _______ in learning history.',
        options: ['interest', 'interested', 'interesting', 'interestingly'],
        correctAnswer: 1
      },
      {
        id: 49,
        text: 'Please drive _______.',
        options: ['care', 'careful', 'carefully', 'careless'],
        correctAnswer: 2
      },
      {
        id: 50,
        text: 'The _______ was very difficult.',
        options: ['examine', 'examination', 'examiner', 'examining'],
        correctAnswer: 1
      }
    ]
  },
  {
    id: 'phrasal-verbs',
    title: 'Phrasal verbs',
    theory: {
      title: 'Common Phrasal Verbs (Cụm động từ)',
      rules: [
        '1. Look after = take care of (chăm sóc).',
        '2. Look for = search for (tìm kiếm).',
        '3. Look up = search for information in a book/dictionary (tra cứu).',
        '4. Turn off/on = stop/start a machine (tắt/mở máy móc).',
        '5. Turn up/down = increase/decrease volume (vặn to/nhỏ).',
        '6. Go on = continue (tiếp tục).',
        '7. Give up = stop doing something (từ bỏ).',
        '8. Take off = (plane) leave the ground / remove clothes (cất cánh / cởi đồ).',
        '9. Put off = postpone (hoãn lại).',
        '10. Put on = wear clothes (mặc đồ).',
        '11. Get over = recover from (vượt qua, hồi phục).',
        '12. Run out of = have no more of (hết, cạn kiệt).',
        '13. Go off = ring (alarm), explode (bomb), spoil (food) (reo, nổ, hỏng).',
        '14. Fill in = complete a form (điền vào đơn).',
        '15. Find out = discover information (tìm ra, khám phá).',
        '16. Carry out = perform a task (thực hiện).',
        '17. Show off = boast (khoe khoang).',
        '18. Try on = test clothes (thử đồ).',
        '19. Break down = stop working (hỏng hóc).',
        '20. Call off = cancel (hủy bỏ).',
        '21. Get along with = have a good relationship (hòa thuận với).',
        '22. Take up = start a hobby (bắt đầu một sở thích).',
        '23. Watch out = be careful (cẩn thận).',
        '24. Set up = establish (thiết lập, thành lập).'
      ],
      examples: [
        'She looks after her little brother when her parents are away.',
        'Don\'t give up your dreams, keep trying!',
        'The plane took off 20 minutes late due to bad weather.',
        'You should look up the new words in a dictionary.',
        'We have run out of milk.',
        'The alarm went off at 6 AM.',
        'Please fill in this application form.',
        'I need to find out what time the train leaves.',
        'They are carrying out a scientific experiment.',
        'He is always showing off his new car.',
        'Can I try on these shoes?',
        'My car broke down on the way to work.',
        'The meeting was called off because of the rain.',
        'I get along with my neighbors very well.',
        'He took up photography last year.',
        'Watch out! There\'s a car coming.'
      ],
      tip: 'Lời khuyên: Phrasal verbs có 2 loại chính: \n- Có thể tách rời (Separable): "Turn the light off" hoặc "Turn off the light". \n- Không thể tách rời (Inseparable): "Look after my brother" (KHÔNG dùng "Look my brother after"). \nLưu ý: Nếu tân ngữ là đại từ (me, you, him, her, it, us, them), nó PHẢI đứng giữa cụm động từ có thể tách rời (Ví dụ: "Turn it off" - ĐÚNG; "Turn off it" - SAI).'
    },
    questions: [
      {
        id: 1,
        text: 'Please ______ the lights before leaving.',
        options: ['turn on', 'turn off', 'look for', 'go on'],
        correctAnswer: 1,
        explanation: 'Turn off: Tắt (thiết bị điện). "Hãy tắt đèn trước khi rời đi."'
      },
      {
        id: 2,
        text: 'She ______ her mother very much.',
        options: ['looks after', 'looks like', 'looks for', 'looks at'],
        correctAnswer: 1,
        explanation: 'Look like: Trông giống. "Cô ấy trông rất giống mẹ cô ấy."'
      },
      {
        id: 3,
        text: 'Don\'t ______! You can do it.',
        options: ['give up', 'give in', 'give out', 'give away'],
        correctAnswer: 0,
        explanation: 'Give up: Từ bỏ. "Đừng từ bỏ! Bạn có thể làm được."'
      },
      {
        id: 4,
        text: 'He ______ his shoes before entering the house.',
        options: ['takes off', 'takes on', 'takes after', 'takes up'],
        correctAnswer: 0,
        explanation: 'Take off: Cởi (đồ, giày dép). "Anh ấy cởi giày trước khi vào nhà."'
      },
      {
        id: 5,
        text: 'We should ______ our environment.',
        options: ['look after', 'look for', 'look at', 'look up'],
        correctAnswer: 0,
        explanation: 'Look after: Chăm sóc, bảo vệ. "Chúng ta nên bảo vệ môi trường của mình."'
      },
      {
        id: 6,
        text: 'The bus ______ at 7 AM every day.',
        options: ['goes on', 'goes off', 'goes out', 'goes away'],
        correctAnswer: 1,
        explanation: 'Go off: (Chuông) reo, (xe) khởi hành. Trong ngữ cảnh này có nghĩa là xe buýt chạy.'
      },
      {
        id: 7,
        text: 'I am ______ my keys. Have you seen them?',
        options: ['looking for', 'looking after', 'looking at', 'looking up'],
        correctAnswer: 0,
        explanation: 'Look for: Tìm kiếm. "Tôi đang tìm chìa khóa của mình."'
      },
      {
        id: 8,
        text: 'Please ______ the radio. It\'s too loud.',
        options: ['turn up', 'turn down', 'turn on', 'turn off'],
        correctAnswer: 1,
        explanation: 'Turn down: Vặn nhỏ (âm lượng). "Làm ơn vặn nhỏ đài lại. Nó quá ồn."'
      },
      {
        id: 9,
        text: 'He ______ his father in character.',
        options: ['takes after', 'takes off', 'takes on', 'takes up'],
        correctAnswer: 0,
        explanation: 'Take after: Giống (ai đó về tính cách hoặc ngoại hình). "Anh ấy giống bố về tính cách."'
      },
      {
        id: 10,
        text: 'The meeting was ______ because of the rain.',
        options: ['put off', 'put on', 'put out', 'put up'],
        correctAnswer: 0,
        explanation: 'Put off: Trì hoãn. "Cuộc họp đã bị trì hoãn vì trời mưa."'
      },
      {
        id: 11,
        text: 'I _______ my keys. Have you seen them?',
        options: ['look for', 'look after', 'look up', 'look into'],
        correctAnswer: 0
      },
      {
        id: 12,
        text: 'She _______ her mother.',
        options: ['takes after', 'takes off', 'takes up', 'takes in'],
        correctAnswer: 0
      },
      {
        id: 13,
        text: 'The plane _______ at 8 AM.',
        options: ['takes after', 'takes off', 'takes up', 'takes in'],
        correctAnswer: 1
      },
      {
        id: 14,
        text: 'He _______ smoking last year.',
        options: ['gave up', 'gave in', 'gave out', 'gave away'],
        correctAnswer: 0
      },
      {
        id: 15,
        text: 'I _______ the light before I went to bed.',
        options: ['turned off', 'turned on', 'turned up', 'turned down'],
        correctAnswer: 0
      },
      {
        id: 16,
        text: 'She _______ the radio to hear the news.',
        options: ['turned off', 'turned on', 'turned up', 'turned down'],
        correctAnswer: 1
      },
      {
        id: 17,
        text: 'He _______ his shoes before entering the house.',
        options: ['took off', 'took after', 'took up', 'took in'],
        correctAnswer: 0
      },
      {
        id: 18,
        text: 'I _______ the word in the dictionary.',
        options: ['looked up', 'looked for', 'looked after', 'looked into'],
        correctAnswer: 0
      },
      {
        id: 19,
        text: 'She _______ her younger brother.',
        options: ['looks after', 'looks for', 'looks up', 'looks into'],
        correctAnswer: 0
      },
      {
        id: 20,
        text: 'He _______ the job offer.',
        options: ['turned down', 'turned up', 'turned off', 'turned on'],
        correctAnswer: 0
      },
      {
        id: 21,
        text: 'I _______ money. Can you lend me some?',
        options: ['ran out of', 'ran into', 'ran away', 'ran over'],
        correctAnswer: 0
      },
      {
        id: 22,
        text: 'She _______ a new hobby.',
        options: ['took up', 'took after', 'took off', 'took in'],
        correctAnswer: 0
      },
      {
        id: 23,
        text: 'He _______ the truth.',
        options: ['found out', 'found in', 'found up', 'found off'],
        correctAnswer: 0
      },
      {
        id: 24,
        text: 'I _______ my homework.',
        options: ['carried out', 'carried on', 'carried off', 'carried in'],
        correctAnswer: 0
      },
      {
        id: 25,
        text: 'She _______ her father.',
        options: ['takes after', 'takes off', 'takes up', 'takes in'],
        correctAnswer: 0
      },
      {
        id: 26,
        text: 'Please ______ the lights before leaving.',
        options: ['turn on', 'turn off', 'look for', 'go on'],
        correctAnswer: 1
      },
      {
        id: 27,
        text: 'She ______ her mother very much.',
        options: ['looks after', 'looks like', 'looks for', 'looks at'],
        correctAnswer: 1
      },
      {
        id: 28,
        text: 'Don\'t ______! You can do it.',
        options: ['give up', 'give in', 'give out', 'give away'],
        correctAnswer: 0
      },
      {
        id: 29,
        text: 'He ______ his shoes before entering the house.',
        options: ['takes off', 'takes on', 'takes after', 'takes up'],
        correctAnswer: 0
      },
      {
        id: 30,
        text: 'We should ______ our environment.',
        options: ['look after', 'look for', 'look at', 'look up'],
        correctAnswer: 0
      },
      {
        id: 31,
        text: 'The bus ______ at 7 AM every day.',
        options: ['goes on', 'goes off', 'goes out', 'goes away'],
        correctAnswer: 1
      },
      {
        id: 32,
        text: 'I am ______ my keys. Have you seen them?',
        options: ['looking for', 'looking after', 'looking at', 'looking up'],
        correctAnswer: 0
      },
      {
        id: 33,
        text: 'Please ______ the radio. It\'s too loud.',
        options: ['turn up', 'turn down', 'turn on', 'turn off'],
        correctAnswer: 1
      },
      {
        id: 34,
        text: 'He ______ his father in character.',
        options: ['takes after', 'takes off', 'takes on', 'takes up'],
        correctAnswer: 0
      },
      {
        id: 35,
        text: 'The meeting was ______ because of the rain.',
        options: ['put off', 'put on', 'put out', 'put up'],
        correctAnswer: 0
      },
      {
        id: 36,
        text: 'I _______ my keys. Have you seen them?',
        options: ['look for', 'look after', 'look up', 'look into'],
        correctAnswer: 0
      },
      {
        id: 37,
        text: 'She _______ her mother.',
        options: ['takes after', 'takes off', 'takes up', 'takes in'],
        correctAnswer: 0
      },
      {
        id: 38,
        text: 'The plane _______ at 8 AM.',
        options: ['takes after', 'takes off', 'takes up', 'takes in'],
        correctAnswer: 1
      },
      {
        id: 39,
        text: 'He _______ smoking last year.',
        options: ['gave up', 'gave in', 'gave out', 'gave away'],
        correctAnswer: 0
      },
      {
        id: 40,
        text: 'I _______ the light before I went to bed.',
        options: ['turned off', 'turned on', 'turned up', 'turned down'],
        correctAnswer: 0
      },
      {
        id: 41,
        text: 'She _______ the radio to hear the news.',
        options: ['turned off', 'turned on', 'turned up', 'turned down'],
        correctAnswer: 1
      },
      {
        id: 42,
        text: 'He _______ his shoes before entering the house.',
        options: ['took off', 'took after', 'took up', 'took in'],
        correctAnswer: 0
      },
      {
        id: 43,
        text: 'I _______ the word in the dictionary.',
        options: ['looked up', 'looked for', 'looked after', 'looked into'],
        correctAnswer: 0
      },
      {
        id: 44,
        text: 'She _______ her younger brother.',
        options: ['looks after', 'looks for', 'looks up', 'looks into'],
        correctAnswer: 0
      },
      {
        id: 45,
        text: 'He _______ the job offer.',
        options: ['turned down', 'turned up', 'turned off', 'turned on'],
        correctAnswer: 0
      },
      {
        id: 46,
        text: 'I _______ money. Can you lend me some?',
        options: ['ran out of', 'ran into', 'ran away', 'ran over'],
        correctAnswer: 0
      },
      {
        id: 47,
        text: 'She _______ a new hobby.',
        options: ['took up', 'took after', 'took off', 'took in'],
        correctAnswer: 0
      },
      {
        id: 48,
        text: 'He _______ the truth.',
        options: ['found out', 'found in', 'found up', 'found off'],
        correctAnswer: 0
      },
      {
        id: 49,
        text: 'I _______ my homework.',
        options: ['carried out', 'carried on', 'carried off', 'carried in'],
        correctAnswer: 0
      },
      {
        id: 50,
        text: 'She _______ her father.',
        options: ['takes after', 'takes off', 'takes up', 'takes in'],
        correctAnswer: 0
      }
    ]
  }
];
