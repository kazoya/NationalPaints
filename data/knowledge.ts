import type { KnowledgeAnswer } from "@/types";

export const sampleQuestions = [
  "من الدهانات الوطنية؟",
  "ما مجال مصانع الدهانات الوطنية؟",
  "كيف يعمل محرّك مشاريع مقاولات؟",
  "ماذا نعرف من الموقع فقط؟",
];

export const knowledgeAnswers: KnowledgeAnswer[] = [
  {
    id: "k1",
    question: "من الدهانات الوطنية؟",
    answer: "الدهانات الوطنية — مصانع الدهانات الوطنية. المجال المعلن: دهانات مشاريع ومقاولات. المصدر: https://nationalpaints.com/",
    citations: [{ title: "nationalpaints.com", note: "صفحة عامة / من نحن كما فُحصت" }],
  },
  {
    id: "k2",
    question: "ما مجال مصانع الدهانات الوطنية؟",
    answer: "دهانات مشاريع ومقاولات — مطابقة مواصفة مشروع لا تُرسل كعرض نهائي إلا بعد اعتمادك",
    citations: [{ title: "nationalpaints.com", note: "مجال معلن كما فُحص" }],
  },
  {
    id: "k3",
    question: "كيف يعمل محرّك مشاريع مقاولات؟",
    answer: "الاقتراح يظهر في اللوح. التنفيذ (سعر، عرض، زيارة) لا يتم إلا باعتماد مدير المبيعات. مطابقة مواصفة مشروع لا تُرسل كعرض نهائي إلا بعد اعتمادك",
    citations: [{ title: "هذا التصور", note: "صفحة المحرّك — بيانات تجريبية" }],
  },
  {
    id: "k4",
    question: "ماذا نعرف من الموقع فقط؟",
    answer: "الموقع العالمي ثقيل الخطوط. بطاقة المهندس بلا بريد — نستخدم الهاتف من الإكسل فقط. أرقام اللوح تجريبية.",
    citations: [{ title: "nationalpaints.com", note: "ما هو منشور فقط" }],
  },
];

export const fallbackKnowledgeAnswer: KnowledgeAnswer = {
  id: "fallback",
  question: "",
  answer: "لا إجابة من مصدر معتمد داخل هذا التصور. نعتذر بدل الاختراع. اسأل المبيعات أو راجع الموقع.",
  citations: [{ title: "قاعدة الصدق", note: "المصدر أو الاعتذار" }],
};
