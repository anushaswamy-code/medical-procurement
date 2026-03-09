import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Clock, MapPin, FileText, Shield, AlertCircle, Calendar, DollarSign, Users, Building2, Download, Share2 } from 'lucide-react';

interface ContractRenewalProps {
  contractId: string;
  onBack: () => void;
  onRenew: (renewalOption: string, term: string) => void;
  theme?: 'light' | 'dark';
}

const ContractRenewal: React.FC<ContractRenewalProps> = ({ contractId, onBack, onRenew, theme = 'light' }) => {
  const [selectedTerm, setSelectedTerm] = useState('12');
  const [selectedOption, setSelectedOption] = useState('standard');
  const [showTerms, setShowTerms] = useState(false);
  const [isRenewing, setIsRenewing] = useState(false);

  // Reset to standard if optimized is selected and term changes to non-36
  const handleTermChange = (term: string) => {
    setSelectedTerm(term);
    if (term !== '36' && selectedOption === 'optimized') {
      setSelectedOption('standard');
    }
  };

  // Contract details based on contractId
  const contractDetails = {
    '2': {
      contractNumber: 'CT-2022-TOR-1247',
      serviceName: 'Lab Scanner Module 12 Service Contract',
      location: 'Toronto Medical Center',
      currentTerm: '36 months',
      startDate: 'Jan 15, 2022',
      endDate: 'Jan 15, 2025',
      daysRemaining: 45,
      monthlyCost: 1167,
      annualCost: 14000,
      coverage: [
        '24/7 Remote Monitoring & Diagnostics',
        'Priority Onsite Support (4-hour response)',
        'Preventive Maintenance (Quarterly)',
        'Parts & Labor Coverage',
        'Software Updates & Patches',
        'Compliance Reporting (HIPAA, ISO 13485)'
      ],
      equipment: [
        { name: 'Lab Scanner Module 12', model: 'LSM-12-2021', serial: 'TOR-LSM12-0047' },
        { name: 'Diagnostic Interface Hub', model: 'DIH-8X', serial: 'TOR-DIH-0032' }
      ],
      serviceLevel: 'Tier 1 Premium',
      renewalOptions: {
        standard: {
          name: 'Standard Renewal',
          description: 'Continue with existing service level and coverage',
          monthlyCost: 1167,
          annualCost: 14000,
          savings: 0
        },
        enhanced: {
          name: 'Enhanced Coverage',
          description: 'Upgrade to 2-hour response time and extended warranty',
          monthlyCost: 1333,
          annualCost: 16000,
          savings: -2000
        },
        optimized: {
          name: 'Optimized Plan',
          description: 'Multi-year commitment with volume discounts',
          monthlyCost: 1000,
          annualCost: 12000,
          savings: 2000
        }
      }
    }
  };

  const contract = contractDetails[contractId as keyof typeof contractDetails] || contractDetails['2'];

  const handleRenew = () => {
    setIsRenewing(true);
    setTimeout(() => {
      setIsRenewing(false);
      onRenew(selectedOption, selectedTerm);
    }, 1500);
  };

  // Calculate term-based discount percentage
  const getTermDiscount = (months: number): number => {
    if (months === 36) return 0.10; // 10% discount for 3 years
    if (months === 24) return 0.05; // 5% discount for 2 years
    return 0; // No discount for 12 months
  };

  const calculateTotal = () => {
    const option = contract.renewalOptions[selectedOption as keyof typeof contract.renewalOptions];
    const months = parseInt(selectedTerm);
    const baseCost = option.monthlyCost * months;
    const discount = getTermDiscount(months);
    return baseCost * (1 - discount);
  };

  const calculateSavings = () => {
    const option = contract.renewalOptions[selectedOption as keyof typeof contract.renewalOptions];
    const months = parseInt(selectedTerm);
    const standardCost = contract.renewalOptions.standard.monthlyCost * months;
    const discount = getTermDiscount(months);
    const standardCostWithDiscount = standardCost * (1 - discount);
    const selectedCost = option.monthlyCost * months * (1 - discount);
    return standardCostWithDiscount - selectedCost;
  };

  // Get effective monthly cost after term discount
  const getEffectiveMonthlyCost = (optionKey: string): number => {
    const option = contract.renewalOptions[optionKey as keyof typeof contract.renewalOptions];
    const months = parseInt(selectedTerm);
    const discount = getTermDiscount(months);
    return option.monthlyCost * (1 - discount);
  };

  return (
    <div className="max-w-7xl mx-auto py-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <button 
        onClick={onBack}
        className="flex items-center text-sm font-bold text-brand-secondary mb-8 hover:underline"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Command Center
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Contract Header */}
          <div className={`${theme === 'dark' ? 'glass border-dark-border' : 'bg-white border-gray-200'} rounded-[32px] p-8 shadow-sm border`}>
            <div className="flex items-start justify-between gap-4 mb-6">
              <div className="flex-1">
                <div className="flex items-start space-x-3">
                  <div className={`w-12 h-12 ${theme === 'dark' ? 'bg-amber-900/30 border border-amber-600/30' : 'bg-amber-50'} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <AlertCircle className={`w-6 h-6 ${theme === 'dark' ? 'text-amber-400' : 'text-amber-600'}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} mb-1`}>Contract #{contract.contractNumber}</p>
                    <h1 className={`text-3xl font-bold ${theme === 'dark' ? 'text-readable' : 'text-gray-900'} mb-1`}>{contract.serviceName}</h1>
                    <div className="flex items-center space-x-4 text-left mt-1">
                      <div className={`flex items-center text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                        <MapPin className={`w-4 h-4 mr-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-400'}`} />
                        {contract.location}
                      </div>
                      <div className={`flex items-center text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                        <Clock className={`w-4 h-4 mr-2 ${theme === 'dark' ? 'text-amber-400' : 'text-amber-600'}`} />
                        {contract.daysRemaining} days remaining
                      </div>
                    </div>
                  </div>
                  <div className="flex-shrink-0">
                    <span className={`${theme === 'dark' ? 'bg-amber-900/30 text-amber-400 border border-amber-600/30' : 'bg-amber-50 text-amber-600'} px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest whitespace-nowrap`}>
                      Expiring Soon
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contract Details */}
          <div className={`${theme === 'dark' ? 'glass border-dark-border' : 'bg-white border-gray-200'} rounded-[32px] p-8 shadow-sm border`}>
            <h2 className={`text-xl font-bold ${theme === 'dark' ? 'text-readable' : 'text-gray-900'} mb-6`}>Contract Details</h2>
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <p className={`text-xs font-bold ${theme === 'dark' ? 'text-gray-400' : 'text-gray-400'} uppercase tracking-widest mb-1`}>Current Term</p>
                <p className={`text-lg font-bold ${theme === 'dark' ? 'text-readable' : 'text-gray-900'}`}>{contract.currentTerm}</p>
              </div>
              <div>
                <p className={`text-xs font-bold ${theme === 'dark' ? 'text-gray-400' : 'text-gray-400'} uppercase tracking-widest mb-1`}>Service Level</p>
                <p className="text-lg font-bold text-brand-secondary">{contract.serviceLevel}</p>
              </div>
              <div>
                <p className={`text-xs font-bold ${theme === 'dark' ? 'text-gray-400' : 'text-gray-400'} uppercase tracking-widest mb-1`}>Start Date</p>
                <p className={`text-lg font-bold ${theme === 'dark' ? 'text-readable' : 'text-gray-900'}`}>{contract.startDate}</p>
              </div>
              <div>
                <p className={`text-xs font-bold ${theme === 'dark' ? 'text-gray-400' : 'text-gray-400'} uppercase tracking-widest mb-1`}>End Date</p>
                <p className={`text-lg font-bold ${theme === 'dark' ? 'text-readable' : 'text-gray-900'}`}>{contract.endDate}</p>
              </div>
            </div>

            <div className={`border-t ${theme === 'dark' ? 'border-dark-border' : 'border-gray-200'} pt-6`}>
              <h3 className={`text-sm font-bold ${theme === 'dark' ? 'text-readable' : 'text-gray-900'} mb-4`}>Covered Equipment</h3>
              <div className="space-y-3">
                {contract.equipment.map((item, idx) => (
                  <div key={idx} className={`flex items-center justify-between p-4 ${theme === 'dark' ? 'dark-background border-dark-border' : 'bg-gray-50'} rounded-xl border ${theme === 'dark' ? 'border-dark-border' : ''}`}>
                    <div>
                      <p className={`font-bold ${theme === 'dark' ? 'text-readable' : 'text-gray-900'}`}>{item.name}</p>
                      <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>Model: {item.model} • Serial: {item.serial}</p>
                    </div>
                    <CheckCircle2 className={`w-5 h-5 ${theme === 'dark' ? 'text-green-400' : 'text-green-600'}`} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Service Coverage */}
          <div className={`${theme === 'dark' ? 'glass border-dark-border' : 'bg-white border-gray-200'} rounded-[32px] p-8 shadow-sm border`}>
            <h2 className={`text-xl font-bold ${theme === 'dark' ? 'text-readable' : 'text-gray-900'} mb-6`}>Service Coverage</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {contract.coverage.map((item, idx) => (
                <div key={idx} className={`flex items-start space-x-3 p-3 ${theme === 'dark' ? 'dark-background border-dark-border' : 'bg-gray-50'} rounded-lg border ${theme === 'dark' ? 'border-dark-border' : ''}`}>
                  <CheckCircle2 className="w-5 h-5 text-brand-secondary mt-0.5 flex-shrink-0" />
                  <span className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Terms & Conditions */}
          <div className={`${theme === 'dark' ? 'glass border-dark-border' : 'bg-white border-gray-200'} rounded-[32px] p-8 shadow-sm border`}>
            <div className="flex items-center justify-between mb-4">
              <h2 className={`text-xl font-bold ${theme === 'dark' ? 'text-readable' : 'text-gray-900'}`}>Terms & Conditions</h2>
              <button
                onClick={() => setShowTerms(!showTerms)}
                className="text-sm font-bold text-brand-secondary hover:underline flex items-center space-x-2"
              >
                <FileText className="w-4 h-4" />
                <span>{showTerms ? 'Hide' : 'View'} Full Terms</span>
              </button>
            </div>
            {showTerms && (
              <div className={`mt-4 space-y-4 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'} border-t ${theme === 'dark' ? 'border-dark-border' : 'border-gray-200'} pt-4`}>
                <div>
                  <h4 className={`font-bold ${theme === 'dark' ? 'text-readable' : 'text-gray-900'} mb-2`}>1. Service Level Agreement</h4>
                  <p className="mb-2">Response times are guaranteed based on service tier. Tier 1 Premium includes 4-hour onsite response for critical issues during business hours, and 8-hour response for non-critical issues.</p>
                </div>
                <div>
                  <h4 className={`font-bold ${theme === 'dark' ? 'text-readable' : 'text-gray-900'} mb-2`}>2. Coverage Scope</h4>
                  <p className="mb-2">This contract covers all parts, labor, and software updates for the specified equipment. Exclusions include: damage from misuse, unauthorized modifications, or acts of nature.</p>
                </div>
                <div>
                  <h4 className={`font-bold ${theme === 'dark' ? 'text-readable' : 'text-gray-900'} mb-2`}>3. Renewal Terms</h4>
                  <p className="mb-2">Contract automatically renews unless cancelled 30 days prior to expiration. Early termination fees may apply. Multi-year commitments include volume discounts.</p>
                </div>
                <div>
                  <h4 className={`font-bold ${theme === 'dark' ? 'text-readable' : 'text-gray-900'} mb-2`}>4. Compliance & Reporting</h4>
                  <p className="mb-2">Monthly compliance reports provided for HIPAA and ISO 13485 requirements. Audit logs maintained for 7 years per regulatory standards.</p>
                </div>
                <div>
                  <h4 className={`font-bold ${theme === 'dark' ? 'text-readable' : 'text-gray-900'} mb-2`}>5. Payment Terms</h4>
                  <p className="mb-2">Monthly billing on the 1st of each month. Net 30 payment terms. Annual prepayment options available with 5% discount.</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar - Renewal Options */}
        <aside className="space-y-6">
          <div className={`${theme === 'dark' ? 'glass border-dark-border' : 'bg-white border-gray-200'} rounded-[32px] p-8 shadow-lg border sticky top-24`}>
            <h2 className={`text-lg font-bold ${theme === 'dark' ? 'text-readable' : 'text-gray-900'} mb-6`}>Renewal Options</h2>

            {/* Term Selection */}
            <div className="mb-6">
              <label className={`text-sm font-bold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'} mb-3 block`}>Contract Term</label>
              <div className="grid grid-cols-3 gap-2">
                {['12', '24', '36'].map((term) => {
                  const discount = getTermDiscount(parseInt(term));
                  return (
                    <button
                      key={term}
                      onClick={() => handleTermChange(term)}
                      className={`py-3 px-4 rounded-xl font-bold text-sm transition-all flex flex-col items-center justify-center space-y-1 ${
                        selectedTerm === term
                          ? 'bg-brand-primary text-white shadow-lg'
                          : theme === 'dark' 
                            ? 'dark-background border-dark-border text-gray-300 hover:bg-opacity-80 border'
                            : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200'
                      }`}
                    >
                      <span>{term} mo</span>
                      {discount > 0 && (
                        <span className={`text-[10px] font-bold ${selectedTerm === term ? 'text-white/90' : theme === 'dark' ? 'text-green-400' : 'text-green-600'}`}>
                          Save {discount * 100}%
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Renewal Option Selection */}
            <div className="mb-6">
              <label className={`text-sm font-bold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'} mb-3 block`}>Renewal Plan</label>
              <div className="space-y-3">
                {Object.entries(contract.renewalOptions)
                  .filter(([key]) => {
                    // Hide Optimized Plan if term is not 36 months
                    if (key === 'optimized' && selectedTerm !== '36') {
                      return false;
                    }
                    return true;
                  })
                  .map(([key, option]) => {
                    const effectiveMonthly = getEffectiveMonthlyCost(key);
                    const termDiscount = getTermDiscount(parseInt(selectedTerm));
                    const baseMonthly = option.monthlyCost;
                    return (
                      <button
                        key={key}
                        onClick={() => setSelectedOption(key)}
                        disabled={key === 'optimized' && selectedTerm !== '36'}
                        className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                          selectedOption === key
                            ? 'border-brand-primary bg-teal-50 dark:bg-teal-900/20'
                            : theme === 'dark'
                              ? 'border-dark-border hover:border-gray-600'
                              : 'border-gray-200 hover:border-gray-300'
                        } ${key === 'optimized' && selectedTerm !== '36' ? 'opacity-50 cursor-not-allowed' : ''}`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className={`font-bold ${theme === 'dark' ? 'text-readable' : 'text-gray-900'}`}>{option.name}</h4>
                            <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} mt-1`}>{option.description}</p>
                            {key === 'optimized' && selectedTerm !== '36' && (
                              <p className={`text-xs ${theme === 'dark' ? 'text-amber-400' : 'text-amber-600'} mt-1 font-bold`}>
                                Available only for 36-month contracts
                              </p>
                            )}
                          </div>
                          {selectedOption === key && (
                            <CheckCircle2 className="w-5 h-5 text-brand-secondary flex-shrink-0" />
                          )}
                        </div>
                        <div className={`flex items-center justify-between mt-3 pt-3 border-t ${theme === 'dark' ? 'border-dark-border' : 'border-gray-200'}`}>
                          <div>
                            <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>Monthly</p>
                            <div className="flex items-center space-x-2">
                              {termDiscount > 0 && baseMonthly !== effectiveMonthly ? (
                                <>
                                  <p className={`text-sm line-through ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>
                                    ${baseMonthly.toLocaleString()}
                                  </p>
                                  <p className={`text-lg font-bold ${theme === 'dark' ? 'text-readable' : 'text-gray-900'}`}>
                                    ${Math.round(effectiveMonthly).toLocaleString()}/mo
                                  </p>
                                </>
                              ) : (
                                <p className={`text-lg font-bold ${theme === 'dark' ? 'text-readable' : 'text-gray-900'}`}>
                                  ${baseMonthly.toLocaleString()}/mo
                                </p>
                              )}
                            </div>
                            {termDiscount > 0 && (
                              <p className={`text-xs ${theme === 'dark' ? 'text-green-400' : 'text-green-600'} mt-1`}>
                                {termDiscount * 100}% term discount applied
                              </p>
                            )}
                          </div>
                          {option.savings !== 0 && (
                            <div className={`text-right ${option.savings > 0 ? (theme === 'dark' ? 'text-green-400' : 'text-green-600') : (theme === 'dark' ? 'text-gray-400' : 'text-gray-500')}`}>
                              <p className="text-xs font-bold">
                                {option.savings > 0 ? 'Save' : 'Additional'} ${Math.abs(option.savings).toLocaleString()}/yr
                              </p>
                            </div>
                          )}
                        </div>
                      </button>
                    );
                  })}
              </div>
            </div>

            {/* Summary */}
            <div className={`border-t ${theme === 'dark' ? 'border-dark-border' : 'border-gray-200'} pt-6 mb-6`}>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>Selected Term</span>
                  <span className={`font-bold ${theme === 'dark' ? 'text-readable' : 'text-gray-900'}`}>{selectedTerm} months</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>Monthly Cost</span>
                  <span className={`font-bold ${theme === 'dark' ? 'text-readable' : 'text-gray-900'}`}>
                    ${Math.round(getEffectiveMonthlyCost(selectedOption)).toLocaleString()}/mo
                  </span>
                </div>
                {getTermDiscount(parseInt(selectedTerm)) > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>Term Discount</span>
                    <span className={`font-bold ${theme === 'dark' ? 'text-green-400' : 'text-green-600'}`}>
                      {getTermDiscount(parseInt(selectedTerm)) * 100}%
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>Total Contract Value</span>
                  <span className={`font-bold ${theme === 'dark' ? 'text-readable' : 'text-gray-900'}`}>${Math.round(calculateTotal()).toLocaleString()}</span>
                </div>
                {calculateSavings() > 0 && (
                  <div className={`flex justify-between text-sm pt-2 border-t ${theme === 'dark' ? 'border-dark-border' : 'border-gray-200'}`}>
                    <span className={`font-bold ${theme === 'dark' ? 'text-green-400' : 'text-green-600'}`}>Total Savings</span>
                    <span className={`font-bold ${theme === 'dark' ? 'text-green-400' : 'text-green-600'}`}>${Math.round(calculateSavings()).toLocaleString()}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={handleRenew}
                disabled={isRenewing}
                className="w-full py-4 bg-brand-primary text-white rounded-full font-bold shadow-lg hover:bg-[#007a7a] transition-all flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isRenewing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                    <span>Processing Renewal...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Renew Contract</span>
                  </>
                )}
              </button>
              <div className="flex space-x-2">
                <button className={`flex-1 py-3 ${theme === 'dark' ? 'dark-background border-dark-border text-gray-300 hover:bg-opacity-80' : 'bg-gray-50 text-gray-700 border border-gray-200 hover:bg-gray-100'} rounded-full font-bold text-sm transition-all flex items-center justify-center space-x-2 border`}>
                  <Download className="w-4 h-4" />
                  <span>Download</span>
                </button>
                <button className={`flex-1 py-3 ${theme === 'dark' ? 'dark-background border-dark-border text-gray-300 hover:bg-opacity-80' : 'bg-gray-50 text-gray-700 border border-gray-200 hover:bg-gray-100'} rounded-full font-bold text-sm transition-all flex items-center justify-center space-x-2 border`}>
                  <Share2 className="w-4 h-4" />
                  <span>Share</span>
                </button>
              </div>
            </div>

            {/* Info Box */}
            <div className={`mt-6 p-4 ${theme === 'dark' ? 'bg-blue-900/30 border-blue-600/30' : 'bg-blue-50 border-blue-100'} rounded-xl border`}>
              <div className="flex items-start space-x-3">
                <Shield className={`w-5 h-5 ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'} mt-0.5 flex-shrink-0`} />
                <div>
                  <p className={`text-xs font-bold ${theme === 'dark' ? 'text-blue-300' : 'text-blue-900'} mb-1`}>Renewal Protection</p>
                  <p className={`text-xs ${theme === 'dark' ? 'text-blue-200' : 'text-blue-700'}`}>
                    Your service will continue uninterrupted. Renewal takes effect immediately upon confirmation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default ContractRenewal;

