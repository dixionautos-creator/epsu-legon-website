import React from 'react';
import { 
  HeartHandshake, BookOpen, Users, ShieldCheck, Compass, Award, 
  Sparkles, Quote, Calendar, MapPin, User, ChevronRight 
} from 'lucide-react';
import { churchInfo, leadership, values } from '../data/churchData';

export default function AboutPage({ onOpenConnect }) {
  const getValueIcon = (iconName) => {
    switch (iconName) {
      case 'HeartHandshake': return <HeartHandshake className="w-5 h-5" />;
      case 'BookOpen': return <BookOpen className="w-5 h-5" />;
      case 'Users': return <Users className="w-5 h-5" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5" />;
      case 'Compass': return <Compass className="w-5 h-5" />;
      case 'Award': return <Award className="w-5 h-5" />;
      default: return <Sparkles className="w-5 h-5" />;
    }
  };

  return (
    <div className="space-y-16 sm:space-y-24 pb-16">
      {/* Page Header Banner */}
      <section className="bg-gradient-to-r from-[#5A1630] via-[#7A1F3D] to-[#3D0B1C] text-white py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold tracking-wide text-white mb-4 border border-white/20">
            <span>About EPSU Legon</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            Who We Are
          </h1>
          <p className="text-base sm:text-xl text-[#F5E1E8] max-w-2xl mx-auto font-medium">
            "{churchInfo.mottoPrimary}" • "{churchInfo.mottoSecondary}"
          </p>
        </div>
      </section>

      {/* 1. WHO WE ARE & CONTEXT */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#5A1630]">
              A Campus Church for University Students
            </h2>
            <p className="text-sm sm:text-base text-[#4A3E43] leading-relaxed">
              The <strong>Evangelical Presbyterian Students' Union – Legon (EPSU Legon)</strong> is the campus church and student ministry for students of the premier university, University of Ghana, Legon.
            </p>
            <p className="text-sm sm:text-base text-[#4A3E43] leading-relaxed">
              Formed primarily of energetic university students and young adults, EPSU Legon is guided under the spiritual oversight of our dedicated <strong>Patron</strong>. We provide an authentic, youth-oriented spiritual environment where young Christians can cultivate sincere worship, foster lifelong Christian brotherhood and sisterhood, and make an enduring difference for Christ on campus.
            </p>
            <div className="pt-2 flex flex-wrap gap-2 text-xs font-semibold text-[#7A1F3D]">
              <span className="px-3 py-1 rounded-full bg-[#FAF4F6] border border-[#F2DEE4]">Campus Worship</span>
              <span className="px-3 py-1 rounded-full bg-[#FAF4F6] border border-[#F2DEE4]">Hall Cell Discipleship</span>
              <span className="px-3 py-1 rounded-full bg-[#FAF4F6] border border-[#F2DEE4]">Youth-Led Ministry</span>
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="bg-[#FAF4F6] p-6 sm:p-7 rounded-2xl border border-[#F2DEE4] shadow-sm space-y-4">
              <div className="flex items-center gap-3 text-[#7A1F3D]">
                <Sparkles className="w-6 h-6" />
                <h3 className="font-bold text-base text-[#5A1630]">Our Sacred Foundation</h3>
              </div>
              <p className="text-xs sm:text-sm text-[#524449] leading-relaxed italic">
                "There is one body and one Spirit, just as you were called to one hope when you were called; one Lord, one faith, one baptism."
              </p>
              <p className="text-xs font-bold text-[#7A1F3D] text-right">— Ephesians 4:4-5</p>
              <div className="pt-2 border-t border-[#F2DEE4] text-xs text-[#736369]">
                Rooted in historical Christian faith; actively vibrant and tailored for the Ghanaian university experience.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VISION & MISSION */}
      <section className="bg-[#FAF4F6] py-16 border-y border-[#F2DEE4]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Vision */}
            <div className="bg-white rounded-2xl p-8 border border-[#F2DEE4] shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-[#FAF4F6] text-[#7A1F3D] flex items-center justify-center mb-4">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#5A1630] mb-3">Our Vision</h3>
              <p className="text-sm sm:text-base text-[#4A3E43] leading-relaxed">
                To be a vibrant, Christ-centered campus community transforming university students into passionate disciples of Jesus, servant leaders of high moral integrity, and beacons of God's peace across the African continent and beyond.
              </p>
            </div>

            {/* Mission */}
            <div className="bg-white rounded-2xl p-8 border border-[#F2DEE4] shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-[#FAF4F6] text-[#7A1F3D] flex items-center justify-center mb-4">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#5A1630] mb-3">Our Mission</h3>
              <p className="text-sm sm:text-base text-[#4A3E43] leading-relaxed">
                Inspiring spiritual growth through passionate worship, systematic biblical teaching, authentic fellowship, compassionate student welfare, and campus-wide evangelism that equips young minds to shine in academics and life.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR VALUES (Card Layout) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF4F6] border border-[#F2DEE4] text-xs font-bold text-[#7A1F3D] mb-2">
            <span>Guiding Principles</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#5A1630]">
            Our Core Values
          </h2>
          <p className="text-xs sm:text-sm text-[#736369] mt-2">
            The values that anchor our student life and community culture.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((val, idx) => (
            <div 
              key={idx}
              className="bg-white p-6 rounded-2xl border border-[#F2DEE4] shadow-sm hover:border-[#7A1F3D]/40 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-[#FAF4F6] text-[#7A1F3D] flex items-center justify-center mb-4">
                {getValueIcon(val.icon)}
              </div>
              <h4 className="text-base sm:text-lg font-bold text-[#5A1630] mb-2">
                {val.title}
              </h4>
              <p className="text-xs sm:text-sm text-[#736369] leading-relaxed">
                {val.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. OUR PATRON SECTION */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-white to-[#FAF4F6] rounded-3xl border border-[#F2DEE4] p-6 sm:p-10 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 text-center lg:text-left">
              <div className="relative inline-block w-52 sm:w-60 md:w-68 rounded-2xl overflow-hidden shadow-xl border-4 border-white aspect-[4/5] mx-auto bg-stone-100">
                <img 
                  src={leadership.patron.image} 
                  alt={leadership.patron.name} 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#F2DEE4] text-xs font-bold text-[#7A1F3D]">
                <span>Pastoral Guidance & Oversight</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#5A1630]">
                Meet Our Patron
              </h2>

              <div>
                <h3 className="text-xl font-bold text-[#1C1518]">
                  {leadership.patron.name}
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-[#7A1F3D]">
                  {leadership.patron.role} • <span className="text-[#736369]">{leadership.patron.qualification}</span>
                </p>
              </div>

              <p className="text-xs sm:text-sm text-[#4A3E43] leading-relaxed">
                {leadership.patron.bio}
              </p>

              {/* Patron's Quote */}
              <div className="p-4 rounded-xl bg-white border-l-4 border-[#7A1F3D] shadow-sm text-xs sm:text-sm text-[#5A1630] italic">
                "{leadership.patron.quote}"
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CHURCH LEADERSHIP SECTION (Executive Committee) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF4F6] border border-[#F2DEE4] text-xs font-bold text-[#7A1F3D] mb-2">
            <span>Student Executive Committee</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#5A1630]">
            Church Leadership
          </h2>
          <p className="text-xs sm:text-sm text-[#736369] mt-2">
            Dedicated student servants elected to lead, serve, and shepherd the fellowship.
          </p>
        </div>

        {/* Student Executive Committee Full Photo Banner */}
        <div className="mb-10 rounded-2xl overflow-hidden shadow-lg border border-[#F2DEE4] bg-white">
          <div className="relative aspect-[16/10] sm:aspect-[21/9] w-full overflow-hidden bg-stone-100">
            <img 
              src={leadership.executiveGroupPhoto} 
              alt="EPSU Legon Executive Committee & Cell Representatives" 
              className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end p-4 sm:p-6 text-white">
              <div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-bold bg-[#7A1F3D] text-white">
                  Official Union Leadership
                </span>
                <h4 className="text-base sm:text-xl font-bold mt-1 text-white">
                  EPSU Legon Executive Committee &amp; Hall Cell Representatives
                </h4>
                <p className="text-xs text-[#F5E1E8]/90 hidden sm:block">
                  Gathered in official EPSU stoles on the University of Ghana campus steps.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Top 3 Principal Officers with Real Portraits */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {leadership.executives.slice(0, 3).map((leader, i) => (
            <div 
              key={i}
              className="bg-white rounded-2xl p-6 border border-[#F2DEE4] shadow-sm flex flex-col items-center text-center"
            >
              <div className="w-32 h-40 rounded-2xl overflow-hidden bg-stone-100 mb-4 border-2 border-[#F2DEE4] shadow-sm">
                <img 
                  src={leader.image} 
                  alt={leader.name} 
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-1.5 flex-1">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#FAF4F6] text-[#7A1F3D] inline-block">
                  {leader.role}
                </span>
                <h4 className="text-lg font-bold text-[#5A1630]">
                  {leader.name}
                </h4>
                <p className="text-xs text-[#736369] font-medium">
                  {leader.programme}
                </p>
                <p className="text-xs text-[#4A3E43] leading-relaxed pt-1">
                  {leader.bio}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Other Executive Committee Members in Clean Minimal Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {leadership.executives.slice(3).map((exec, idx) => (
            <div 
              key={idx}
              className="bg-white p-4 sm:p-5 rounded-xl border border-[#F2DEE4] shadow-sm hover:border-[#7A1F3D]/30 transition-colors"
            >
              <div className="flex items-center gap-3 mb-2">
                {exec.image ? (
                  <img 
                    src={exec.image} 
                    alt={exec.name} 
                    className="w-12 h-12 rounded-xl object-cover border border-[#F2DEE4] shadow-sm flex-shrink-0"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-lg bg-[#FAF4F6] text-[#7A1F3D] flex items-center justify-center font-bold text-xs flex-shrink-0">
                    {exec.role.substring(0, 2).toUpperCase()}
                  </div>
                )}
                <div>
                  <h5 className="font-bold text-sm text-[#5A1630] leading-snug">{exec.role}</h5>
                  <p className="text-xs font-semibold text-[#1C1518]">{exec.name}</p>
                </div>
              </div>
              <p className="text-[11px] text-[#736369] mb-2">{exec.programme}</p>
              <p className="text-xs text-[#4A3E43] leading-relaxed">{exec.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-4xl mx-auto px-4 text-center">
        <div className="bg-[#FAF4F6] p-8 rounded-3xl border border-[#F2DEE4] space-y-4">
          <h3 className="text-xl sm:text-2xl font-bold text-[#5A1630]">
            Ready to find your spiritual home on Legon campus?
          </h3>
          <p className="text-xs sm:text-sm text-[#736369] max-w-md mx-auto">
            Whether you just joined University of Ghana or have been here for semesters, you're always welcome to worship with us.
          </p>
          <button
            onClick={onOpenConnect}
            className="px-6 py-3 rounded-full bg-[#7A1F3D] hover:bg-[#5A1630] text-white text-xs sm:text-sm font-bold shadow-md transition-all"
          >
            Get Connected Today
          </button>
        </div>
      </section>
    </div>
  );
}
