export interface CourseItem {
  id: string;
  titleUrdu: string;
  titleEnglish: string;
  icon: string;
  descriptionUrdu: string;
  descriptionEnglish: string;
  detailsUrdu?: string[];
  detailsEnglish?: string[];
  recommendedAge?: string;
}

export interface StatItem {
  count: number;
  suffix: string;
  labelUrdu: string;
  labelEnglish: string;
  icon: string;
}

export interface FAQItem {
  questionUrdu: string;
  questionEnglish: string;
  answerUrdu: string;
  answerEnglish: string;
}

export interface DonationCategory {
  id: string;
  titleUrdu: string;
  titleEnglish: string;
  icon: string;
  descriptionUrdu: string;
}

export interface GalleryImage {
  id: string;
  titleUrdu: string;
  titleEnglish: string;
  category: 'madarsa' | 'classroom' | 'quran' | 'hostel';
  icon: string;
  aspectRatio?: string;
}
