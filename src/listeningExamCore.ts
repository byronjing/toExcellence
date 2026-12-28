export const LISTENING_BANK = "english-listening-mock-2026";
export const PREVIEW_SECONDS = 45;
export type ListeningQuestion = {
  number: number; stem: string; options: string[]; answer: string; explanation: string;
};
export type ListeningSegment = {
  section: string; title: string;
  turns: {voice: string; text: string}[]; questions: ListeningQuestion[];
};
export type ListeningPaper = {id:string; name:string; subtitle:string; segments:ListeningSegment[]};
export type Responses = Record<number,string>;
export const questionsFor = (paper:ListeningPaper) => paper.segments.flatMap(s=>s.questions);
export const listeningQuestionId = (paperId:string,n:number) => paperId+"-q"+String(n).padStart(2,"0");
export const countCorrect = (paper:ListeningPaper,answers:Responses) => questionsFor(paper).filter(q=>answers[q.number]===q.answer).length;
export const secondsRemaining = (elapsed:number) => Math.max(0,Math.ceil(PREVIEW_SECONDS-elapsed));
export const letter = (i:number) => String.fromCharCode(65+i);
export const formatTime = (s:number) => Number.isFinite(s) ? Math.floor(Math.max(0,s)/60)+":"+String(Math.floor(Math.max(0,s)%60)).padStart(2,"0") : "--:--";
