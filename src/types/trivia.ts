export interface TriviaQuestion {
  round: string;
  category: string;
  question: string;
  answer: string;
  /** Dollar value, or -1 once the question has been answered. */
  value: number;
}

export interface TriviaCategory {
  name: string;
  questions: TriviaQuestion[];
}

export interface TriviaShow {
  showNumber: string;
  /** Values are unparsed here, e.g. "$1,000". */
  questions: (Omit<TriviaQuestion, 'value'> & { value: string })[];
}
