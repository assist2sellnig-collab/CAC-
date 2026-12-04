/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  ShieldCheck,
  FileText,
  Building2,
  Globe,
  Mail,
  CheckCircle2,
  Phone,
  MessageSquare,
  HelpCircle,
  ArrowRight,
  Calculator,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Award,
  Users,
  Briefcase,
  Clock,
  Check,
  AlertTriangle,
  ExternalLink,
  Menu,
  X,
  Send,
  Star
} from 'lucide-react';

interface ServiceItem {
  id: string;
  title: string;
  category: string;
  badge: string;
  description: string;
  timeline: string;
  benefits: string[];
  requirements: string[];
  basePrice: string;
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'services' | 'estimator' | 'checklist' | 'initiative' | 'faq' | 'contact'>('services');

  // Estimator state
  const [selectedServiceType, setSelectedServiceType] = useState<string>('business_name');
  const [hasTIN, setHasTIN] = useState<boolean>(false);
  const [includeSCUML, setIncludeSCUML] = useState<boolean>(false);
  const [includeAnnualReturns, setIncludeAnnualReturns] = useState<boolean>(false);

  // Checklist state
  const [checklistType, setChecklistType] = useState<'business_name' | 'llc' | 'ngo' | 'scuml'>('business_name');

  // Inquiry modal state
  const [inquiryModalOpen, setInquiryModalOpen] = useState<boolean>(false);
  const [inquiryService, setInquiryService] = useState<string>('CAC Business Name Registration');
  const [clientName, setClientName] = useState<string>('');
  const [clientPhone, setClientPhone] = useState<string>('');
  const [clientBusinessName, setClientBusinessName] = useState<string>('');
  const [clientMessage, setClientMessage] = useState<string>('');
  const [inquirySubmitted, setInquirySubmitted] = useState<boolean>(false);

  // Initiative alert email
  const [alertEmail, setAlertEmail] = useState<string>('');
  const [alertSubscribed, setAlertSubscribed] = useState<boolean>(false);

