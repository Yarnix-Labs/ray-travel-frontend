import { useState } from "react";
import { useParams, Navigate, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { getTourPackageBySlug } from "@/lib/data/tourPackages";
import { Calendar, Users, Mail, Phone, Globe, MessageSquare, User } from "lucide-react";
import { usePublicTourPackageBySlug, useSendCreateBooking } from "@/hooks/usePublicData";
import PageLoader from "@/components/PageLoader";
import { AxiosError } from "axios";

const BookingPage = () => {
    const { slug } = useParams<{ slug: string }>();
    const navigate = useNavigate();


    // ✅ All hooks must be called before any conditional returns
    const { data: tourPackage, isLoading, error } = usePublicTourPackageBySlug(slug);
    
    const [formData, setFormData] = useState({
        arrivalDate: "",
        totalPax: "",
        title: "Mr.",
        fullName: "",
        contactNo: "",
        email: "",
        country: "",
        message: ""
    });

    const [fieldErrors, setFieldErrors] = useState<{
        arrivalDate?: string;
        totalPax?: string;
        fullName?: string;
        contactNo?: string;
        email?: string;
        country?: string;
        message?: string;
    }>({});

    const { mutate, isPending, isSuccess, isError, error: bookingError } = useSendCreateBooking();

    // Conditional returns AFTER all hooks
    if (isLoading) {
        return (
            <div className="min-h-screen bg-background">
                <Header />
                <PageLoader />
            </div>
        );
    }

    if (error || !tourPackage) {
        return <Navigate to="/tour-packages" replace />;
    }

    // Validation functions
    const validateArrivalDate = (date: string): string | undefined => {
        if (!date.trim()) {
            return "Arrival date is required";
        }
        const selectedDate = new Date(date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (selectedDate < today) {
            return "Arrival date cannot be in the past";
        }
        return undefined;
    };

    const validateTotalPax = (pax: string): string | undefined => {
        if (!pax.trim()) {
            return "Total number of passengers is required";
        }
        const numPax = pax === "10+" ? 10 : Number(pax);
        if (isNaN(numPax) || numPax < 1) {
            return "Please select a valid number of passengers";
        }
        return undefined;
    };

    const validateFullName = (name: string): string | undefined => {
        if (!name.trim()) {
            return "Full name is required";
        }
        if (name.trim().length < 2) {
            return "Full name must be at least 2 characters";
        }
        return undefined;
    };

    const validatePhone = (phone: string): string | undefined => {
        if (!phone.trim()) {
            return "Phone number is required";
        }
        // Phone must start with + and have country code (at least 2 digits after +)
        const phoneRegex = /^\+[1-9]\d{1,14}$/;
        if (!phoneRegex.test(phone.trim())) {
            return "Phone number must start with + and include country code (e.g., +94771234567)";
        }
        return undefined;
    };

    const validateEmail = (email: string): string | undefined => {
        if (!email.trim()) {
            return "Email is required";
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return "Please enter a valid email address (e.g., john@example.com)";
        }
        return undefined;
    };

    const validateCountry = (country: string): string | undefined => {
        if (!country.trim()) {
            return "Country is required";
        }
        return undefined;
    };

    const validateMessage = (message: string): string | undefined => {
        if (!message.trim()) {
            return "Message is required";
        }
        if (message.trim().length < 10) {
            return "Message must be at least 10 characters";
        }
        return undefined;
    };

    const handleFieldChange = (field: keyof typeof formData, value: string) => {
        setFormData({ ...formData, [field]: value });
        // Clear error for this field when user starts typing
        if (fieldErrors[field]) {
            setFieldErrors({ ...fieldErrors, [field]: undefined });
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        handleFieldChange(name as keyof typeof formData, value);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Validate all fields
        const errors: typeof fieldErrors = {};
        
        const arrivalDateError = validateArrivalDate(formData.arrivalDate);
        if (arrivalDateError) errors.arrivalDate = arrivalDateError;

        const totalPaxError = validateTotalPax(formData.totalPax);
        if (totalPaxError) errors.totalPax = totalPaxError;

        const fullNameError = validateFullName(formData.fullName);
        if (fullNameError) errors.fullName = fullNameError;

        const phoneError = validatePhone(formData.contactNo);
        if (phoneError) errors.contactNo = phoneError;

        const emailError = validateEmail(formData.email);
        if (emailError) errors.email = emailError;

        const countryError = validateCountry(formData.country);
        if (countryError) errors.country = countryError;

        const messageError = validateMessage(formData.message);
        if (messageError) errors.message = messageError;

        // If there are errors, set them and stop submission
        if (Object.keys(errors).length > 0) {
            setFieldErrors(errors);
            return;
        }

        // Clear any previous errors
        setFieldErrors({});

        // Prepare payload for API
        const passengers = formData.totalPax === "10+" ? 10 : Number(formData.totalPax);
        const fullNameWithTitle = `${formData.title} ${formData.fullName}`.trim();

        // Convert date string to ISO-8601 DateTime format (backend expects full DateTime)
        // Format: "2026-02-26" -> "2026-02-26T00:00:00.000Z"
        // Create date at midnight UTC to avoid timezone issues
        const arrivalDateISO = formData.arrivalDate 
            ? `${formData.arrivalDate}T00:00:00.000Z`
            : '';

        const bookingPayload = {
            tourPackageId: tourPackage.id,
            name: fullNameWithTitle,
            country: formData.country,
            phoneNumber: formData.contactNo.trim(),
            passengers: passengers,
            email: formData.email.trim(),
            whatsapp: formData.contactNo.trim(), // Using same number for WhatsApp
            clientMessage: formData.message.trim(),
            arrivalDate: arrivalDateISO,
        };

        console.log("📤 Sending booking inquiry with payload:", bookingPayload);

        mutate(bookingPayload, {
            onSuccess: () => {
                // Reset form and errors
                setFormData({
                    arrivalDate: "",
                    totalPax: "",
                    title: "Mr.",
                    fullName: "",
                    contactNo: "",
                    email: "",
                    country: "",
                    message: ""
                });
                setFieldErrors({});
            },
            onError: (err) => {
                console.error("❌ Booking form error:", err);
            },
        });
    };

    // Extract error message from Axios error
    const getErrorMessage = () => {
        if (bookingError) {
            const axiosError = bookingError as AxiosError<{ 
                message?: string; 
                error?: string | { 
                    code?: string; 
                    fields?: Array<{ field?: string; message?: string; [key: string]: any }> 
                };
                [key: string]: any;
            }>;
            
            if (axiosError.response?.data) {
                const errorData = axiosError.response.data;
                console.log("🔍 Full error response:", errorData);
                
                // Handle validation errors with fields array
                if (errorData.error && typeof errorData.error === 'object' && errorData.error !== null) {
                    const errorObj = errorData.error as any;
                    if (Array.isArray(errorObj.fields) && errorObj.fields.length > 0) {
                        const fieldErrors = errorObj.fields.map((f: any) => {
                            const fieldName = f.field || f.path || 'Field';
                            const fieldMessage = f.message || f.msg || 'Invalid value';
                            return `${fieldName}: ${fieldMessage}`;
                        }).join('; ');
                        return `Validation failed: ${fieldErrors}`;
                    }
                }
                 
                // Fallback to message or error string
                return errorData.message || 
                       (typeof errorData.error === 'string' ? errorData.error : 
                        (typeof errorData.error === 'object' && errorData.error?.code ? 
                         `Error ${errorData.error.code}: ${errorData.message || 'Validation failed'}` : 
                         axiosError.message)) || 
                       "Failed to submit booking. Please try again.";
            }
            return axiosError.message || "Failed to submit booking. Please try again.";
        }
        return "";
    };

    return (
        <div className="min-h-screen bg-[#f8fafc]">
            <Header />

            {/* Hero Section - same responsive heights as blog */}
            <section className="relative h-[40vh] min-h-[260px] sm:min-h-[320px] md:h-[50vh] md:min-h-[400px]">
                <div className="absolute inset-0">
                    <img
                        src={tourPackage.heroImage}
                        alt={tourPackage.name}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20" />
                </div>
            </section>

            {/* Booking Content Section - same padding scale as blog */}
            <section className="py-10 sm:py-14 md:py-16 lg:py-20 px-4 relative z-10">
                <div className="container mx-auto max-w-4xl">
                    {/* Title Section - blog-style responsive font sizes */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mb-6 sm:mb-8 text-center"
                    >
                        <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black text-slate-900 uppercase tracking-tight leading-tight mb-3 sm:mb-4">
                            {tourPackage.name}
                        </h1>

                        {/* Breadcrumbs - same as blog back link size */}
                        <div className="flex items-center justify-center gap-2 sm:gap-3 text-slate-500 font-medium mb-4 sm:mb-6 text-xs sm:text-sm">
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

                    {/* Info Bar - stacks on small screens, blog-style text sizes */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-8 mb-6 sm:mb-8 bg-white/80 backdrop-blur-md p-3 sm:p-4 md:p-6 rounded-xl sm:rounded-2xl border border-slate-100 shadow-sm"
                    >
                        <div className="flex items-center gap-2.5 sm:gap-3 w-full sm:w-auto justify-center sm:justify-start">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                                <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                            </div>
                            <div className="min-w-0">
                                <p className="text-[10px] sm:text-xs uppercase tracking-wider text-slate-400 font-bold leading-none mb-0.5 sm:mb-1">Duration</p>
                                <p className="text-xs sm:text-sm font-bold text-slate-700">{tourPackage.packageDuration}</p>
                            </div>
                        </div>
                        <div className="w-px h-8 bg-slate-200 hidden sm:block shrink-0" />
                        <div className="flex items-center gap-2.5 sm:gap-3 w-full sm:w-auto justify-center sm:justify-start">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-orange-50 flex items-center justify-center shrink-0">
                                <Users className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600" />
                            </div>
                            <div className="min-w-0">
                                <p className="text-[10px] sm:text-xs uppercase tracking-wider text-slate-400 font-bold leading-none mb-0.5 sm:mb-1">Capacity</p>
                                <p className="text-xs sm:text-sm font-bold text-slate-700">Min {tourPackage.minPeople} Persons</p>
                            </div>
                        </div>
                        <div className="w-px h-8 bg-slate-200 hidden sm:block shrink-0" />
                        <div className="flex items-center gap-2.5 sm:gap-3 w-full sm:w-auto justify-center sm:justify-start">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-emerald-50 flex items-center justify-center shrink-0">
                                <span className="text-[10px] sm:text-xs font-bold text-emerald-600">ID</span>
                            </div>
                            <div className="min-w-0">
                                <p className="text-[10px] sm:text-xs uppercase tracking-wider text-slate-400 font-bold leading-none mb-0.5 sm:mb-1">Reference</p>
                                <p className="text-xs sm:text-sm font-bold text-slate-700">{tourPackage.tourRefNumber}</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="bg-white rounded-2xl sm:rounded-3xl md:rounded-[32px] shadow-2xl shadow-blue-900/5 overflow-hidden border border-slate-100"
                    >
                        <div className="p-4 sm:p-6 md:p-8 lg:p-12">
                            <div className="mb-6 sm:mb-8 md:mb-10">
                                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-800 mb-2 sm:mb-3 tracking-tight">Plan Your Journey</h2>
                                <p className="text-slate-500 text-sm sm:text-base md:text-lg">Fill out the form below and our travel experts will customize the perfect trip for you.</p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 md:gap-8">
                                    {/* Arrival Date */}
                                    <div className="space-y-1.5 sm:space-y-2">
                                        <label className="text-xs sm:text-sm font-semibold text-slate-700 flex items-center gap-2">
                                            <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600 shrink-0" />
                                            Arrival Date *
                                        </label>
                                        <input
                                            type="date"
                                            name="arrivalDate"
                                            value={formData.arrivalDate}
                                            onChange={handleChange}
                                            className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base bg-slate-50 border rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all ${
                                                fieldErrors.arrivalDate ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500' : 'border-slate-200'
                                            }`}
                                        />
                                        {fieldErrors.arrivalDate && (
                                            <p className="text-xs text-red-600 mt-1">{fieldErrors.arrivalDate}</p>
                                        )}
                                    </div>

                                    {/* Total Pax */}
                                    <div className="space-y-1.5 sm:space-y-2">
                                        <label className="text-xs sm:text-sm font-semibold text-slate-700 flex items-center gap-2">
                                            <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600 shrink-0" />
                                            Total No Of Pax *
                                        </label>
                                        <select
                                            name="totalPax"
                                            value={formData.totalPax}
                                            onChange={handleChange}
                                            className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base bg-slate-50 border rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all appearance-none cursor-pointer ${
                                                fieldErrors.totalPax ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500' : 'border-slate-200'
                                            }`}
                                        >
                                            <option value="">--select--</option>
                                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, "10+"].map(num => (
                                                <option key={num} value={num}>{num}</option>
                                            ))}
                                        </select>
                                        {fieldErrors.totalPax && (
                                            <p className="text-xs text-red-600 mt-1">{fieldErrors.totalPax}</p>
                                        )}
                                    </div>

                                    {/* Full Name */}
                                    <div className="space-y-1.5 sm:space-y-2 md:col-span-1">
                                        <label className="text-xs sm:text-sm font-semibold text-slate-700 flex items-center gap-2">
                                            <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600 shrink-0" />
                                            Enter Full Name *
                                        </label>
                                        <div className="flex gap-2">
                                            <select
                                                name="title"
                                                value={formData.title}
                                                onChange={handleChange}
                                                className="w-20 sm:w-24 px-2 sm:px-3 py-2.5 sm:py-3 text-sm sm:text-base bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all cursor-pointer"
                                            >
                                                <option value="Mr.">Mr.</option>
                                                <option value="Ms.">Ms.</option>
                                                <option value="Mrs.">Mrs.</option>
                                                <option value="Dr.">Dr.</option>
                                            </select>
                                            <div className="flex-1 min-w-0">
                                                <input
                                                    type="text"
                                                    name="fullName"
                                                    placeholder="Name"
                                                    value={formData.fullName}
                                                    onChange={handleChange}
                                                    className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base bg-slate-50 border rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all ${
                                                        fieldErrors.fullName ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500' : 'border-slate-200'
                                                    }`}
                                                />
                                                {fieldErrors.fullName && (
                                                    <p className="text-xs text-red-600 mt-1">{fieldErrors.fullName}</p>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Contact No */}
                                    <div className="space-y-1.5 sm:space-y-2">
                                        <label className="text-xs sm:text-sm font-semibold text-slate-700 flex items-center gap-2">
                                            <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600 shrink-0" />
                                            Your Contact No. *
                                        </label>
                                        <input
                                            type="tel"
                                            name="contactNo"
                                            placeholder="+94771234567"
                                            value={formData.contactNo}
                                            onChange={handleChange}
                                            className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base bg-slate-50 border rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all ${
                                                fieldErrors.contactNo ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500' : 'border-slate-200'
                                            }`}
                                        />
                                        {fieldErrors.contactNo && (
                                            <p className="text-xs text-red-600 mt-1">{fieldErrors.contactNo}</p>
                                        )}
                                    </div>

                                    {/* Email */}
                                    <div className="space-y-1.5 sm:space-y-2">
                                        <label className="text-xs sm:text-sm font-semibold text-slate-700 flex items-center gap-2">
                                            <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600 shrink-0" />
                                            Your Email Address *
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            placeholder="Email Address"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base bg-slate-50 border rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all ${
                                                fieldErrors.email ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500' : 'border-slate-200'
                                            }`}
                                        />
                                        {fieldErrors.email && (
                                            <p className="text-xs text-red-600 mt-1">{fieldErrors.email}</p>
                                        )}
                                    </div>

                                    {/* Country */}
                                    <div className="space-y-1.5 sm:space-y-2">
                                        <label className="text-xs sm:text-sm font-semibold text-slate-700 flex items-center gap-2">
                                            <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600 shrink-0" />
                                            Your Country *
                                        </label>
                                        <select
                                            name="country"
                                            value={formData.country}
                                            onChange={handleChange}
                                            className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base bg-slate-50 border rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all appearance-none cursor-pointer ${
                                                fieldErrors.country ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500' : 'border-slate-200'
                                            }`}
                                        >
                                            <option value="">-- Select country --</option>
                                            <option value="Sri Lankan">Sri Lankan</option>
                                            <option value="British">British</option>
                                            <option value="American">American</option>
                                            <option value="Australian">Australian</option>
                                            <option value="Indian">Indian</option>
                                            <option value="German">German</option>
                                            <option value="French">French</option>
                                            <option value="Other">Other</option>
                                        </select>
                                        {fieldErrors.country && (
                                            <p className="text-xs text-red-600 mt-1">{fieldErrors.country}</p>
                                        )}
                                    </div>
                                </div>

                                {/* Message */}
                                <div className="space-y-1.5 sm:space-y-2">
                                    <label className="text-xs sm:text-sm font-semibold text-slate-700 flex items-center gap-2">
                                        <MessageSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600 shrink-0" />
                                        Enter your message *
                                    </label>
                                    <textarea
                                        name="message"
                                        placeholder="Enter your message"
                                        rows={4}
                                        value={formData.message}
                                        onChange={handleChange}
                                        className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base bg-slate-50 border rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all resize-none ${
                                            fieldErrors.message ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500' : 'border-slate-200'
                                        }`}
                                    />
                                    {fieldErrors.message && (
                                        <p className="text-xs text-red-600 mt-1">{fieldErrors.message}</p>
                                    )}
                                </div>

                                {/* Success Message */}
                                {isSuccess && (
                                    <div className="p-3 sm:p-4 bg-green-50 border border-green-200 rounded-lg text-green-800 text-xs sm:text-sm">
                                        ✅ Booking inquiry submitted successfully! We'll get back to you soon.
                                    </div>
                                )}

                                {/* Backend Error Message */}
                                {isError && getErrorMessage() && (
                                    <div className="p-3 sm:p-4 bg-red-50 border border-red-200 rounded-lg text-red-800 text-xs sm:text-sm">
                                        ❌ {getErrorMessage()}
                                    </div>
                                )}

                                <div className="flex justify-end pt-2 sm:pt-4">
                                    <button
                                        type="submit"
                                        disabled={isPending}
                                        className="group relative inline-flex items-center gap-2 sm:gap-3 px-6 sm:px-8 py-2.5 sm:py-3 bg-[#0ea5e9] text-white rounded-xl font-bold text-sm sm:text-base hover:bg-[#0284c7] transition-all duration-300 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 w-full sm:w-auto justify-center"
                                    >
                                        {isPending ? "Submitting..." : "Enquire Now »"}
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
