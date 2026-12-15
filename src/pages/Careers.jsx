import { useState } from "react";
import { Link } from "react-router-dom";
import { Briefcase, ArrowRight, CheckCircle2 } from "lucide-react";
import useReveal from "../hooks/useReveal";

const BACKEND_URL = import.meta.env.VITE_APP_BACKEND_URL;

export default function Careers() {
  const [ref, inView] = useReveal();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    city_id: "", // Replace with actual city ID later
    category_id: "", // Replace with actual category ID later
    experience_years: "",
    bio: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${BACKEND_URL}/api/professional-verification`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      
      if (!data.success) throw new Error(data.message || "Failed to submit application");
      
      setSuccess(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-ivory py-20 px-6">
      <div 
        ref={ref}
        className={`reveal ${inView ? "in-view" : ""} max-w-2xl mx-auto`}
      >
        <div className="text-center mb-10">
          <span className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br from-amber-500 to-pink-600 mb-4 shadow-card">
            <Briefcase size={28} className="text-white" />
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight">
            Join as a Professional
          </h1>
          <p className="mt-3 text-muted">
            Apply to become a verified KaamLink professional. Our team will review your application and get back to you within 48 hours.
          </p>
        </div>

        {success ? (
          <div className="bg-white border border-line rounded-3xl p-8 text-center shadow-card">
            <CheckCircle2 size={48} className="text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Application Submitted!</h2>
            <p className="text-muted mb-6">
              Thank you for applying. We are reviewing your details and will contact you via email shortly.
            </p>
            <Link to="/" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-pink-600 px-6 py-3 text-sm font-semibold text-white shadow-card hover:shadow-soft transition-all">
              Back to Home <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white border border-line rounded-3xl p-8 shadow-card space-y-6">
            {error && <div className="p-3 bg-red-50 text-red-600 text-sm rounded-xl border border-red-100">{error}</div>}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold mb-2">Full Name</label>
                <input required type="text" name="full_name" value={formData.full_name} onChange={handleChange} className="w-full rounded-xl border border-line px-4 py-3 text-sm focus:border-pink-400 outline-none transition-all" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Phone Number</label>
                <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full rounded-xl border border-line px-4 py-3 text-sm focus:border-pink-400 outline-none transition-all" placeholder="+91 98765 43210" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Email Address</label>
              <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full rounded-xl border border-line px-4 py-3 text-sm focus:border-pink-400 outline-none transition-all" placeholder="john@example.com" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold mb-2">City</label>
                <select required name="city_id" value={formData.city_id} onChange={handleChange} className="w-full rounded-xl border border-line px-4 py-3 text-sm focus:border-pink-400 outline-none transition-all bg-white">
                  <option value="">Select City</option>
                  {/* Replace with actual DB Cities */}
                  <option value="1">Bengaluru</option>
                  <option value="2">Mumbai</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Primary Service Category</label>
                <select required name="category_id" value={formData.category_id} onChange={handleChange} className="w-full rounded-xl border border-line px-4 py-3 text-sm focus:border-pink-400 outline-none transition-all bg-white">
                  <option value="">Select Category</option>
                  {/* Replace with actual DB Service Categories */}
                  <option value="1">Deep Cleaning</option>
                  <option value="2">Pest Control</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Years of Experience</label>
              <input required type="number" min="0" name="experience_years" value={formData.experience_years} onChange={handleChange} className="w-full rounded-xl border border-line px-4 py-3 text-sm focus:border-pink-400 outline-none transition-all" placeholder="e.g. 5" />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Short Bio / About You</label>
              <textarea required name="bio" value={formData.bio} onChange={handleChange} rows="4" className="w-full rounded-xl border border-line px-4 py-3 text-sm focus:border-pink-400 outline-none transition-all resize-none" placeholder="Tell us about your skills and previous work..." />
            </div>

            <button disabled={loading} type="submit" className="w-full flex justify-center items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-pink-600 px-6 py-4 text-sm font-bold text-white shadow-card hover:shadow-soft hover:-translate-y-0.5 transition-all disabled:opacity-70 disabled:hover:translate-y-0">
              {loading ? "Submitting..." : "Submit Application"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}