  // FAQ expanded state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const services: ServiceItem[] = [
    {
      id: 'business_name',
      title: 'CAC Business Name Registration',
      category: 'Registration',
      badge: 'Most Popular for Startups',
      description: 'For entrepreneurs, traders, freelancers, consultants, vendors and small-business owners who want to establish a recognised business identity.',
      timeline: '3 - 7 Working Days',
      benefits: [
        'Official CAC Certificate of Registration',
        'Status Report with Business Particulars',
        'Eligibility for Corporate Bank Account',
        'Enhanced customer trust and credibility'
      ],
      requirements: [
        'Two proposed business names (for availability check)',
        'Passport photograph of proprietor(s)',
        'Valid Government-issued ID (NIN, Voter Card, Driver License, International Passport)',
        'Residential address, phone number & email address'
      ],
      basePrice: 'Affordable Professional Fee'
    },
    {
      id: 'llc',
      title: 'CAC Limited Liability Company (LTD)',
      category: 'Registration',
      badge: 'For Growing Businesses',
      description: 'For entrepreneurs and business owners who want to establish a limited liability company and build a more structured business organisation.',
      timeline: '5 - 10 Working Days',
      benefits: [
        'Certificate of Incorporation',
        'Memorandum and Articles of Association (MEMART)',
        'Status Report & Share Allotment details',
        'Tax Identification Number (TIN) included',
        'Separation of personal and business liability'
      ],
      requirements: [
        'Two proposed company names',
        'Details of Directors and Shareholders (Min. 2 for standard LLC or 1 for Single Shareholder LLC)',
        'Valid ID & Passport photographs of Directors/Shareholders',
        'Share capital structure details',
        'Registered business address'
      ],
      basePrice: 'Comprehensive Corporate Package'
    },
    {
      id: 'ngo',
      title: 'NGO, Foundation & Incorporated Trustee',
      category: 'Non-Profit',
      badge: 'Communities & Charities',
      description: 'For individuals and groups establishing foundations, associations, churches, clubs and other eligible non-profit organisations.',
      timeline: '15 - 30 Working Days',
      benefits: [
        'Certificate of Incorporation for Incorporated Trustees',
        'Registered Constitution of the Organisation',
        'Trustees appointment documentation',
        'Eligibility for grants, donations and international partnerships'
      ],
      requirements: [
        'Proposed names for the NGO/Foundation (Choose 2)',
        'Details and IDs of Trustees (Minimum of 2 trustees)',
        'Aims and objectives of the organisation',
        'Affidavit and newspaper publication support (handled by Assist2sell)'
      ],
      basePrice: 'Specialised Non-Profit Service'
    },
    {
      id: 'scuml',
      title: 'SCUML Registration',
      category: 'Compliance',
      badge: 'Mandatory for Designated Non-Financial Businesses',
      description: 'Assistance with applicable Special Control Unit Against Money Laundering (SCUML) registration requirements for compliance.',
      timeline: '7 - 14 Working Days',
      benefits: [
        'Official SCUML Certificate',
        'Full compliance with CBN and EFCC regulations',
        'Ability to open and operate corporate accounts for DNFBFI sectors (real estate, law, accounting, jewelry, consulting, etc.)'
      ],
      requirements: [
        'CAC Certificate of Incorporation / Business Name',
        'Tax Identification Number (TIN)',
        'Company Bank Account details',
        'Directors BVN & Valid IDs'
      ],
      basePrice: 'Professional Compliance Support'
    },
    {
      id: 'annual_returns',
      title: 'CAC Annual Returns Filing',
      category: 'Compliance',
      badge: 'Keep Your Business Active',
      description: 'Support for businesses and incorporated organisations that need to fulfil their applicable annual filing obligations with the Corporate Affairs Commission.',
      timeline: '2 - 4 Working Days',
      benefits: [
        'Prevention of CAC penalties and status downgrade',
        'Official Annual Returns acknowledgment receipt',
        'Maintains company "Active" status on the CAC portal',
        'Crucial for loan applications and contract bids'
      ],
      requirements: [
        'CAC Registration Number / BN Number',
        'Details of current business operations / accounts summary',
        'Previous filing receipts (if any)'
      ],
      basePrice: 'Fast & Reliable Filing'
    },
    {
      id: 'compliance',
      title: 'Business Compliance & Documentation Support',
      category: 'Advisory',
      badge: 'Tailored Support',
      description: 'Guidance and assistance with relevant business documentation, TIN generation, restructuring and compliance requirements.',
      timeline: 'As Required',
      benefits: [
        'Expert advisory from registration specialists',
        'Document verification and updates (change of address, directors, etc.)',
        'Seamless transition from Business Name to LTD'
      ],
      requirements: [
        'Existing CAC documents',
        'Details of required updates or support'
      ],
      basePrice: 'Custom Consultation'
    }
  ];

  const faqs = [
    {
      q: 'Why should I register my business with CAC if it is still small?',
      a: 'Registering your business establishes credibility with customers, allows you to open a corporate bank account in your business name, positions you for government or private contracts, and protects your brand identity. Plus, with upcoming initiatives like free .ng domains for registered businesses, early registration puts you in prime position.'
    },
    {
      q: 'What is the difference between a Business Name and a Limited Liability Company (LLC)?',
      a: 'A Business Name (Enterprise) is ideal for sole proprietors, freelancers, and small shops, offering simpler compliance. A Limited Liability Company (LTD) is a distinct legal entity separate from its owners, offering personal liability protection and is preferred when seeking investors, loans, or scaling into a large corporation.'
    },
    {
      q: 'What is the CAC Free .ng Domain and Website Initiative?',
      a: 'The Corporate Affairs Commission (CAC) has announced plans to provide registered Nigerian businesses with free .ng domain names, professional email addresses, and websites to boost digital adoption. While official portal opening and final guidelines are pending, getting your business registered now ensures you are ready when it launches.'
    },
    {
      q: 'How long does CAC registration take with Assist2sell?',
      a: 'A standard Business Name typically takes 3 to 7 working days once all requirements are submitted. Limited Liability Companies take 5 to 10 working days. We guide you through every step to ensure swift approval without delays.'
    },
    {
      q: 'How do I contact Assist2sell to start my registration?',
      a: 'You can easily reach us via WhatsApp at 08061651713 or 08164713876, or click any "Get Started on WhatsApp" button on this site to initiate an instant chat with our support team.'
    }
  ];

  const handleWhatsAppInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const phoneNum = '2348061651713';
    const text = encodeURIComponent(
      `Hello Assist2sell! I want to get started with *${inquiryService}*.\n\n` +
      `*My Name:* ${clientName || 'Not specified'}\n` +
      `*Phone Number:* ${clientPhone || 'Not specified'}\n` +
      `*Preferred Business Name:* ${clientBusinessName || 'Need assistance with name search'}\n` +
      `*Message / Notes:* ${clientMessage || 'Please guide me through the process and requirements.'}`
    );
    window.open(`https://wa.me/${phoneNum}?text=${text}`, '_blank');
    setInquirySubmitted(true);
  };

  const directWhatsAppChat = (serviceTitle?: string) => {
    const phoneNum = '2348061651713';
    const msg = serviceTitle
      ? encodeURIComponent(`Hello Assist2sell, I am interested in your *${serviceTitle}* service. Please guide me on the next steps.`)
      : encodeURIComponent('Hello Assist2sell, I would like to inquire about business registration and support services.');
    window.open(`https://wa.me/${phoneNum}?text=${msg}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-emerald-600 selection:text-white">
      {/* Top Banner / Announcement */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-slate-900 text-white text-xs md:text-sm py-2 px-4 text-center font-medium shadow-inner flex flex-wrap items-center justify-center gap-2">
        <span className="bg-amber-500 text-slate-950 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider text-[10px]">
          CAC Update
        </span>
        <span>Position your business for upcoming Free .ng Domains, Web & Professional Email initiatives!</span>
        <a
          href="https://wa.me/2348061651713?text=Hello%20Assist2sell,%20I%20want%20to%20inquire%20about%20business%20registration%20and%20the%20free%20.ng%20domain%20readiness."
          target="_blank"
          rel="noopener noreferrer"
          className="underline font-semibold hover:text-amber-300 inline-flex items-center gap-1 ml-1"
        >
          Chat with an Expert <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      {/* Navigation Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-800 flex items-center justify-center text-white shadow-md shadow-emerald-600/20">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <span className="text-lg md:text-xl font-bold tracking-tight text-slate-900 block leading-tight">
                Assist2sell <span className="text-emerald-700">Global</span>
              </span>
              <span className="text-xs text-slate-500 font-medium tracking-wide uppercase">
                Business Registration & Support Services
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold text-slate-700">
            <button
              onClick={() => setActiveTab('services')}
              className={`transition-colors hover:text-emerald-600 pb-1 border-b-2 ${activeTab === 'services' ? 'border-emerald-600 text-emerald-700' : 'border-transparent'}`}
            >
              Our Services
            </button>
            <button
              onClick={() => setActiveTab('estimator')}
              className={`transition-colors hover:text-emerald-600 pb-1 border-b-2 ${activeTab === 'estimator' ? 'border-emerald-600 text-emerald-700' : 'border-transparent'}`}
            >
              Cost & Timeline
            </button>
            <button
              onClick={() => setActiveTab('checklist')}
              className={`transition-colors hover:text-emerald-600 pb-1 border-b-2 ${activeTab === 'checklist' ? 'border-emerald-600 text-emerald-700' : 'border-transparent'}`}
            >
              Requirements Checklist
            </button>
            <button
              onClick={() => setActiveTab('initiative')}
              className={`transition-colors hover:text-emerald-600 pb-1 border-b-2 flex items-center gap-1 ${activeTab === 'initiative' ? 'border-emerald-600 text-emerald-700' : 'border-transparent'}`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Free .ng Initiative
            </button>
            <button
              onClick={() => setActiveTab('faq')}
              className={`transition-colors hover:text-emerald-600 pb-1 border-b-2 ${activeTab === 'faq' ? 'border-emerald-600 text-emerald-700' : 'border-transparent'}`}
            >
              FAQ
            </button>
          </nav>

          {/* Action Button */}
          <div className="hidden md:flex items-center gap-4">
            <div className="text-right">
              <span className="block text-[11px] text-slate-500 font-medium">Talk to an Expert</span>
              <a href="tel:08061651713" className="text-sm font-bold text-emerald-700 hover:underline">
                0806 165 1713
              </a>
            </div>
            <button
              onClick={() => {
                setInquiryService('CAC Business Name Registration');
                setInquiryModalOpen(true);
              }}
              className="bg-emerald-700 hover:bg-emerald-800 text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-md shadow-emerald-700/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" /> Get Started Now
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-700 hover:text-emerald-700"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-3 shadow-lg">
            <button
              onClick={() => { setActiveTab('services'); setMobileMenuOpen(false); }}
              className="block w-full text-left px-3 py-2 rounded-lg font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"
            >
              Our Services
            </button>
            <button
              onClick={() => { setActiveTab('estimator'); setMobileMenuOpen(false); }}
              className="block w-full text-left px-3 py-2 rounded-lg font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"
            >
              Cost & Timeline
            </button>
            <button
              onClick={() => { setActiveTab('checklist'); setMobileMenuOpen(false); }}
              className="block w-full text-left px-3 py-2 rounded-lg font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"
            >
              Requirements Checklist
            </button>
            <button
              onClick={() => { setActiveTab('initiative'); setMobileMenuOpen(false); }}
              className="block w-full text-left px-3 py-2 rounded-lg font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-amber-500" /> Free .ng Domain Initiative
            </button>
            <button
              onClick={() => { setActiveTab('faq'); setMobileMenuOpen(false); }}
              className="block w-full text-left px-3 py-2 rounded-lg font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"
            >
              FAQ & Guidance
            </button>
            <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
              <button
                onClick={() => { setInquiryModalOpen(true); setMobileMenuOpen(false); }}
                className="w-full bg-emerald-700 text-white py-3 rounded-xl font-semibold text-center flex items-center justify-center gap-2 shadow-md"
              >
                <MessageSquare className="w-4 h-4" /> Start Registration (WhatsApp)
              </button>
              <a
                href="tel:08061651713"
                className="w-full bg-slate-100 text-slate-800 py-2.5 rounded-xl font-semibold text-center flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-emerald-700" /> Call: 0806 165 1713
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-emerald-950 text-white py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm font-semibold tracking-wide">
              <Sparkles className="w-4 h-4 text-amber-400" /> Assist2sell Global Concepts Limited
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Your business deserves more than just a name. It deserves <span className="text-emerald-400 underline decoration-amber-400 decoration-wavy">recognition</span>, credibility and opportunity!
            </h1>
            <p className="text-slate-300 text-base sm:text-lg lg:text-xl font-normal leading-relaxed max-w-2xl">
              What if the next big business opportunity comes your way, but your business isn't properly registered to take advantage of it? Let Assist2sell handle your CAC registration, compliance, and digital positioning.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={() => {
                  setInquiryService('CAC Business Name Registration');
                  setInquiryModalOpen(true);
                }}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-8 py-4 rounded-xl shadow-lg shadow-emerald-600/30 transition-all flex items-center gap-3 text-base cursor-pointer"
              >
                <MessageSquare className="w-5 h-5" /> Start Registration on WhatsApp <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => setActiveTab('estimator')}
                className="bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-4 rounded-xl border border-white/20 transition-all flex items-center gap-2 text-base backdrop-blur-xs cursor-pointer"
              >
                <Calculator className="w-5 h-5 text-emerald-400" /> Calculate Requirements & Cost
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-800 text-slate-300 text-xs sm:text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>100% CAC Authorized Agent</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Fast & Transparent Process</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Free Digital Readiness Guidance</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-slate-900/90 border border-slate-700/80 rounded-3xl p-6 sm:p-8 shadow-2xl relative backdrop-blur-xl">
              <div className="absolute -top-3 -right-3 bg-amber-500 text-slate-950 font-extrabold text-xs px-3.5 py-1 rounded-full shadow-md uppercase tracking-wider">
                Hot Opportunity 🔥
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Globe className="w-6 h-6 text-emerald-400" /> CAC Free .ng Domain Initiative
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  The Corporate Affairs Commission has announced plans to provide registered Nigerian businesses with free <span className="text-emerald-400 font-semibold">.ng domain names</span>, professional emails, and websites.
                </p>
                <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700 space-y-2 text-xs text-slate-300">
                  <div className="flex items-start gap-2">
                    <span className="text-amber-400 font-bold">⚠️ Notice:</span>
                    <span>Application procedures and official commencement dates are yet to be announced. Get your business registration ready now!</span>
                  </div>
                </div>

                <div className="pt-2">
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Get notified when official applications open:
                  </label>
                  {alertSubscribed ? (
                    <div className="bg-emerald-900/60 border border-emerald-500/50 text-emerald-200 p-3 rounded-xl text-xs flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                      <span>Thank you! You are on our priority alert list for the .ng domain initiative.</span>
                    </div>
                  ) : (
                    <form onSubmit={(e) => { e.preventDefault(); if (alertEmail) setAlertSubscribed(true); }} className="flex gap-2">
                      <input
                        type="email"
                        required
                        value={alertEmail}
                        onChange={(e) => setAlertEmail(e.target.value)}
                        placeholder="Enter your email address"
                        className="bg-slate-950 border border-slate-700 text-white px-3 py-2.5 rounded-xl text-xs flex-1 focus:outline-none focus:border-emerald-500"
                      />
                      <button
                        type="submit"
                        className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer"
                      >
                        Notify Me
                      </button>
                    </form>
                  )}
                </div>

                <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-slate-400">Direct WhatsApp Lines:</span>
                  <div className="flex gap-3 font-bold text-xs text-emerald-400">
                    <a href="https://wa.me/2348061651713" target="_blank" rel="noopener noreferrer" className="hover:underline">
                      0806 165 1713
                    </a>
                    <span>•</span>
                    <a href="https://wa.me/2348164713876" target="_blank" rel="noopener noreferrer" className="hover:underline">
                      0816 471 3876
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Navigation Bar */}
      <div className="bg-white border-b border-slate-200 shadow-xs sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto space-x-1 sm:space-x-4 py-3 no-scrollbar">
            <button
              onClick={() => setActiveTab('services')}
              className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer ${activeTab === 'services' ? 'bg-emerald-700 text-white shadow-md shadow-emerald-700/20' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
            >
              <Briefcase className="w-4 h-4" /> Our Services ({services.length})
            </button>
            <button
              onClick={() => setActiveTab('estimator')}
              className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer ${activeTab === 'estimator' ? 'bg-emerald-700 text-white shadow-md shadow-emerald-700/20' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
            >
              <Calculator className="w-4 h-4" /> Cost & Service Estimator
            </button>
            <button
              onClick={() => setActiveTab('checklist')}
              className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer ${activeTab === 'checklist' ? 'bg-emerald-700 text-white shadow-md shadow-emerald-700/20' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
            >
              <FileText className="w-4 h-4" /> Document Checklist
            </button>
            <button
              onClick={() => setActiveTab('initiative')}
              className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer ${activeTab === 'initiative' ? 'bg-emerald-700 text-white shadow-md shadow-emerald-700/20' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
            >
              <Globe className="w-4 h-4" /> Free .ng & Web Hub
            </button>
            <button
              onClick={() => setActiveTab('faq')}
              className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer ${activeTab === 'faq' ? 'bg-emerald-700 text-white shadow-md shadow-emerald-700/20' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
            >
              <HelpCircle className="w-4 h-4" /> FAQ & Guidance
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Body */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">

        {/* TAB 1: SERVICES */}
        {activeTab === 'services' && (
          <div className="space-y-12 animate-fadeIn">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <span className="text-emerald-700 font-bold uppercase tracking-widest text-xs">Professional Portfolio</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
                Comprehensive Business Registration & Compliance Services
              </h2>
              <p className="text-slate-600 text-base sm:text-lg">
                At Assist2sell Global Concepts Limited, we help entrepreneurs, startups, small businesses, and non-profits navigate formalisation with ease.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((svc) => (
                <div
                  key={svc.id}
                  className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 p-6 sm:p-8 flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                        {svc.category}
                      </span>
                      <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-emerald-600" /> {svc.timeline}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                      {svc.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {svc.description}
                    </p>

                    <div className="pt-2 border-t border-slate-100 space-y-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Key Benefits:</h4>
                      <ul className="space-y-1.5">
                        {svc.benefits.map((ben, idx) => (
                          <li key={idx} className="text-xs text-slate-700 flex items-start gap-2">
                            <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{ben}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2 space-y-1.5">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Requirements:</h4>
                      <ul className="space-y-1">
                        {svc.requirements.map((req, idx) => (
                          <li key={idx} className="text-xs text-slate-600 flex items-start gap-1.5">
                            <span className="text-emerald-600 font-bold">•</span>
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="block text-[10px] text-slate-400 uppercase font-semibold">Service Fee</span>
                      <span className="text-xs sm:text-sm font-bold text-emerald-700">{svc.basePrice}</span>
                    </div>
                    <button
                      onClick={() => {
                        setInquiryService(svc.title);
                        setInquiryModalOpen(true);
                      }}
                      className="bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-md shadow-emerald-700/20 transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <MessageSquare className="w-3.5 h-3.5" /> Start Now
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Hidden Cost Section */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-3xl p-8 sm:p-12 shadow-2xl space-y-8">
              <div className="max-w-3xl space-y-3">
                <span className="text-amber-400 font-bold text-xs uppercase tracking-widest">Risk Management</span>
                <h3 className="text-2xl sm:text-3xl font-extrabold">The Hidden Cost of Operating an Unregistered Business</h3>
                <p className="text-slate-300 text-sm sm:text-base">
                  Many entrepreneurs postpone registration thinking their business is still small. Here is what you miss out on daily:
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold text-lg">1</div>
                  <h4 className="font-bold text-base text-white">Reduced Credibility</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Potential customers, corporate partners, and institutional buyers have more confidence in a properly registered business with verifiable documentation.
                  </p>
                </div>
                <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold text-lg">2</div>
                  <h4 className="font-bold text-base text-white">Missed Opportunities</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Lucrative contracts, grants, partnerships, and institutional supply opportunities frequently require formal CAC registration and corporate bank accounts.
                  </p>
                </div>
                <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold text-lg">3</div>
                  <h4 className="font-bold text-base text-white">Identity Barriers</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Without official registration, building a solid brand foundation, securing trademarks, and scaling operations securely becomes exceptionally difficult.
                  </p>
                </div>
                <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold text-lg">4</div>
                  <h4 className="font-bold text-base text-white">Compliance Risks</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Delaying compliance obligations can lead to avoidable regulatory bottlenecks, penalties, and missed eligibility for government digital programs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: ESTIMATOR */}
        {activeTab === 'estimator' && (
          <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
            <div className="text-center space-y-3">
              <span className="text-emerald-700 font-bold uppercase tracking-widest text-xs">Interactive Tool</span>
              <h2 className="text-3xl font-extrabold text-slate-900">Cost & Service Estimator</h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Configure your registration requirements to get an estimated timeline and connect directly with our specialists on WhatsApp.
              </p>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-10 space-y-8">
              <div className="space-y-4">
                <label className="block text-sm font-bold text-slate-800">1. Select Business Registration / Service Type:</label>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    { id: 'business_name', label: 'CAC Business Name', time: '3-7 Days', desc: 'Sole Proprietor / Enterprise' },
                    { id: 'llc', label: 'Limited Liability (LTD)', time: '5-10 Days', desc: 'Corporate Company Structure' },
                    { id: 'ngo', label: 'NGO / Foundation', time: '15-30 Days', desc: 'Incorporated Trustees' },
                    { id: 'scuml', label: 'SCUML Registration', time: '7-14 Days', desc: 'DNFBFI Compliance' },
                    { id: 'annual_returns', label: 'CAC Annual Returns', time: '2-4 Days', desc: 'Active Status Maintenance' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setSelectedServiceType(item.id)}
                      className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${selectedServiceType === item.id ? 'border-emerald-600 bg-emerald-50/50 shadow-md ring-2 ring-emerald-600/20' : 'border-slate-200 hover:border-slate-300 bg-white'}`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold text-slate-900 text-sm">{item.label}</span>
                          {selectedServiceType === item.id && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                        </div>
                        <p className="text-xs text-slate-500">{item.desc}</p>
                      </div>
                      <span className="mt-3 text-[11px] font-semibold text-emerald-700 bg-emerald-100/70 px-2.5 py-1 rounded-lg w-fit">
                        ⏱️ {item.time}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 space-y-4">
                <label className="block text-sm font-bold text-slate-800">2. Additional Add-ons & Compliance:</label>
                <div className="grid sm:grid-cols-3 gap-4">
                  <label className={`p-4 rounded-2xl border flex items-center gap-3 cursor-pointer transition-all ${hasTIN ? 'border-emerald-600 bg-emerald-50/40' : 'border-slate-200 bg-white'}`}>
                    <input
                      type="checkbox"
                      checked={hasTIN}
                      onChange={(e) => setHasTIN(e.target.checked)}
                      className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500"
                    />
                    <div>
                      <span className="block text-xs font-bold text-slate-800">Tax ID (TIN) Generation</span>
                      <span className="text-[11px] text-slate-500">FIRS Corporate TIN Integration</span>
                    </div>
                  </label>

                  <label className={`p-4 rounded-2xl border flex items-center gap-3 cursor-pointer transition-all ${includeSCUML ? 'border-emerald-600 bg-emerald-50/40' : 'border-slate-200 bg-white'}`}>
                    <input
                      type="checkbox"
                      checked={includeSCUML}
                      onChange={(e) => setIncludeSCUML(e.target.checked)}
                      className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500"
                    />
                    <div>
                      <span className="block text-xs font-bold text-slate-800">Include SCUML Support</span>
                      <span className="text-[11px] text-slate-500">For regulated sectors</span>
                    </div>
                  </label>

                  <label className={`p-4 rounded-2xl border flex items-center gap-3 cursor-pointer transition-all ${includeAnnualReturns ? 'border-emerald-600 bg-emerald-50/40' : 'border-slate-200 bg-white'}`}>
                    <input
                      type="checkbox"
                      checked={includeAnnualReturns}
                      onChange={(e) => setIncludeAnnualReturns(e.target.checked)}
                      className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500"
                    />
                    <div>
                      <span className="block text-xs font-bold text-slate-800">Annual Returns Support</span>
                      <span className="text-[11px] text-slate-500">Filing compliance</span>
                    </div>
                  </label>
                </div>
              </div>

              {/* Estimate Summary Box */}
              <div className="bg-gradient-to-r from-emerald-900 to-slate-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
                <div className="space-y-2 text-center md:text-left">
                  <span className="text-xs uppercase font-bold tracking-wider text-amber-400">Estimate Summary</span>
                  <h3 className="text-xl sm:text-2xl font-extrabold">
                    {selectedServiceType === 'business_name' && 'CAC Business Name Registration'}
                    {selectedServiceType === 'llc' && 'Limited Liability Company (LTD)'}
                    {selectedServiceType === 'ngo' && 'NGO & Foundation Registration'}
                    {selectedServiceType === 'scuml' && 'SCUML Registration Assistance'}
                    {selectedServiceType === 'annual_returns' && 'CAC Annual Returns Filing'}
                  </h3>
                  <p className="text-slate-300 text-xs sm:text-sm">
                    Includes official government statutory fees, professional consultation, documentation review & digital delivery.
                  </p>
                </div>

                <div className="flex flex-col items-center md:items-end shrink-0 gap-3">
                  <div className="text-center md:text-right">
                    <span className="block text-[11px] text-slate-400">Estimated Timeline</span>
                    <span className="text-lg font-bold text-amber-400">
                      {selectedServiceType === 'business_name' && '3 - 7 Working Days'}
                      {selectedServiceType === 'llc' && '5 - 10 Working Days'}
                      {selectedServiceType === 'ngo' && '15 - 30 Working Days'}
                      {selectedServiceType === 'scuml' && '7 - 14 Working Days'}
                      {selectedServiceType === 'annual_returns' && '2 - 4 Working Days'}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      const titleMap: Record<string, string> = {
                        business_name: 'CAC Business Name Registration',
                        llc: 'CAC Limited Liability Company (LTD)',
                        ngo: 'NGO, Foundation & Incorporated Trustee',
                        scuml: 'SCUML Registration',
                        annual_returns: 'CAC Annual Returns Filing'
                      };
                      setInquiryService(titleMap[selectedServiceType]);
                      setInquiryModalOpen(true);
                    }}
                    className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold px-6 py-3 rounded-xl shadow-lg transition-all flex items-center gap-2 text-sm cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" /> Proceed via WhatsApp <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: CHECKLIST */}
        {activeTab === 'checklist' && (
          <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
            <div className="text-center space-y-3">
              <span className="text-emerald-700 font-bold uppercase tracking-widest text-xs">Document Preparation</span>
              <h2 className="text-3xl font-extrabold text-slate-900">CAC Registration Requirements Checklist</h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Select your registration type below to view the exact information and documents required to get started smoothly.
              </p>
            </div>

            <div className="flex justify-center gap-2 flex-wrap">
              {[
                { id: 'business_name', label: 'Business Name' },
                { id: 'llc', label: 'Limited Liability (LTD)' },
                { id: 'ngo', label: 'NGO / Foundation' },
                { id: 'scuml', label: 'SCUML Registration' },
              ].map((btn) => (
                <button
                  key={btn.id}
                  onClick={() => setChecklistType(btn.id as any)}
                  className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all cursor-pointer ${checklistType === btn.id ? 'bg-emerald-700 text-white shadow-md' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'}`}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-10 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">
                    {checklistType === 'business_name' && 'Checklist: CAC Business Name Registration'}
                    {checklistType === 'llc' && 'Checklist: Limited Liability Company (LTD)'}
                    {checklistType === 'ngo' && 'Checklist: NGO, Foundation & Incorporated Trustee'}
                    {checklistType === 'scuml' && 'Checklist: SCUML Compliance Registration'}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Have these items ready when you contact Assist2sell for prompt processing.
                  </p>
                </div>
                <button
                  onClick={() => directWhatsAppChat(checklistType)}
                  className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-700" /> Send Checklist to WhatsApp
                </button>
              </div>

              <div className="space-y-4">
                {checklistType === 'business_name' && [
                  { title: '1. Two Proposed Business Names', desc: 'Provide 2 unique name options in order of preference (e.g. "A & B Ventures" or "Apex Global Services"). We run an availability check on the CAC portal.' },
                  { title: '2. Nature of Business / Objectives', desc: 'A clear description of what your business does (e.g. general merchandise, fashion design, IT consulting, agribusiness).' },
                  { title: '3. Personal Details of Proprietor', desc: 'Full residential address, phone number, email address, and date of birth.' },
                  { title: '4. Valid Government-Issued ID', desc: 'National Identity Card (NIN slip or card), Voter Card, International Passport, or Driver License.' },
                  { title: '5. Passport Photograph', desc: 'A clear digital passport photograph of the proprietor.' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="w-7 h-7 rounded-full bg-emerald-700 text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      {idx + 1}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{item.title}</h4>
                      <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}

                {checklistType === 'llc' && [
                  { title: '1. Two Proposed Company Names', desc: 'Two preferred names ending with "Limited" or "LTD" (e.g. "Apex Innovations Limited").' },
                  { title: '2. Share Capital Structure', desc: 'Proposed share capital amount (e.g. 1,000,000 shares) and percentage distribution among shareholders.' },
                  { title: '3. Details of Directors & Shareholders', desc: 'Full names, addresses, phone numbers, and emails of all directors and shareholders (Minimum of 2).' },
                  { title: '4. Valid IDs & Passports', desc: 'Valid government-issued IDs and passport photographs for all directors and shareholders.' },
                  { title: '5. Registered Office Address', desc: 'Physical business address in Nigeria where official notices can be sent.' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="w-7 h-7 rounded-full bg-emerald-700 text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      {idx + 1}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{item.title}</h4>
                      <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}

                {checklistType === 'ngo' && [
                  { title: '1. Two Proposed NGO / Foundation Names', desc: 'Must end with "Foundation", "Inc.", "Association", or "Care Initiative".' },
                  { title: '2. Aims and Objectives', desc: 'Detailed statement of the charitable, educational, religious, or community objectives.' },
                  { title: '3. Details of Trustees', desc: 'Full names, occupations, residential addresses, and phone numbers of at least two (2) trustees.' },
                  { title: '4. Valid IDs of Trustees', desc: 'Government-issued ID and passport photographs for all appointed trustees.' },
                  { title: '5. Newspaper Publication & Constitution', desc: 'Assist2sell handles drafting the constitution and newspaper advertisement requirements.' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="w-7 h-7 rounded-full bg-emerald-700 text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      {idx + 1}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{item.title}</h4>
                      <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}

                {checklistType === 'scuml' && [
                  { title: '1. CAC Certificate of Registration / Incorporation', desc: 'Your existing Business Name or Limited Liability Company certificate.' },
                  { title: '2. Tax Identification Number (TIN)', desc: 'Valid FIRS TIN certificate for the business.' },
                  { title: '3. Corporate Bank Account Details', desc: 'Bank reference letter or account opening confirmation.' },
                  { title: '4. Directors BVN & Valid IDs', desc: 'Bank Verification Number and government IDs of company directors.' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="w-7 h-7 rounded-full bg-emerald-700 text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      {idx + 1}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{item.title}</h4>
                      <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end">
                <button
                  onClick={() => {
                    setInquiryService(`Checklist Submission: ${checklistType.toUpperCase()}`);
                    setInquiryModalOpen(true);
                  }}
                  className="bg-emerald-700 hover:bg-emerald-800 text-white px-6 py-3 rounded-xl text-sm font-bold shadow-md transition-all flex items-center gap-2 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" /> Submit Requirements via WhatsApp <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: INITIATIVE (.NG DOMAINS) */}
        {activeTab === 'initiative' && (
          <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
            <div className="bg-gradient-to-br from-emerald-900 via-slate-900 to-slate-950 text-white rounded-3xl p-8 sm:p-12 shadow-2xl space-y-8">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold">
                <Globe className="w-4 h-4" /> Digital Economy Positioning
              </div>
              <div className="space-y-4">
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                  The New Opportunity: Free Websites, .NG Domains & Business Emails
                </h2>
                <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                  The Corporate Affairs Commission (CAC) has unveiled plans involving strategic partnerships to provide registered Nigerian businesses with incredible digital assets:
                </p>
              </div>

              <div className="grid sm:grid-cols-3 gap-6 pt-4">
                <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 space-y-3">
                  <Globe className="w-8 h-8 text-emerald-400" />
                  <h3 className="font-bold text-white text-base">Free .ng Domain Names</h3>
                  <p className="text-xs text-slate-300">
                    Give your business a local, trusted Nigerian web identity (.ng or .com.ng) to boost credibility.
                  </p>
                </div>
                <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 space-y-3">
                  <Mail className="w-8 h-8 text-emerald-400" />
                  <h3 className="font-bold text-white text-base">Professional Email</h3>
                  <p className="text-xs text-slate-300">
                    Ditch generic email addresses. Communicate with clients using your own brand domain (e.g. info@yourbusiness.ng).
                  </p>
                </div>
                <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 space-y-3">
                  <Building2 className="w-8 h-8 text-emerald-400" />
                  <h3 className="font-bold text-white text-base">Business Websites</h3>
                  <p className="text-xs text-slate-300">
                    Establish a professional online storefront or landing page without bearing all initial setup costs yourself.
                  </p>
                </div>
              </div>

              <div className="bg-amber-500/10 border border-amber-500/30 p-6 rounded-2xl space-y-3">
                <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                  <AlertTriangle className="w-5 h-5 shrink-0" />
                  <span>Important Clarification & Disclaimer</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  The initiative's commencement date, final eligibility requirements, and official application procedures have <strong>not yet been officially announced</strong> by the CAC. Applications are not currently open.
                </p>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-semibold">
                  This makes right now the ideal time to get your business registration foundation in order, rather than waiting until the initiative officially begins and facing sudden rushes.
                </p>
              </div>

              <div className="pt-4 flex flex-wrap gap-4 items-center justify-between border-t border-slate-800">
                <div>
                  <span className="block text-xs font-bold text-white">Ready to secure your registration foundation?</span>
                  <span className="text-xs text-slate-400">Talk directly with Assist2sell specialists today.</span>
                </div>
                <button
                  onClick={() => {
                    setInquiryService('Free .ng Readiness & CAC Registration');
                    setInquiryModalOpen(true);
                  }}
                  className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-6 py-3 rounded-xl text-sm transition-all shadow-lg flex items-center gap-2 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" /> Chat on WhatsApp <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: FAQ */}
        {activeTab === 'faq' && (
          <div className="max-w-3xl mx-auto space-y-8 animate-fadeIn">
            <div className="text-center space-y-3">
              <span className="text-emerald-700 font-bold uppercase tracking-widest text-xs">Got Questions?</span>
              <h2 className="text-3xl font-extrabold text-slate-900">Frequently Asked Questions</h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Everything you need to know about business registration, compliance, and Assist2sell services.
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full p-6 text-left font-bold text-slate-900 flex items-center justify-between gap-4 hover:bg-slate-50 cursor-pointer"
                  >
                    <span className="text-base sm:text-lg flex items-center gap-3">
                      <HelpCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                      {faq.q}
                    </span>
                    {openFaq === idx ? <ChevronUp className="w-5 h-5 text-slate-400 shrink-0" /> : <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />}
                  </button>
                  {openFaq === idx && (
                    <div className="px-6 pb-6 text-slate-600 text-sm leading-relaxed border-t border-slate-100 pt-4 bg-slate-50/50">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* CTA Box */}
            <div className="bg-emerald-700 text-white rounded-3xl p-8 text-center space-y-4 shadow-xl">
              <h3 className="text-2xl font-bold">Have a specific question not listed here?</h3>
              <p className="text-emerald-100 text-sm max-w-xl mx-auto">
                Our support team is ready to answer all your questions and guide you through your business formalisation journey.
              </p>
              <button
                onClick={() => directWhatsAppChat('General Inquiry')}
                className="bg-white text-emerald-900 font-bold px-8 py-3.5 rounded-xl shadow-lg hover:bg-emerald-50 transition-all inline-flex items-center gap-2 text-sm cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-emerald-700" /> Chat Now on WhatsApp
              </button>
            </div>
          </div>
        )}

      </main>

      {/* Trust & Testimonials Section */}
      <section className="bg-slate-100 py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-200">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-emerald-700 font-bold text-xs uppercase tracking-widest">Client Success</span>
            <h2 className="text-3xl font-extrabold text-slate-900">Trusted by Nigerian Entrepreneurs & Startups</h2>
            <p className="text-slate-600 text-sm sm:text-base">
              See what business owners say about Assist2sell Global Concepts Limited.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "Assist2sell made my business name registration seamless. I received my certificate faster than I expected, and their guidance was top-notch.",
                author: "Mrs. Folashade Adeleke",
                role: "Online Fashion Vendor, Lagos"
              },
              {
                quote: "I wanted to upgrade from an enterprise to a Limited Liability Company. Assist2sell handled everything professionally with zero stress.",
                author: "Chinedu Okafor",
                role: "Tech Startup Founder, Abuja"
              },
              {
                quote: "Very reliable and transparent service. They also guided us on compliance and annual returns so our business remains active on the CAC portal.",
                author: "Aminu Ibrahim",
                role: "Consultant & Logistics Provider, Kano"
              }
            ].map((test, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-700 text-sm leading-relaxed italic">
                    "{test.quote}"
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100">
                  <h4 className="font-bold text-slate-900 text-sm">{test.author}</h4>
                  <span className="text-xs text-slate-500">{test.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry Modal */}
      {inquiryModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative animate-scaleUp max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => { setInquiryModalOpen(false); setInquirySubmitted(false); }}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 p-2"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">Instant WhatsApp Booking</span>
                <h3 className="text-2xl font-extrabold text-slate-900">Start Your Registration</h3>
                <p className="text-slate-600 text-xs sm:text-sm">
                  Fill in your details below to generate your pre-filled WhatsApp message for <strong className="text-slate-900">{inquiryService}</strong>.
                </p>
              </div>

              {inquirySubmitted ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h4 className="text-lg font-bold text-emerald-900">WhatsApp Chat Initiated!</h4>
                  <p className="text-xs sm:text-sm text-emerald-700">
                    If WhatsApp didn't open automatically, you can message our support lines directly at <strong className="font-bold">08061651713</strong> or <strong className="font-bold">08164713876</strong>.
                  </p>
                  <button
                    onClick={() => setInquiryModalOpen(false)}
                    className="bg-emerald-700 text-white font-bold px-6 py-2.5 rounded-xl text-xs"
                  >
                    Close Window
                  </button>
                </div>
              ) : (
                <form onSubmit={handleWhatsAppInquiry} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Selected Service</label>
                    <input
                      type="text"
                      disabled
                      value={inquiryService}
                      className="w-full bg-slate-100 border border-slate-200 text-slate-800 font-semibold px-4 py-3 rounded-xl text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Adebayo Ogunlesi"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-4 py-3 rounded-xl text-xs focus:outline-none focus:border-emerald-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number (WhatsApp) *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 08030000000"
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-4 py-3 rounded-xl text-xs focus:outline-none focus:border-emerald-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Proposed Business Name(s)</label>
                    <input
                      type="text"
                      placeholder="e.g. Apex Global Ventures"
                      value={clientBusinessName}
                      onChange={(e) => setClientBusinessName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-4 py-3 rounded-xl text-xs focus:outline-none focus:border-emerald-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Additional Notes / Questions</label>
                    <textarea
                      rows={3}
                      placeholder="Tell us any specific details or questions you have..."
                      value={clientMessage}
                      onChange={(e) => setClientMessage(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-4 py-3 rounded-xl text-xs focus:outline-none focus:border-emerald-600 resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-emerald-700/20 transition-all flex items-center justify-center gap-2 text-sm cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" /> Send Inquiry to WhatsApp (+234 806 165 1713)
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Floating WhatsApp Quick Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => directWhatsAppChat()}
          className="bg-emerald-600 hover:bg-emerald-500 text-white p-4 rounded-full shadow-2xl flex items-center gap-3 transition-all hover:scale-105 cursor-pointer group"
          title="Chat with Assist2sell on WhatsApp"
        >
          <MessageSquare className="w-6 h-6 fill-white" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-in-out whitespace-nowrap text-sm font-bold">
            Chat on WhatsApp
          </span>
        </button>
      </div>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">Assist2sell</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              ASSIST2SELL GLOBAL CONCEPTS LIMITED — Building Businesses That Inspire Trust, Attract Opportunities, and Grow Sustainably.
            </p>
            <div className="text-xs font-semibold text-emerald-400">
              REGISTER SMART. BUILD CREDIBILITY. POSITION YOUR BUSINESS FOR OPPORTUNITY.
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setActiveTab('services')} className="hover:text-white transition-colors">
                  Our Services
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('estimator')} className="hover:text-white transition-colors">
                  Cost & Timeline Estimator
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('checklist')} className="hover:text-white transition-colors">
                  Document Requirements
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('initiative')} className="hover:text-white transition-colors">
                  Free .ng Domain Initiative
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('faq')} className="hover:text-white transition-colors">
                  Frequently Asked Questions
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">Our Services</h4>
            <ul className="space-y-2 text-xs">
              <li>CAC Business Name Registration</li>
              <li>CAC Limited Liability Company (LTD)</li>
              <li>NGO, Foundation & Incorporated Trustees</li>
              <li>SCUML Registration</li>
              <li>CAC Annual Returns Filing</li>
              <li>Business Compliance Support</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">Contact & WhatsApp</h4>
            <div className="space-y-3 text-xs">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href="tel:08061651713" className="hover:text-white font-semibold">0806 165 1713</a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href="tel:08164713876" className="hover:text-white font-semibold">0816 471 3876</a>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href="https://assist2sell.ng" target="_blank" rel="noopener noreferrer" className="hover:text-white font-semibold">https://assist2sell.ng</a>
              </div>
              <div className="pt-2">
                <a
                  href="https://wa.me/2348061651713"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <MessageSquare className="w-4 h-4" /> Open WhatsApp Chat
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-900 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Assist2sell Global Concepts Limited. All rights reserved. Professional CAC registration and compliance support services in Nigeria.
        </div>
      </footer>
    </div>
  );
}
