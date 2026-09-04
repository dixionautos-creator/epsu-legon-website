import React from 'react';
import { 
  Sparkles, Clock, User, ChevronRight, CheckCircle2 
} from 'lucide-react';
import { ministries } from '../data/churchData';
import { getMinistryIcon } from '../lib/ministryIcon';

export default function MinistriesPage({ onSelectMinistry, onOpenConnect }) {

  return (
    <div className="space-y-16 sm:space-y-20 pb-16">
      {/* Banner */}
      <section className="bg-gradient-to-r from-[#5A1630] via-[#7A1F3D] to-[#3D0B1C] text-white py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold tracking-wide text-white mb-4 border border-white/20">
            <span>Student Ministries</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            Ministries & Departments
          </h1>
          <p className="text-base sm:text-xl text-[#F5E1E8] max-w-2xl mx-auto font-medium">
            Discover where your gifts, passion, and energy can serve the Lord and bless the Legon campus community.
          </p>
        </div>
      </section>

      {/* Main Ministries List */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {ministries.map((min) => (
            <div 
              key={min.id}
              className="bg-white rounded-2xl border border-[#F2DEE4] shadow-sm hover:shadow-md transition-all p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-[#FAF4F6] text-[#7A1F3D] flex items-center justify-center flex-shrink-0">
                      {getMinistryIcon(min.icon, 'w-6 h-6')}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#5A1630]">{min.name}</h3>
                      {min.subtitle && (
                        <p className="text-xs text-[#7A1F3D] font-semibold">{min.subtitle}</p>
                      )}
                    </div>
                  </div>

                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#FAF4F6] text-[#7A1F3D] border border-[#F2DEE4] hidden sm:inline-block">
                    Active
                  </span>
                </div>

                {/* Short Description */}
                <p className="text-xs sm:text-sm text-[#4A3E43] leading-relaxed mb-5">
                  {min.shortDesc}
                </p>

                {/* Leader & Membership */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5 p-3.5 rounded-xl bg-[#FAF4F6] border border-[#F2DEE4] text-xs">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-[#7A1F3D] flex-shrink-0" />
                    <div>
                      <span className="text-[#736369] block text-[10px]">Ministry Leader</span>
                      <span className="font-bold text-[#5A1630]">{min.leader}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#7A1F3D] flex-shrink-0" />
                    <div>
                      <span className="text-[#736369] block text-[10px]">Student Membership</span>
                      <span className="font-bold text-[#5A1630]">Open to All Students</span>
                    </div>
                  </div>
                </div>

                {/* Main Activities */}
                <div className="space-y-2 mb-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#7A1F3D]">
                    Main Activities
                  </h4>
                  <ul className="space-y-1.5 text-xs text-[#524449]">
                    {min.activities.map((act, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#7A1F3D] mt-0.5 flex-shrink-0" />
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action */}
              <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                <button
                  onClick={() => onSelectMinistry(min)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-[#7A1F3D] hover:bg-[#FAF4F6] transition-colors"
                >
                  View Details & Responsibilities
                </button>
                <button
                  onClick={() => onSelectMinistry(min)}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-[#7A1F3D] hover:bg-[#5A1630] text-white shadow transition-all flex items-center gap-1.5"
                >
                  <span>Join This Ministry</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Encouragement Card */}
      <section className="max-w-4xl mx-auto px-4 text-center">
        <div className="bg-[#FAF4F6] rounded-3xl p-8 sm:p-10 border border-[#F2DEE4] space-y-4">
          <div className="w-12 h-12 rounded-full bg-white text-[#7A1F3D] flex items-center justify-center mx-auto shadow-sm">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold text-[#5A1630]">
            Every Member a Minister
          </h3>
          <p className="text-xs sm:text-sm text-[#4A3E43] max-w-lg mx-auto leading-relaxed">
            You don't need professional training to serve God. Whether you're singing, setting up audio cables, or welcoming someone at the door, God uses student obedience to touch lives.
          </p>
          <button
            onClick={onOpenConnect}
            className="px-6 py-3 rounded-full bg-[#7A1F3D] hover:bg-[#5A1630] text-white text-xs sm:text-sm font-bold shadow-md transition-all"
          >
            Talk to a Ministry Coordinator
          </button>
        </div>
      </section>
    </div>
  );
}
