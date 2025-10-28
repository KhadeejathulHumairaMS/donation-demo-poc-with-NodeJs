"use client";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect } from "react";

function Counter({ from, to, color }: { from: number; to: number; color: string }) {
    const count = useMotionValue(from);
    const rounded = useTransform(count, latest => Math.floor(latest));

    useEffect(() => {
        const controls = animate(count, to, { duration: 2, ease: "easeOut" });
        return controls.stop; // cleanup
    }, [count, to]);

    return <motion.div className={`text-2xl font-bold ${color}`}>{rounded}</motion.div>;
}

export default function DonatePage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const projectName =
        searchParams
            .get("project")
            ?.replace(/-/g, " ")
            .replace(/\b\w/g, (char) => char.toUpperCase()) || "The Project";

    // Mock login check (replace with your actual auth logic)
    const isLoggedIn = false; // change to true to test logged-in flow

    const [amount, setAmount] = useState<number | "">("");
    const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);

    const presetAmounts = [
        { value: 50, impact: "1 family/month" },
        { value: 100, impact: "2 families/month" },
        { value: 250, impact: "5 families/month" },
        { value: 500, impact: "10 families/month" }
    ];

    const handleSelectAmount = (value: number) => {
        setSelectedAmount(value);
        setAmount(value);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);

        // Simulate processing delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        if (!isLoggedIn) {
            router.push("/signup"); // Redirect to signup if not logged in
            return;
        }

        // Submit donation (replace with your API call)
        console.log("Donated:", amount, "SAR");
        router.push("/thank-you");
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#f4f4fc] to-[#e6e6f5] relative overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 opacity-50">
                <div className="absolute top-20 left-10 w-32 h-32 bg-button rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute top-40 right-20 w-24 h-24 bg-button rounded-full blur-2xl animate-pulse delay-1000"></div>
                <div className="absolute bottom-32 left-1/3 w-40 h-40 bg-button rounded-full blur-3xl animate-pulse delay-2000"></div>
            </div>

            <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-8">
                {/* Header Section */}
                <div className="text-center mb-12 max-w-4xl">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full mb-6 shadow-lg">
                        <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.293l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z" clipRule="evenodd" />
                        </svg>
                    </div>

                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary via-blue-700 to-cyan-600 bg-clip-text text-transparent mb-6 leading-tight">
                        Support {projectName}
                    </h1>

                    <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto">
                        Join us in providing clean drinking water to those in need across Saudi Arabia and beyond.
                        Every donation creates lasting impact in communities that need it most.
                    </p>

                    {/* Impact Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-8">
                        <div className="bg-white/70 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-white/20">
                            <Counter from={0} to={2847} color="text-blue-600" />
                            <div className="text-sm text-gray-600">People Helped</div>
                        </div>
                        <div className="bg-white/70 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-white/20">
                            <Counter from={0} to={156} color="text-green-600" />
                            <div className="text-sm text-gray-600">Projects Completed</div>
                        </div>
                        <div className="bg-white/70 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-white/20 col-span-2 md:col-span-1">
                            <Counter from={0} to={98} color="text-purple-600" />
                            <div className="text-sm text-gray-600">Funds to Impact</div>
                        </div>
                    </div>
                </div>

                {/* Donation Form */}
                <div className="w-full max-w-lg">
                    <form
                        onSubmit={handleSubmit}
                        className="bg-white/80 backdrop-blur-lg shadow-2xl rounded-3xl p-8 border border-white/20 space-y-8"
                    >
                        {/* Amount Selection */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-800 mb-2">Choose Your Impact</h2>
                            <p className="text-gray-600 mb-6">Select an amount to see the difference you'll make</p>

                            <div className="grid grid-cols-2 gap-4 mb-6">
                                {presetAmounts.map((preset) => (
                                    <button
                                        key={preset.value}
                                        type="button"
                                        onClick={() => handleSelectAmount(preset.value)}
                                        className={`group relative p-4 rounded-2xl border-2 transition-all duration-300 transform hover:scale-105 ${selectedAmount === preset.value
                                                ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white border-blue-500 shadow-lg shadow-blue-200"
                                                : "bg-white border-gray-200 hover:border-blue-300 hover:shadow-lg"
                                            }`}
                                    >
                                        <div className={`text-xl font-bold ${selectedAmount === preset.value ? 'text-white' : 'text-gray-800'}`}>
                                            {preset.value} SAR
                                        </div>
                                        <div className={`text-sm ${selectedAmount === preset.value ? 'text-blue-100' : 'text-gray-500'} wrap-anywhere`}>
                                            {preset.impact}
                                        </div>

                                        {/* Selection indicator */}
                                        {selectedAmount === preset.value && (
                                            <div className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-lg">
                                                <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                </svg>
                                            </div>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Custom Amount */}
                        <div>
                            <label htmlFor="customAmount" className="block text-lg font-semibold text-gray-800 mb-3">
                                Or Enter Custom Amount
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <span className="text-gray-500 text-lg font-semibold">SAR</span>
                                </div>
                                <input
                                    type="number"
                                    id="customAmount"
                                    min="1"
                                    value={amount === "" ? "" : amount}
                                    onChange={(e) => {
                                        setSelectedAmount(null);
                                        setAmount(Number(e.target.value) || "");
                                    }}
                                    className="block w-full pl-16 pr-4 py-4 text-lg font-semibold rounded-2xl border-2 border-gray-200 focus:ring-4 focus:ring-blue-100 focus:border-blue-400 transition-all duration-300 bg-white/50 backdrop-blur-sm"
                                    placeholder="Enter amount"
                                />
                            </div>
                        </div>

                        {/* Impact Preview */}
                        {amount && amount > 0 && (
                            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-100">
                                <h3 className="text-lg font-semibold text-gray-800 mb-2">Your Impact</h3>
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-600">Families supported for 1 month:</span>
                                    <span className="text-2xl font-bold text-blue-600">
                                        {Math.floor((amount as number) / 50)}
                                    </span>
                                </div>
                                <div className="mt-2 text-sm text-gray-500">
                                    Your {amount} SAR donation provides clean water access
                                </div>
                            </div>
                        )}

                        {/* Trust Indicators */}
                        <div className="flex items-center justify-center space-x-6 py-4 border-t border-gray-100">
                            <div className="flex items-center space-x-2 text-sm text-gray-600">
                                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.293l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z" clipRule="evenodd" />
                                </svg>
                                <span>Secure</span>
                            </div>
                            <div className="flex items-center space-x-2 text-sm text-gray-600">
                                <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                                <span>Verified</span>
                            </div>
                            <div className="flex items-center space-x-2 text-sm text-gray-600">
                                <svg className="w-5 h-5 text-purple-500" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span>100% Impact</span>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={!amount || amount <= 0 || isProcessing}
                            className={`w-full py-4 px-6 rounded-2xl text-lg font-bold transition-all duration-300 transform ${!amount || amount <= 0 || isProcessing
                                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                                    : "bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:from-blue-600 hover:to-cyan-600 hover:scale-105 shadow-lg hover:shadow-xl"
                                }`}
                        >
                            {isProcessing ? (
                                <div className="flex items-center justify-center space-x-2">
                                    <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    <span>Processing...</span>
                                </div>
                            ) : (
                                `Donate ${amount ? `${amount} SAR` : ""} Now`
                            )}
                        </button>

                        {!isLoggedIn && (
                            <p className="text-center text-sm text-gray-500 mt-4">
                                You'll be asked to create an account to complete your donation
                            </p>
                        )}
                    </form>
                </div>

                {/* Additional Info */}
                <div className="mt-12 text-center max-w-2xl">
                    <p className="text-gray-600 mb-4">
                        Your donation is tax-deductible. You'll receive a receipt via email.
                    </p>
                    <div className="flex items-center justify-center space-x-8 text-sm text-gray-500">
                        <span>🔒 256-bit SSL Encrypted</span>
                        <span>📧 Instant Receipt</span>
                        <span>📊 Impact Reports</span>
                    </div>
                </div>
            </div>
        </div>
    );
}