const LANGUAGE_RULES = [
  { language: 'Hungarian', flag: '🇭🇺', pattern: /\b(hungarian|magyar)\b/i },
  { language: 'English', flag: '🇬🇧', pattern: /\b(english)\b/i },
  { language: 'French', flag: '🇫🇷', pattern: /\b(french|français)\b/i },
  { language: 'Italian', flag: '🇮🇹', pattern: /\b(italian|italiano)\b/i },
  { language: 'Dutch', flag: '🇳🇱', pattern: /\b(dutch|nl|nederlands)\b/i },
  { language: 'German', flag: '🇩🇪', pattern: /\b(german|deutsch)\b/i },
  { language: 'Spanish', flag: '🇪🇸', pattern: /\b(spanish|español)\b/i },
  { language: 'Portuguese', flag: '🇵🇹', pattern: /\b(portuguese|português)\b/i },
  { language: 'Swedish', flag: '🇸🇪', pattern: /\b(swedish|svenska)\b/i },
  { language: 'Korean', flag: '🇰🇷', pattern: /\b(korean)\b/i },
  { language: 'Japanese', flag: '🇯🇵', pattern: /\b(japanese|manga)\b/i }
];

export function detectBookLanguage(book) {
  if (book?.language) {
    const found = LANGUAGE_RULES.find(
      (r) => r.language.toLowerCase() === book.language.toLowerCase()
    );
    return found || { language: book.language, flag: '🌍' };
  }
  const haystack = `${book?.tag || ''} ${book?.notes || ''}`;
  for (const rule of LANGUAGE_RULES) {
    if (rule.pattern.test(haystack)) {
      return { language: rule.language, flag: rule.flag };
    }
  }
  return { language: 'Unspecified / Other', flag: '📖' };
}

export function calculateLanguageAndPageStats(ledger) {
  const allBooks = Object.values(ledger.books || {});
  let totalPagesRead = 0;
  let totalPagesLogged = 0;
  const langMap = {};

  allBooks.forEach((bk) => {
    const pages = Number(bk.pages || 0);
    const isCompleted = bk.status === 'completed';
    totalPagesLogged += pages;
    if (isCompleted) totalPagesRead += pages;

    const { language, flag } = detectBookLanguage(bk);
    if (!langMap[language]) {
      langMap[language] = {
        language,
        flag,
        totalBooks: 0,
        completedBooks: 0,
        pagesRead: 0
      };
    }
    langMap[language].totalBooks += 1;
    if (isCompleted) {
      langMap[language].completedBooks += 1;
      langMap[language].pagesRead += pages;
    }
  });

  const languages = Object.values(langMap).sort(
    (a, b) => b.completedBooks - a.completedBooks || b.totalBooks - a.totalBooks
  );

  return {
    totalPagesRead,
    totalPagesLogged,
    languages
  };
}