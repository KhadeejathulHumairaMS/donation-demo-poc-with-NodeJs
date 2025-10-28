'use client';
import React, { useState, useRef, useEffect } from 'react';
import axios from "axios";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { Route } from 'lucide-react';
type params={
    email:string,
}
const OTPPage = () => {
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [isLoading, setIsLoading] = useState(false);
    const [isComplete, setIsComplete] = useState(false);
    const [error, setError] = useState('');
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
     const searchParams = useSearchParams()
      const router = useRouter();
     const email=searchParams.get("email")
    

    useEffect(() => {
        // Auto-focus first input on mount
        if (inputRefs.current[0]) {
            inputRefs.current[0].focus();
        }
    }, []);

    const handleChange = (index: number, value: string) => {
        if (value.length > 1) return; // Prevent multiple characters

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);
        setError('');

        // Auto-focus next input
        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }

        // Check if OTP is complete
        if (newOtp.every(digit => digit !== '')) {
            setIsComplete(true);
        } else {
            setIsComplete(false);
        }
    };
    const handleKeyDown = (
        index: number,
        e: React.KeyboardEvent<HTMLInputElement>
    ) => {
        if (e.key === "Backspace" && otp[index] === "" && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData("text").slice(0, 6);
        const newOtp = [...otp];

        for (let i = 0; i < pastedData.length && i < 6; i++) {
            if (/^\d$/.test(pastedData[i])) {
                newOtp[i] = pastedData[i];
            }
        }

        setOtp(newOtp);

        // Find last filled index safely
        const lastFilledIndex = [...newOtp]
            .map((digit, idx) => (digit !== "" ? idx : -1))
            .filter((idx) => idx !== -1)
            .pop() ?? -1;

        // Focus next input or stay at last
        const focusIndex = lastFilledIndex + 1 < 6 ? lastFilledIndex + 1 : 5;
        inputRefs.current[focusIndex]?.focus();

        if (newOtp.every((digit) => digit !== "")) {
            setIsComplete(true);
        }
    };


    const handleSubmit = async () => {

        if (!isComplete) {
            setError('Please enter all 6 digits');
            return;
        }

        setIsLoading(true);
        setError('');

        // Simulate API call
        try {
            const value:string=otp.join("")
            const response =axios.post(`http://localhost:8080/api/auth/verify-otp?email=${email}&otp=${value}`);
            // Simulate success/failure
            const userId=await (await response).data.userId

            if (userId) {
                // Success animation could go here
                router.push("/ngo-register");
                setOtp(['', '', '', '', '', '']);
                setIsComplete(false);
            } else {
                setError('Invalid OTP. Please try again.');
            }
        } catch (err) {
            setError('Something went wrong. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleResend = () => {
        setOtp(['', '', '', '', '', '']);
        setIsComplete(false);
        setError('');
        inputRefs.current[0]?.focus();
        // Here you would typically trigger a new OTP send
        alert('New OTP sent!');
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                {/* Main Card */}
                <div
                    className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 p-8 transform transition-all duration-500 hover:shadow-3xl"
                >
                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-lg transform transition-transform duration-300 hover:scale-105">
                            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                        </div>
                        <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-2">
                            Verify Your Account
                        </h1>
                        <p className="text-gray-600 text-sm leading-relaxed">
                            We've sent a 6-digit verification code to<br />
                            <span className="font-semibold text-gray-800">your registered email id</span>
                        </p>
                    </div>

                    {/* OTP Input Section */}
                    <div className="space-y-6">
                        {/* OTP Input Fields */}
                        <div className="flex justify-center gap-3">
                            {otp.map((digit, index) => (
                                <input
                                    key={index}
                                    ref={(el) => { inputRefs.current[index] = el; }}
                                    type="text"
                                    inputMode="numeric"
                                    maxLength={1}
                                    value={digit}
                                    onChange={(e) =>
                                        handleChange(index, e.target.value.replace(/\D/g, ""))
                                    }
                                    onKeyDown={(e) => handleKeyDown(index, e)}
                                    onPaste={handlePaste}
                                    className={[
                                        "w-12 h-12 text-center text-xl font-bold rounded-xl border-2",
                                        "transition-all duration-300 outline-none",
                                        digit
                                            ? "border-blue-500 bg-blue-50 text-blue-700 shadow-md transform scale-105"
                                            : "border-gray-200 bg-gray-50 text-gray-700 hover:border-gray-300",
                                        error ? "border-red-300 bg-red-50" : "",
                                        "focus:border-blue-500 focus:bg-blue-50 focus:shadow-lg focus:scale-105",
                                        "sm:w-14 sm:h-14 sm:text-2xl",
                                    ].join(" ")}
                                />
                            ))}

                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="text-red-500 text-sm text-center bg-red-50 border border-red-200 rounded-lg p-3 animate-pulse">
                                <svg className="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                {error}
                            </div>
                        )}

                        {/* Submit Button */}
                        <button
                            type="button"
                            onClick={handleSubmit}
                            disabled={!isComplete || isLoading}
                            className={`
                w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-300 
                transform focus:outline-none focus:ring-4 focus:ring-blue-300
                ${isComplete && !isLoading
                                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]'
                                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                }
              `}
                        >
                            {isLoading ? (
                                <div className="flex items-center justify-center gap-3">
                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                    <span>Verifying...</span>
                                </div>
                            ) : (
                                'Verify OTP'
                            )}
                        </button>
                    </div>

                    {/* Footer */}
                    <div className="mt-8 text-center">
                        <p className="text-gray-600 text-sm mb-4">
                            Didn't receive the code?
                        </p>
                        <button
                            onClick={handleResend}
                            className="text-blue-600 hover:text-blue-800 font-semibold text-sm transition-colors duration-200 hover:underline"
                        >
                            Resend OTP
                        </button>
                    </div>

                    {/* Timer (Optional) */}
                    <div className="mt-6 text-center">
                        <p className="text-xs text-gray-500">
                            Code expires in <span className="font-mono font-semibold">05:00</span>
                        </p>
                    </div>
                </div>

                {/* Additional Info */}
                <div className="mt-6 text-center">
                    <p className="text-xs text-gray-500">
                        Having trouble? Contact our{' '}
                        <button className="text-blue-600 hover:text-blue-800 underline transition-colors duration-200">
                            support team
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default OTPPage;