import React from 'react';
import { ShieldAlert, MapPin, Clock, ChevronRight } from 'lucide-react';
import { FleetAlert } from '../types';

interface AlertCardProps {
  alert: FleetAlert;
  onClick: () => void;
}

const AlertCard: React.FC<AlertCardProps> = ({ alert, onClick }) => {
  const isHigh = alert.severity === 'high';
  
  // Determine contextual button text based on alert type and severity
  const getButtonText = () => {
    if (isHigh) {
      return 'Plan Upgrade';
    }
    // For medium severity (SLA expiry, renewals, etc.)
    if (alert.title.toLowerCase().includes('sla') || alert.title.toLowerCase().includes('expiry') || alert.title.toLowerCase().includes('renewal')) {
      return 'Review Renewal';
    }
    return 'View Details';
  };
  
  return (
    <div 
      onClick={onClick}
      className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-200 hover:shadow-md transition-all group cursor-pointer flex flex-col md:flex-row justify-between items-start gap-6"
    >
      <div className="flex-1 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`w-3 h-3 rounded-full animate-pulse ${isHigh ? 'bg-red-500 shadow-[0_0_12px_rgba(239,68,68,0.5)]' : 'bg-amber-500'}`} />
            <h3 className="font-bold text-xl text-gray-900 tracking-tight">{alert.title}</h3>
          </div>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onClick();
            }}
            className="px-6 py-3 bg-white border border-[#009999] text-[#009999] rounded-full font-bold text-sm hover:bg-teal-50 transition-all shadow-sm active:scale-95 whitespace-nowrap"
          >
            {getButtonText()}
          </button>
        </div>
        
        <div className="flex flex-wrap items-center text-sm text-gray-400 gap-6">
          <div className="flex items-center space-x-2">
            <div className="p-1 rounded bg-teal-50">
              <MapPin className="w-4 h-4 text-gray-600" />
            </div>
            <span className="font-medium">{alert.location}</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="p-1 rounded bg-teal-50">
              <Clock className="w-4 h-4 text-gray-600" />
            </div>
            <span className="font-medium">2h ago</span>
          </div>
        </div>
        
        <p className="text-gray-500 leading-relaxed text-sm max-w-2xl text-left">
          {alert.description}
        </p>
      </div>
    </div>
  );
};

export default AlertCard;