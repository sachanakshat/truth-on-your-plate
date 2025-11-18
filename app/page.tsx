import JoinForm from "@/components/JoinForm";
import { Leaf, ShieldAlert, HeartPulse, Sprout, ChevronRight, MapPin } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-100">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Leaf className="w-6 h-6 text-emerald-700" />
            <span className="font-bold text-xl tracking-tight text-stone-900">TruthOnYourPlate</span>
          </div>
          <Link href="#join" className="bg-stone-900 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-emerald-700 transition">
            Join Us
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-[#F4F1EA] py-20 lg:py-32 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block py-1 px-3 rounded-full bg-orange-100 text-orange-700 text-xs font-bold mb-6 tracking-wider uppercase">
              Stop Eating Blindly
            </span>
            <h1 className="text-5xl lg:text-6xl font-extrabold text-stone-900 leading-[1.1] mb-6">
              The food that keeps you alive is <span className="text-emerald-700">slowly making you sick.</span>
            </h1>
            <p className="text-lg text-stone-600 mb-8 leading-relaxed max-w-md">
              Pesticides. Preservatives. Adulteration. It’s time to reclaim the truth on your plate and support the farmers who grow honest food.
            </p>
            <div className="flex gap-4">
              <Link href="#join" className="bg-emerald-700 text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-emerald-800 transition shadow-lg shadow-emerald-700/20">
                Join the Movement
              </Link>
              <Link href="#facts" className="bg-white text-stone-700 border border-stone-200 px-8 py-3.5 rounded-lg font-semibold hover:bg-stone-50 transition">
                See the Facts
              </Link>
            </div>
          </div>
          {/* Placeholder for Hero Image - You can add a real image later */}
          <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl">
        <Image
          src="/split-apple-soil.png" // Adjust filename if different
          alt="Glossy apple vs. farmer holding soil"
          fill
          style={{ objectFit: 'cover' }}
          priority
          className="rounded-2xl"
        />
      </div>
        </div>
      </section>

      {/* The Problem (Fear Phase) */}
      <section id="facts" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-stone-900 mb-4">What are you really eating?</h2>
            <p className="text-stone-600">The invisible ingredients in your daily meals are causing long-term damage. Awareness is the first step to protection.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <ShieldAlert className="w-8 h-8 text-orange-600" />,
                title: "Hidden Chemicals",
                desc: "From wax on apples to chemicals in milk, 30% of urban food samples fail purity tests."
              },
              {
                icon: <HeartPulse className="w-8 h-8 text-orange-600" />,
                title: "Lifestyle Diseases",
                desc: "Rising cases of hormonal imbalance and gut health issues are directly linked to preservatives."
              },
              {
                icon: <MapPin className="w-8 h-8 text-orange-600" />,
                title: "Disconnect",
                desc: "We trust labels more than we trust the soil. We have lost connection with our growers."
              }
            ].map((item, i) => (
              <div key={i} className="p-6 bg-stone-50 rounded-xl border border-stone-100 hover:shadow-md transition">
                <div className="bg-orange-50 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-stone-900 mb-2">{item.title}</h3>
                <p className="text-stone-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Mission (Empathy Phase) */}
      <section className="py-20 bg-emerald-900 text-white">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">We Bridge Soil & Soul</h2>
            <p className="text-emerald-100 text-lg mb-6 leading-relaxed">
              We are not just exposing the bad; we are building the good. We partner directly with farmers, training them in organic practices and ensuring they get a fair price.
            </p>
            <ul className="space-y-4 mb-8">
              {[
                "Direct-from-farmer procurement",
                "Zero-pesticide policy",
                "Educational workshops for urban youth"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="bg-emerald-700 p-1 rounded-full">
                    <Sprout className="w-4 h-4" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-2 text-emerald-200 font-medium cursor-pointer hover:text-white transition">
              Read our Farmer Stories <ChevronRight className="w-4 h-4" />
            </div>
          </div>
          <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl">
        <Image
          src="/smiling-farmer.png" // Adjust filename if different
          alt="Glossy apple vs. farmer holding soil"
          fill
          style={{ objectFit: 'cover' }}
          priority
          className="rounded-2xl"
        />
      </div>
        </div>
      </section>

      {/* Registration Section */}
      <section id="join" className="py-24 bg-[#F4F1EA]">
        <div className="max-w-4xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-stone-900 mb-4">Take the Pledge</h2>
            <p className="text-stone-600 mb-8">
              Join thousands of aware citizens in Delhi, Mumbai, and Bangalore. Sign up to receive our "Safe Food Guide" and alerts on organic pop-up markets near you.
            </p>
            <div className="p-6 bg-white rounded-xl shadow-sm border border-stone-200">
              <div className="font-bold text-4xl text-emerald-700 mb-1">12,450+</div>
              <div className="text-stone-500 text-sm">Citizens joined this month</div>
            </div>
          </div>
          
          {/* The Form Component */}
          <JoinForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 py-12 border-t border-stone-800">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Leaf className="w-5 h-5 text-emerald-600" />
            <span className="font-bold text-lg text-white">TruthOnYourPlate</span>
          </div>
          <div className="text-sm">
            © {new Date().getFullYear()} Clean Food Initiative. All rights reserved.
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition">Instagram</a>
            <a href="#" className="hover:text-white transition">Twitter</a>
            <a href="#" className="hover:text-white transition">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}