import { useState } from "react";
import { useParams, Navigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { getTourPackageBySlug } from "@/lib/data/tourPackages";
import { Calendar, Users, Mail, Phone, Globe, MessageSquare, User } from "lucide-react";

const BookingPage = () => {
    const { slug } = useParams<{ slug: string }>();
    const tourPackage = slug ? getTourPackageBySlug(slug) : undefined;

    const [formData, setFormData] = useState({
        arrivalDate: "",
        totalPax: "",
        title: "Mr.",
        fullName: "",
        contactNo: "",
        email: "",
        nationality: "",
        message: ""
    });

    if (!tourPackage) {
        return <Navigate to="/tour-packages" replace />;
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Booking Inquiry Submitted:", formData);
        // Here you would typically send the data to an API
        alert("Thank you for your inquiry! We will get back to you soon.");
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="min-h-screen bg-[#f8fafc]">
            <Header />

            {/* Hero Section */}
            <section className="relative h-[50vh] min-h-[400px]">
                <div className="absolute inset-0">
                    <img
                        src={tourPackage.heroImage}
                        alt={tourPackage.name}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20" />
                </div>
            </section>

            {/* Booking Content Section */}
            <section className="py-16 md:py-20 px-4 relative z-10">
                <div className="container mx-auto max-w-4xl">
                    {/* Title Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mb-8 text-center"
                    >
                        <h1 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight leading-tight mb-4">
                            {tourPackage.name}
                        </h1>

                        {/* Breadcrumbs Section */}
                        <div className="flex items-center justify-center gap-3 text-slate-500 font-medium mb-6">
                            <Link to="/" className="text-blue-600 font-bold hover:opacity-80 transition-opacity">Home</Link>
                            <span>-</span>
                            <Link to="/tour-packages" className="text-blue-600 font-bold hover:opacity-80 transition-opacity">Packages</Link>
                        </div>

                        {/* Decorative Dots */}
                        <div className="flex justify-center gap-1.5 mb-2">
                            {[...Array(5)].map((_, i) => (
                                <div key={i} className="w-1.5 h-1.5 rounded-full bg-blue-900" />
                            ))}
                        </div>
                    </motion.div>

                    {/* Info Bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="flex flex-wrap items-center justify-center gap-4 md:gap-8 mb-8 bg-white/80 backdrop-blur-md p-4 md:p-6 rounded-2xl border border-slate-100 shadow-sm"
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                                <Calendar className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                                <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold leading-none mb-1">Duration</p>
                                <p className="text-sm font-bold text-slate-700">{tourPackage.duration}</p>
                            </div>
                        </div>
                        <div className="w-px h-8 bg-slate-200 hidden md:block" />
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center">
                                <Users className="w-5 h-5 text-orange-600" />
                            </div>
                            <div>
                                <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold leading-none mb-1">Capacity</p>
                                <p className="text-sm font-bold text-slate-700">Min {tourPackage.minPeople} Persons</p>
                            </div>
                        </div>
                        <div className="w-px h-8 bg-slate-200 hidden md:block" />
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center">
                                <span className="text-xs font-bold text-emerald-600">ID</span>
                            </div>
                            <div>
                                <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold leading-none mb-1">Reference</p>
                                <p className="text-sm font-bold text-slate-700">{tourPackage.refNo}</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="bg-white rounded-[32px] shadow-2xl shadow-blue-900/5 overflow-hidden border border-slate-100"
                    >
                        <div className="p-8 md:p-12">
                            <div className="mb-10">
                                <h2 className="text-3xl font-black text-slate-800 mb-3 tracking-tight">Plan Your Journey</h2>
                                <p className="text-slate-500 text-lg">Fill out the form below and our travel experts will customize the perfect trip for you.</p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    {/* Arrival Date */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                                            <Calendar className="w-4 h-4 text-blue-600" />
                                            Arrival Date.
                                        </label>
                                        <input
                                            type="date"
                                            name="arrivalDate"
                                            required
                                            value={formData.arrivalDate}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                                        />
                                    </div>

                                    {/* Total Pax */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                                            <Users className="w-4 h-4 text-blue-600" />
                                            Total No Of Pax.
                                        </label>
                                        <select
                                            name="totalPax"
                                            required
                                            value={formData.totalPax}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all appearance-none cursor-pointer"
                                        >
                                            <option value="">--select--</option>
                                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, "10+"].map(num => (
                                                <option key={num} value={num}>{num}</option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Full Name */}
                                    <div className="space-y-2 md:col-span-1">
                                        <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                                            <User className="w-4 h-4 text-blue-600" />
                                            Enter Full Name
                                        </label>
                                        <div className="flex gap-2">
                                            <select
                                                name="title"
                                                value={formData.title}
                                                onChange={handleChange}
                                                className="w-24 px-3 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all cursor-pointer"
                                            >
                                                <option value="Mr.">Mr.</option>
                                                <option value="Ms.">Ms.</option>
                                                <option value="Mrs.">Mrs.</option>
                                                <option value="Dr.">Dr.</option>
                                            </select>
                                            <input
                                                type="text"
                                                name="fullName"
                                                placeholder="Name"
                                                required
                                                value={formData.fullName}
                                                onChange={handleChange}
                                                className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                                            />
                                        </div>
                                    </div>

                                    {/* Contact No */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                                            <Phone className="w-4 h-4 text-blue-600" />
                                            Your Contact No.
                                        </label>
                                        <input
                                            type="tel"
                                            name="contactNo"
                                            placeholder="Contact No."
                                            required
                                            value={formData.contactNo}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                                        />
                                    </div>

                                    {/* Email */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                                            <Mail className="w-4 h-4 text-blue-600" />
                                            Your Email Address.
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            placeholder="Email Address"
                                            required
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                                        />
                                    </div>

                                    {/* Nationality */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                                            <Globe className="w-4 h-4 text-blue-600" />
                                            Your Nationality .
                                        </label>
                                        <select
                                            name="nationality"
                                            required
                                            value={formData.nationality}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all appearance-none cursor-pointer"
                                        >
                                            <option value="">-- Nationality Or Passport Issued Country --</option>
                                            <option value="Sri Lankan">Sri Lankan</option>
                                            <option value="British">British</option>
                                            <option value="American">American</option>
                                            <option value="Australian">Australian</option>
                                            <option value="Indian">Indian</option>
                                            <option value="German">German</option>
                                            <option value="French">French</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                </div>

                                {/* Message */}
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                                        <MessageSquare className="w-4 h-4 text-blue-600" />
                                        Enter your message.
                                    </label>
                                    <textarea
                                        name="message"
                                        placeholder="Enter your message"
                                        rows={4}
                                        value={formData.message}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all resize-none"
                                    />
                                </div>

                                <div className="flex justify-end pt-4">
                                    <button
                                        type="submit"
                                        className="group relative inline-flex items-center gap-3 px-8 py-3 bg-[#0ea5e9] text-white rounded-xl font-bold text-base hover:bg-[#0284c7] transition-all duration-300 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:-translate-y-0.5"
                                    >
                                        Enquire Now »
                                    </button>
                                </div>
                            </form>
                        </div>
                    </motion.div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default BookingPage;
