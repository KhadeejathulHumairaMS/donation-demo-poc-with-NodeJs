"use client";

interface FAQlist {
    question: string;
    answer: string;
    index: number;
    onclick: (index: number) => void;
    openIndex: number|null;
}

export default function FaqList({ question, answer, index, onclick, openIndex }: FAQlist) {
    return (

        <div className="border border-gray-200 rounded-lg shadow-sm">
            <button
                onClick={() => onclick(index)}
                className="w-full flex justify-between items-start p-4 sm:p-5 text-left text-primary font-medium text-lg">
                <span>{question}</span>
                <span className="text-xl ml-2">
                    {openIndex === index ? "−" : "+"}
                </span>
            </button>
            {openIndex === index && (
                <div className="px-4 sm:px-5 pb-4 text-gray-500  text-left">
                    {answer}
                </div>
            )}
        </div>
    )
}


