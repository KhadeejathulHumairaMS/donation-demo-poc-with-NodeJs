'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Upload, DollarSign, HelpCircle, X, Check, ArrowRight, Sparkles, SaudiRiyal } from 'lucide-react';

type ProjectData = {
    title: string;
    about: string;
    image: File | null;
    imagePreview: string | null;
    howItHelps: string;
    fundTarget: string;
    fundRaised: string;
    faqs: { question: string; answer: string }[];
};
const ProjectCreationPage = () => {
    const [currentStep, setCurrentStep] = useState(0);
    const [projectData, setProjectData] = useState<ProjectData>({
        title: '',
        about: '',
        image: null,
        imagePreview: null,
        howItHelps: '',
        fundTarget: '',
        fundRaised: '',
        faqs: [{ question: '', answer: '' }]
    });

    const steps = [
        { title: "Project Basics", icon: "📋", description: "Tell us about your amazing project" },
        { title: "Visual Story", icon: "🖼️", description: "Share the visual essence of your cause" },
        { title: "Impact Details", icon: "💫", description: "Show how you'll make a difference" },
        { title: "Funding Goals", icon: "💰", description: "Set your financial milestones" },
        { title: "FAQ & Launch", icon: "🚀", description: "Answer questions & go live" }
    ];
    const fundRaised = Number(projectData?.fundRaised ?? 0);
    const fundTarget = Number(projectData?.fundTarget ?? 1);

    const progress = Math.min((fundRaised / fundTarget) * 100, 100);
    const handleInputChange = (field: string, value: string) => {
        setProjectData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setProjectData(prev => ({
                ...prev,
                image: file,
                imagePreview: URL.createObjectURL(file)
            }));
        }
    };

    const addFAQ = () => {
        setProjectData(prev => ({
            ...prev,
            faqs: [...prev.faqs, { question: '', answer: '' }]
        }));
    };

    const removeFAQ = (index: number) => {
        setProjectData(prev => ({
            ...prev,
            faqs: prev.faqs.filter((_, i) => i !== index)
        }));
    };

    const updateFAQ = (index: number, field: string, value: string) => {
        setProjectData(prev => ({
            ...prev,
            faqs: prev.faqs.map((faq, i) =>
                i === index ? { ...faq, [field]: value } : faq
            )
        }));
    };

    const nextStep = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
        }
    };

    const prevStep = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleSubmit = () => {
        console.log('Project Data:', projectData);
        alert('🎉 Project created successfully! Your project is now live and ready to receive donations.');
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 py-6 sm:py-10 px-4 sm:px-6 lg:px-10 relative overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 pointer-events-none">
                {[...Array(6)].map((_, i) => (
                    <motion.div
                        key={i}
                        className={`absolute rounded-full opacity-10 ${i % 2 === 0 ? 'bg-blue-400' : 'bg-purple-400'
                            }`}
                        style={{
                            width: `${Math.random() * 100 + 50}px`,
                            height: `${Math.random() * 100 + 50}px`,
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            y: [0, -30, 0],
                            x: [0, 20, 0],
                            scale: [1, 1.1, 1],
                        }}
                        transition={{
                            duration: Math.random() * 5 + 5,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: Math.random() * 2,
                        }}
                    />
                ))}
            </div>

            <div className="max-w-4xl mx-auto relative z-10">
                {/* Header Section */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-12"
                >
                    <motion.h1
                        className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent mb-4"
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                    >
                        Create Your Impact Project
                    </motion.h1>
                    <motion.p
                        className="text-gray-600 text-base sm:text-lg max-w-xl sm:max-w-2xl mx-auto px-2"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                    >
                        Transform your vision into reality. Every great change starts with a single project that dares to make a difference.
                    </motion.p>

                    {/* Floating Icons */}
                    <div className="flex justify-center gap-4 mt-6">
                        {['✨', '🌟', '💝', '🚀'].map((emoji, i) => (
                            <motion.span
                                key={i}
                                className="text-2xl"
                                animate={{
                                    y: [0, -10, 0],
                                    rotate: [0, 5, -5, 0],
                                }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    delay: i * 0.5,
                                    ease: "easeInOut"
                                }}
                            >
                                {emoji}
                            </motion.span>
                        ))}
                    </div>
                </motion.div>

                {/* Progress Bar */}
                <motion.div
                    className="mb-8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                >
                    <div className="flex flex-wrap justify-center sm:justify-between items-center gap-4 sm:gap-6 mb-4">

                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                className="flex flex-col items-center relative"
                                whileHover={{ scale: 1.05 }}
                            >
                                <motion.div
                                    className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-semibold transition-all duration-300 ${index <= currentStep
                                        ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                                        : 'bg-gray-200 text-gray-500'
                                        }`}
                                    animate={index === currentStep ? {
                                        boxShadow: "0 0 20px rgba(59, 130, 246, 0.4)",
                                        scale: [1, 1.1, 1]
                                    } : {}}
                                    transition={{ duration: 2, repeat: Infinity }}
                                >
                                    {index < currentStep ? <Check size={20} /> : step.icon}
                                </motion.div>
                                <span className="text-xs text-gray-600 mt-2 text-center max-w-20">
                                    {step.title}
                                </span>

                                {index < steps.length - 1 && (
                                    <div className={`absolute top-6 left-12 w-16 h-0.5 transition-colors duration-500 ${index < currentStep ? 'bg-gradient-to-r from-blue-500 to-purple-600' : 'bg-gray-300'
                                        }`} />
                                )}
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Form Container */}
                <motion.div
                    className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-white/20"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9 }}
                >
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentStep}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                        >
                            {/* Step Content */}
                            <div className="mb-8">
                                <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-3">
                                    <span className="text-3xl">{steps[currentStep].icon}</span>
                                    {steps[currentStep].title}
                                </h2>
                                <p className="text-gray-600">{steps[currentStep].description}</p>
                            </div>

                            {/* Step 0: Project Basics */}
                            {currentStep === 0 && (
                                <div className="space-y-6">
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.1 }}
                                    >
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Project Title *
                                        </label>
                                        <input
                                            type="text"
                                            value={projectData.title}
                                            onChange={(e) => handleInputChange('title', e.target.value)}
                                            placeholder="Give your project an inspiring title..."
                                            className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors text-gray-800 bg-white/50 text-sm sm:text-base"
                                        />
                                    </motion.div>

                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.2 }}
                                    >
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            About the Project *
                                        </label>
                                        <textarea
                                            value={projectData.about}
                                            onChange={(e) => handleInputChange('about', e.target.value)}
                                            placeholder="Tell the world about your project's mission, goals, and the story behind it..."
                                            rows={5}
                                            className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors text-gray-800 bg-white/50 resize-none text-sm sm:text-base"
                                        />
                                    </motion.div>
                                </div>
                            )}

                            {/* Step 1: Image Upload */}
                            {currentStep === 1 && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="space-y-6"
                                >
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-4">
                                            Project Image *
                                        </label>

                                        {!projectData.imagePreview ? (
                                            <motion.div
                                                className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-blue-400 transition-colors cursor-pointer bg-gradient-to-br from-blue-50/50 to-purple-50/50"
                                                whileHover={{ scale: 1.02 }}
                                                whileTap={{ scale: 0.98 }}
                                            >
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={handleImageUpload}
                                                    className="hidden"
                                                    id="image-upload"
                                                />
                                                <label htmlFor="image-upload" className="cursor-pointer">
                                                    <motion.div
                                                        animate={{ y: [0, -5, 0] }}
                                                        transition={{ duration: 2, repeat: Infinity }}
                                                    >
                                                        <Upload size={48} className="mx-auto text-gray-400 mb-4" />
                                                    </motion.div>
                                                    <h3 className="text-lg font-semibold text-gray-700 mb-2">
                                                        Upload Your Project Image
                                                    </h3>
                                                    <p className="text-gray-500">
                                                        Choose a compelling image that represents your cause
                                                    </p>
                                                    <p className="text-sm text-gray-400 mt-2">
                                                        PNG, JPG, GIF up to 10MB
                                                    </p>
                                                </label>
                                            </motion.div>
                                        ) : (
                                            <div className="relative">
                                                <motion.img
                                                    src={projectData.imagePreview}
                                                    alt="Project preview"
                                                    className="w-full h-64 object-cover rounded-xl shadow-lg"
                                                    initial={{ opacity: 0, scale: 0.9 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                />
                                                <motion.button
                                                    onClick={() => handleInputChange('imagePreview', '')}
                                                    className="absolute top-4 right-4 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors"
                                                    whileHover={{ scale: 1.1 }}
                                                    whileTap={{ scale: 0.9 }}
                                                >
                                                    <X size={16} />
                                                </motion.button>
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            )}

                            {/* Step 2: Impact Details */}
                            {currentStep === 2 && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="space-y-6"
                                >
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            How This Project Helps *
                                        </label>
                                        <textarea
                                            value={projectData.howItHelps}
                                            onChange={(e) => handleInputChange('howItHelps', e.target.value)}
                                            placeholder="Describe the specific impact and benefits this project will have on the community or cause..."
                                            rows={5}
                                            className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors text-gray-800 bg-white/50 resize-none text-sm sm:text-base"
                                        />
                                    </div>

                                    <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl border border-blue-100">
                                        <h4 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                                            <Sparkles className="text-blue-500" size={20} />
                                            Pro Tip
                                        </h4>
                                        <p className="text-gray-600 text-sm">
                                            Be specific about your impact. Include numbers, timelines, and tangible outcomes.
                                            Donors want to know exactly how their contribution will make a difference.
                                        </p>
                                    </div>
                                </motion.div>
                            )}

                            {/* Step 3: Funding Goals */}
                            {currentStep === 3 && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="space-y-6"
                                >
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Target Amount *
                                            </label>
                                            <div className="relative">
                                                <SaudiRiyal className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                                                <input
                                                    type="number"
                                                    value={projectData.fundTarget}
                                                    onChange={(e) => handleInputChange('fundTarget', e.target.value)}

                                                    className="w-full px-3 pl-10 sm:pl-10 sm:px-4 py-2 sm:py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors text-gray-800 bg-white/50 text-sm sm:text-base"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Amount Raised So Far
                                            </label>
                                            <div className="relative">
                                                <SaudiRiyal className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                                                <input
                                                    type="number"
                                                    value={projectData.fundRaised}
                                                    onChange={(e) => handleInputChange('fundRaised', e.target.value)}

                                                    className="w-full px-3 pl-10 sm:pl-10 sm:px-4 py-2 sm:py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors text-gray-800 bg-white/50 text-sm sm:text-base"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {projectData.fundTarget && projectData.fundRaised && (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"
                                        >
                                            <h4 className="font-semibold text-gray-800 mb-3">Funding Progress</h4>
                                            <div className="relative">
                                                <div className="w-full bg-gray-200 rounded-full h-3">
                                                    <motion.div
                                                        className="bg-gradient-to-r from-green-400 to-blue-500 h-3 rounded-full"
                                                        initial={{ width: 0 }}
                                                        animate={{
                                                            width: `${progress}%`
                                                        }}
                                                        transition={{ duration: 1, delay: 0.5 }}
                                                    />
                                                </div>
                                                <p className="text-sm text-gray-600 mt-2">
                                                    {projectData.fundRaised} raised of {projectData.fundTarget} goal
                                                </p>
                                            </div>
                                        </motion.div>
                                    )}
                                </motion.div>
                            )}

                            {/* Step 4: FAQs */}
                            {currentStep === 4 && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="space-y-6"
                                >
                                    <div>
                                        <label className=" text-sm font-semibold text-gray-700 mb-4 flex items-center gap-2">
                                            <HelpCircle size={20} />
                                            Frequently Asked Questions
                                        </label>

                                        <div className="space-y-4">
                                            {projectData.faqs.map((faq, index) => (
                                                <motion.div
                                                    key={index}
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: index * 0.1 }}
                                                    className="bg-gray-50 p-4 rounded-xl border border-gray-200"
                                                >
                                                    <div className="flex justify-between items-start mb-3">
                                                        <h5 className="font-medium text-gray-700">FAQ #{index + 1}</h5>
                                                        {projectData.faqs.length > 1 && (
                                                            <motion.button
                                                                onClick={() => removeFAQ(index)}
                                                                className="text-red-500 hover:text-red-700 transition-colors"
                                                                whileHover={{ scale: 1.1 }}
                                                                whileTap={{ scale: 0.9 }}
                                                            >
                                                                <X size={16} />
                                                            </motion.button>
                                                        )}
                                                    </div>

                                                    <input
                                                        type="text"
                                                        value={faq.question}
                                                        onChange={(e) => updateFAQ(index, 'question', e.target.value)}
                                                        placeholder="Enter your question..."
                                                        className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors text-gray-800 bg-white/50 text-sm sm:text-base"
                                                    />

                                                    <textarea
                                                        value={faq.answer}
                                                        onChange={(e) => updateFAQ(index, 'answer', e.target.value)}
                                                        placeholder="Provide a detailed answer..."
                                                        rows={3}
                                                        className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors text-gray-800 bg-white/50 resize-none text-sm sm:text-base"
                                                    />
                                                </motion.div>
                                            ))}
                                        </div>

                                        <motion.button
                                            onClick={addFAQ}
                                            className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                        >
                                            <Plus size={16} />
                                            Add Another FAQ
                                        </motion.button>
                                    </div>
                                </motion.div>
                            )}
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation Buttons */}
                    <div className="flex justify-between sm:flex-row flex-col gap-2 items-center mt-8 pt-6 border-t border-gray-200">
                        <motion.button
                            onClick={prevStep}
                            disabled={currentStep === 0}
                            className={`px-6 py-3 rounded-xl font-semibold transition-all ${currentStep === 0
                                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                            whileHover={currentStep > 0 ? { scale: 1.02 } : {}}
                            whileTap={currentStep > 0 ? { scale: 0.98 } : {}}
                        >
                            Previous
                        </motion.button>

                        <div className="flex gap-3">
                            {currentStep < steps.length - 1 ? (
                                <motion.button
                                    onClick={nextStep}
                                    className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all shadow-lg flex items-center gap-2"
                                    whileHover={{ scale: 1.02, boxShadow: "0 8px 25px rgba(59, 130, 246, 0.3)" }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    Continue
                                    <ArrowRight size={16} />
                                </motion.button>
                            ) : (
                                <motion.button
                                    onClick={handleSubmit}
                                    className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold hover:from-green-600 hover:to-emerald-700 transition-all shadow-lg flex items-center gap-2"
                                    whileHover={{
                                        scale: 1.02,
                                        boxShadow: "0 8px 25px rgba(34, 197, 94, 0.3)"
                                    }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    🚀 Launch Project
                                </motion.button>
                            )}
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default ProjectCreationPage;