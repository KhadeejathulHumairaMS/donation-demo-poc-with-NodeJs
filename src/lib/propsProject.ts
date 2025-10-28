type faq={
    question: string;
    answer: string;
}
export type ProjectProps = {
  id: number;      
    title: string;
    slug: string;
    description: string;
    image: string;
    raised: number;
    goal: number;
    images: string[];
    howItHelps: string;
    faqs: faq[];
};

export type Projects= {
    projects: ProjectProps[];   }