import Image from "next/image";
import Link from "next/link";

import { Projects } from "@/lib/propsProject";

export default function ProjectCard({ projects }: Projects) {
    return (
        <>
            {projects.map((proj) => {
                const percentage = Math.min((proj.raised / proj.goal) * 100, 100);

                return (
                    <div
                        key={proj.id}
                        className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col 
                                   w-full max-w-xs sm:max-w-sm lg:max-w-none mx-auto"
                    >
                        <div className="relative w-full h-40 sm:h-48 lg:h-56">
                            <Image
                                src={proj.image}
                                alt={proj.title}
                                fill
                                className="object-cover object-center"
                                sizes="(max-width: 640px) 100vw, 600px"
                            />
                        </div>
                        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                            <div>
                                <h3 className="text-lg sm:text-xl font-semibold text-primary mb-2">
                                    {proj.title}
                                </h3>
                                <p className="text-gray-600 text-sm sm:text-base mb-4">
                                    {proj.description}
                                </p>

                                {/* Progress Bar */}
                                <div className="mb-2">
                                    <div className="text-xs sm:text-sm text-gray-600 mb-1">
                                        Raised: ₹{proj.raised.toLocaleString()} / ₹{proj.goal.toLocaleString()}
                                    </div>
                                    <div className="w-full h-2 sm:h-3 bg-gray-200 rounded-full">
                                        <div
                                            className="h-full bg-button rounded-full transition-all duration-700"
                                            style={{ width: `${percentage}%` }}
                                        ></div>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-1 text-center mb-3 p-2">
                                <Link
                                    href={`/projects/${proj.slug}`}
                                    className="bg-primary hover:bg-button hover:text-white transform hover:-translate-y-1 transition duration-300 ease-in-out text-white text-xs sm:text-sm px-3 py-2 sm:px-4 sm:py-2 rounded"
                                >
                                    Know More
                                </Link>
                            </div>
                        </div>
                    </div>
                );
            })}
        </>
    );
}
