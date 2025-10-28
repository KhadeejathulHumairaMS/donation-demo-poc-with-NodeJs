"use client";
import { useState } from "react";
import CountUp from 'react-countup';

type NGO = {
    id: number;
    name: string;
    acronym: string;
    website: string;
    mobile: string;
    ngo_type: string;
    ngo_activity: string;
    socialMedia: string;
    city: string;
    status: "pending" | "accepted" | "rejected";
};

const initialNGOs: NGO[] = [
    {
        id: 1,
        name: "Helping Hands",
        acronym: " HH",
        website: "https://helpinghands.org",
        mobile: "9876543212",
        ngo_type: "Charity",
        ngo_activity: "Education",
        socialMedia: "https://instagram.com/helpinghands",
        city: "Riyadh",
        status: "pending",
    },
];

export default function AdminDashboard() {
    const [ngos, setNgos] = useState(initialNGOs);

    const handleAction = (id: number, action: "accepted" | "rejected") => {
        setNgos((prev) =>
            prev.map((ngo) =>
                ngo.id === id ? { ...ngo, status: action } : ngo
            )
        );
    };

    // Compute stats
    const totalNGOs = ngos.length;
    const acceptedNGOs = ngos.filter((n) => n.status === "accepted").length;
    const rejectedNGOs = ngos.filter((n) => n.status === "rejected").length;

    return (
        <main className="p-4 md:p-8 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 min-h-screen">
            {/* Header Section */}
            <div className="text-center mb-12">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-lg mb-6 transform hover:scale-110 transition-all duration-300">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.031 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 via-blue-800 to-purple-800 bg-clip-text text-transparent mb-4">
                    NGO Approval Dashboard
                </h1>
                <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                    Manage and review NGO applications with ease
                </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <div className="group bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl p-8 text-center transform hover:-translate-y-2 transition-all duration-300 border border-white/50">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl mx-auto mb-4 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H3m2 0h2M9 7h6m-6 4h6m-6 4h6" />
                        </svg>
                    </div>
                    <h3 className="text-gray-600 text-sm font-semibold uppercase tracking-wider mb-2">Total NGOs</h3>
                    <p className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                        <CountUp end={totalNGOs} duration={2} />
                    </p>
                </div>

                <div className="group bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl p-8 text-center transform hover:-translate-y-2 transition-all duration-300 border border-white/50">
                    <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl mx-auto mb-4 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h3 className="text-gray-600 text-sm font-semibold uppercase tracking-wider mb-2">Accepted</h3>
                    <p className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                        <CountUp end={acceptedNGOs} duration={2} />
                    </p>
                </div>

                <div className="group bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl p-8 text-center transform hover:-translate-y-2 transition-all duration-300 border border-white/50">
                    <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-pink-500 rounded-xl mx-auto mb-4 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </div>
                    <h3 className="text-gray-600 text-sm font-semibold uppercase tracking-wider mb-2">Rejected</h3>
                    <p className="text-4xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">
                        <CountUp end={rejectedNGOs} duration={2} />
                    </p>
                </div>
            </div>

            {/* Table Section */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/50 overflow-hidden">
                <div className="p-6 border-b border-gray-200/50">
                    <h2 className="text-2xl font-bold text-primary mb-2">NGO Applications</h2>
                    <p className="text-gray-600">Review and manage NGO registration requests</p>
                </div>
                
                <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <thead className="bg-primary text-white">
                            <tr>
                                <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">Name</th>
                                <th className="px-6 py-4 text-center text-sm font-semibold uppercase tracking-wider">Acronym</th>
                                <th className="px-6 py-4 text-center text-sm font-semibold uppercase tracking-wider">Website</th>
                                <th className="px-6 py-4 text-center text-sm font-semibold uppercase tracking-wider">Mobile Number</th>
                                <th className="px-6 py-4 text-center text-sm font-semibold uppercase tracking-wider">NGO Type</th>
                                <th className="px-6 py-4 text-center text-sm font-semibold uppercase tracking-wider">NGO Activity</th>
                                <th className="px-6 py-4 text-center text-sm font-semibold uppercase tracking-wider">Social Media</th>
                                <th className="px-6 py-4 text-center text-sm font-semibold uppercase tracking-wider">City</th>
                                <th className="px-6 py-4 text-center text-sm font-semibold uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-center text-sm font-semibold uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200/50">
                            {ngos.map((ngo, index) => (
                                <tr key={ngo.id} 
                                    className="group hover:bg-blue-50/50 transition-all duration-300 transform hover:scale-[1.01]"
                                    style={{ animationDelay: `${index * 100}ms` }}>
                                    <td className="px-6 py-4">
                                        <div className="font-semibold text-gray-900 group-hover:text-blue-700 transition-colors duration-200">
                                            {ngo.name}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800 group-hover:bg-blue-100 group-hover:text-blue-800 transition-colors duration-200">
                                            {ngo.acronym}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <a href={ngo.website} target="_blank" 
                                           className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-700 hover:bg-blue-200 hover:text-blue-900 transition-all duration-200 transform hover:scale-105">
                                            {ngo.website}
                                        </a>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-pink-100 text-pink-700 hover:bg-pink-200 hover:text-pink-900 transition-all duration-200 transform hover:scale-105">
                                            {ngo.mobile}
                                        </span>
                                    </td>
                                   
                                    <td className="px-6 py-4 text-center">
                                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-700">
                                            {ngo.ngo_type}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-700">
                                            {ngo.ngo_activity}
                                        </span>
                                    </td>
                                 <td className="px-6 py-4 text-center">
                                        <a href={ngo.socialMedia} target="_blank" 
                                           className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-700 hover:bg-blue-200 hover:text-blue-900 transition-all duration-200 transform hover:scale-105">
                                            {ngo.socialMedia}
                                        </a>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-orange-100 text-orange-700">
                                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                            {ngo.city}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className={`inline-flex items-center px-3 py-2 rounded-full text-sm font-semibold capitalize shadow-sm ${
                                            ngo.status === "accepted"
                                                ? "bg-green-100 text-green-800 ring-1 ring-green-600/20"
                                                : ngo.status === "rejected"
                                                ? "bg-red-100 text-red-800 ring-1 ring-red-600/20"
                                                : "bg-yellow-100 text-yellow-800 ring-1 ring-yellow-600/20 animate-pulse"
                                        }`}>
                                            {ngo.status === "accepted" && (
                                                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                </svg>
                                            )}
                                            {ngo.status === "rejected" && (
                                                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                                </svg>
                                            )}
                                            {ngo.status === "pending" && (
                                                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                            )}
                                            {ngo.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col sm:flex-row gap-2 justify-center">
                                            <button
                                                className="group flex items-center justify-center px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:from-green-600 hover:to-emerald-600 shadow-lg hover:shadow-xl focus:ring-green-500"
                                                onClick={() => handleAction(ngo.id, "accepted")}
                                                disabled={ngo.status !== "pending"}
                                            >
                                                <svg className="w-4 h-4 mr-1 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                </svg>
                                                Accept
                                            </button>
                                            <button
                                                className="group flex items-center justify-center px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none bg-gradient-to-r from-red-500 to-pink-500 text-white hover:from-red-600 hover:to-pink-600 shadow-lg hover:shadow-xl focus:ring-red-500"
                                                onClick={() => handleAction(ngo.id, "rejected")}
                                                disabled={ngo.status !== "pending"}
                                            >
                                                <svg className="w-4 h-4 mr-1 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                                </svg>
                                                Reject
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </main>
    );
}