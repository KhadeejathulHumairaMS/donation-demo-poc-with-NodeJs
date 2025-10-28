import FAQClientPage from "./FaqPage";

const faqs = [
  { question: 'How do I donate?', answer: 'You can donate using UPI, card, or net banking via our secure portal.' },
  { question: 'Can I track my donations?', answer: 'Yes! We provide donation history and project impact reports.' },
  { question: 'Is my payment information safe?', answer: 'Absolutely. We use industry-standard encryption to protect your data.' },
  { question: 'Can I donate anonymously?', answer: 'Yes, you can choose to hide your name when making a donation.' },
  { question: 'How are donations used?', answer: 'All donations go directly to the selected project and are monitored for transparency.' }
]

export default async function FAQPage() {
  return (
    <FAQClientPage faqs={faqs} />
  );
}
