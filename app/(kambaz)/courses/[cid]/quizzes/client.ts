import axios from "axios";
const axiosWithCredentials = axios.create({ withCredentials: true });
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const COURSES_API = `${HTTP_SERVER}/api/courses`;
const QUIZZES_API = `${HTTP_SERVER}/api/quizzes`;

export type Choice = { _id: string; text: string; correct: boolean };
export type QuestionType = "MULTIPLE_CHOICE" | "TRUE_FALSE" | "FILL_IN_BLANK";
export type Question = {
  _id: string;
  type: QuestionType;
  title: string;
  points: number;
  question: string;
  choices: Choice[];
  correctTrueFalse: boolean;
  possibleAnswers: string[];
};
export type Quiz = {
  _id: string;
  course: string;
  title: string;
  description: string;
  published: boolean;
  quizType: string;
  assignmentGroup: string;
  shuffleAnswers: boolean;
  timeLimit: number;
  multipleAttempts: boolean;
  howManyAttempts: number;
  showCorrectAnswers: string;
  accessCode: string;
  oneQuestionAtATime: boolean;
  webcamRequired: boolean;
  lockQuestionsAfterAnswering: boolean;
  dueDate?: string;
  availableDate?: string;
  untilDate?: string;
  questions: Question[];
};

export const quizPoints = (quiz: Quiz) =>
  quiz.questions.reduce((sum, q) => sum + (q.points || 0), 0);

export const findQuizzesForCourse = async (courseId: string) => {
  const { data } = await axiosWithCredentials.get(`${COURSES_API}/${courseId}/quizzes`);
  return data as Quiz[];
};
export const createQuizForCourse = async (courseId: string) => {
  const { data } = await axiosWithCredentials.post(`${COURSES_API}/${courseId}/quizzes`, {});
  return data as Quiz;
};
export const findQuizById = async (quizId: string) => {
  const { data } = await axiosWithCredentials.get(`${QUIZZES_API}/${quizId}`);
  return data as Quiz;
};
export const updateQuiz = async (quiz: Partial<Quiz> & { _id: string }) => {
  const { data } = await axiosWithCredentials.put(`${QUIZZES_API}/${quiz._id}`, quiz);
  return data as Quiz;
};
export const deleteQuiz = async (quizId: string) => {
  const { data } = await axiosWithCredentials.delete(`${QUIZZES_API}/${quizId}`);
  return data;
};

export type Attempt = {
  _id: string;
  quiz: string;
  user: string;
  course: string;
  answers: Record<string, string | boolean>;
  score: number;
  attemptNumber: number;
  submittedAt: string;
};
export const findMyLatestAttempt = async (quizId: string) => {
  const { data } = await axiosWithCredentials.get(`${QUIZZES_API}/${quizId}/attempts/latest`);
  return data as { count: number; latest: Attempt | null };
};
export const submitAttempt = async (quizId: string, answers: Record<string, string | boolean>) => {
  const { data } = await axiosWithCredentials.post(`${QUIZZES_API}/${quizId}/attempts`, { answers });
  return data as Attempt;
};
export const findMyCourseScores = async (courseId: string) => {
  const { data } = await axiosWithCredentials.get(`${COURSES_API}/${courseId}/quiz-attempts/latest`);
  return data as Record<string, number>;
};
