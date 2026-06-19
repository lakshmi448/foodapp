import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, MapPin, Users, CheckCircle, Sparkles, Filter } from 'lucide-react';
import { FoodEvent } from '../types';
import { INITIAL_EVENTS } from '../data';

interface EventsViewProps {
  events: FoodEvent[];
  onToggleRegisterEvent: (id: string) => void;
}

export default function EventsView({ events, onToggleRegisterEvent }: EventsViewProps) {
  const [selectedTag, setSelectedTag] = useState('All');

  const tags = ['All', 'Design & Taste', 'Hands-on Cooking', 'Social Experience'];

  const filteredEvents = events.filter((ev) => {
    return selectedTag === 'All' || ev.tag === selectedTag;
  });

  return (
    <div id="events-view-container" className="space-y-8 py-4">
      
      {/* Intro Editorial Header */}
      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-100 border border-neutral-200/60 rounded-full text-[11px] font-medium text-neutral-600 tracking-wider uppercase mb-3">
          <Sparkles className="w-3.5 h-3.5 text-neutral-500 animate-spin-slow" />
          The Experiential Redesign
        </div>
        <h1 className="text-3xl font-extrabold font-display tracking-tight text-neutral-900">
          Curated Gastronomy Events
        </h1>
        <p className="text-sm text-neutral-500 mt-2 leading-relaxed">
          We believe culinary fulfillment shouldn't be consumed in sterile isolation. Connect with kindred digital makers and artisan sourdough bakers at our weekly events.
        </p>
      </div>

      {/* Tags selectors */}
      <div className="flex gap-2 items-center flex-wrap">
        <span className="text-[11px] font-bold text-neutral-400 tracking-wider uppercase mr-2 flex items-center gap-1.5 font-mono">
          <Filter className="w-3.5 h-3.5" />
          FILTER TAG:
        </span>
        <div className="flex gap-1 overflow-x-auto">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`py-2 px-3.5 rounded-full text-[11px] tracking-wide font-medium cursor-pointer transition-all ${
                selectedTag === tag
                  ? 'bg-neutral-950 text-white shadow-sm'
                  : 'bg-white hover:bg-neutral-50 text-neutral-600 border border-neutral-100'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of culinary events */}
      <div id="grid-culinary-events" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredEvents.map((ev) => (
            <motion.div
              key={ev.id}
              layout
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="bg-white border border-neutral-100 rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.01)] hover:shadow-[0_12px_40px_rgb(0,0,0,0.03)] duration-500 transition-all flex flex-col justify-between"
            >
              {/* Media banner */}
              <div className="relative aspect-video bg-neutral-50 overflow-hidden">
                <img
                  src={ev.coverImage}
                  alt={ev.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover select-none"
                />
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md border border-neutral-200/50 rounded-full px-3 py-1 text-[10px] font-mono font-medium text-neutral-800 uppercase tracking-widest">
                  {ev.tag}
                </div>
              </div>

              {/* Text metadata body */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-neutral-500 text-xs font-medium font-mono">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{ev.date}</span>
                    <span className="mx-1">•</span>
                    <Clock className="w-3.5 h-3.5" />
                    <span>{ev.time}</span>
                  </div>

                  <h3 className="text-base font-bold text-neutral-950 font-display leading-snug">
                    {ev.title}
                  </h3>

                  <p className="text-xs text-neutral-500 leading-relaxed">
                    {ev.description}
                  </p>
                </div>

                {/* Reservation info footer section */}
                <div className="pt-4 border-t border-neutral-50 space-y-4">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-neutral-500 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate max-w-[160px]">{ev.location}</span>
                    </span>

                    <span className="text-neutral-600 font-mono flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-neutral-400" />
                      <strong>{ev.attendeesCount + (ev.isRegistered ? 1 : 0)}</strong>/{ev.capacity} spots
                    </span>
                  </div>

                  <button
                    id={`btn-register-${ev.id}`}
                    onClick={() => onToggleRegisterEvent(ev.id)}
                    className={`w-full py-3 px-4 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer flex justify-center items-center gap-2 ${
                      ev.isRegistered
                        ? 'bg-neutral-100 hover:bg-neutral-200 text-neutral-800'
                        : 'bg-neutral-950 hover:bg-neutral-900 text-white shadow-sm'
                    }`}
                  >
                    {ev.isRegistered ? (
                      <>
                        <CheckCircle className="w-4 h-4 text-neutral-800 animate-pulse" />
                        Reservation Confirmed
                      </>
                    ) : (
                      <>
                        Request Free Seat Ticket
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Aesthetic Event Disclaimer */}
      <div className="p-6 bg-neutral-50 border border-neutral-100 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h4 className="text-xs font-bold text-neutral-900 font-display">Looking to coordinate a local chapter tasting event?</h4>
          <p className="text-[11px] text-neutral-500 mt-0.5">Publish your foodie meetups easily. Upload digital planning spreadsheets in our redesigned tracker section.</p>
        </div>
        <button
          onClick={() => { setSelectedTag('All'); }}
          className="text-xs font-bold text-neutral-900 border-b border-neutral-950 pb-0.5 hover:text-neutral-500 whitespace-nowrap cursor-pointer"
        >
          Publish custom proposals
        </button>
      </div>

    </div>
  );
}
