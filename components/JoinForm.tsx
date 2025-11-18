"use client";

import { useState } from "react";
import { CheckCircle, Loader2, AlertCircle } from "lucide-react";

export default function JoinForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    city: "Delhi"
  });

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to register");
      }

      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "An unexpected error occurred");
    }
  }

  if (status === "success") {
    return (
      <div className="bg-emerald-50 p-8 rounded-lg border border-emerald-100 text-center">
        <div className="flex justify-center mb-4">
          <CheckCircle className="w-12 h-12 text-emerald-600" />
        </div>
        <h3 className="text-xl font-bold text-emerald-900">Welcome to the movement!</h3>
        <p className="text-emerald-700 mt-2">
          You have taken the first step towards honest food. We will email you updates on workshops and farmer markets.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-sm border border-stone-200">
      <h3 className="text-2xl font-bold mb-6 text-stone-900">Join the Watch</h3>
      <div className="space-y-4">
        {status === "error" && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <p className="text-sm text-red-700">{errorMessage}</p>
          </div>
        )}
        
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-stone-600 mb-1">Full Name</label>
          <input 
            required 
            type="text" 
            id="name" 
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition text-stone-900 placeholder:text-stone-400" 
            placeholder="Full name" 
          />
        </div>
        
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-stone-600 mb-1">Email Address</label>
          <input 
            required 
            type="email" 
            id="email" 
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition text-stone-900 placeholder:text-stone-400" 
            placeholder="email@example.com" 
          />
        </div>

        <div>
          <label htmlFor="city" className="block text-sm font-medium text-stone-600 mb-1">City</label>
          <select 
            id="city" 
            value={formData.city}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition bg-white text-stone-900"
          >
            <option value="Delhi">Delhi NCR</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <button 
          disabled={status === "loading"}
          type="submit" 
          className="w-full bg-emerald-700 hover:bg-emerald-800 disabled:bg-emerald-400 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2 mt-2"
        >
          {status === "loading" ? <Loader2 className="animate-spin w-5 h-5" /> : "Pledge to Eat Clean"}
        </button>
        <p className="text-xs text-stone-500 text-center mt-4">
          We respect your privacy. No spam, only truth.
        </p>
      </div>
    </form>
  );
}