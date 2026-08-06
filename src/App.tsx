import React, { useState, useEffect } from 'react';
import { QuestionnaireData, LeadRecord, BuyerType } from './types';
import { Header } from './components/Header';
import { ProgressBar } from './components/ProgressBar';
import { Step1Buyer } from './components/Step1Buyer';
import { Step2Goal } from './components/Step2Goal';
import { Step3Branch } from './components/Step3Branch';
import { Step4MilkHabit } from './components/Step4MilkHabit';
import { Step4Symptoms } from './components/Step4Symptoms';
import { StepAdultIssues } from './components/StepAdultIssues';
import { Step5Contact } from './components/Step5Contact';
import { Step6ThankYou } from './components/Step6ThankYou';
import { AdminDrawer } from './components/AdminDrawer';
import { Heart, Sparkles } from 'lucide-react';
import { AnimatePresence } from 'motion/react';

const INITIAL_FORM_DATA: QuestionnaireData = {
  BUYER_TYPE: '',
  PRIMARY_GOAL: '',
  PRIMARY_GOAL_OTHER: '',
  CHILD_AGE: '',
  CHILD_AGE_OTHER: '',
  EATING_GROWTH_ISSUES: [],
  MILK_TYPE: ['Susu formula'],
  MILK_TYPE_OTHER: '',
  BRAND: '',
  PREFERENCE_NOTE: '',
  MILK_REJECT: 'Tidak',
  PREVIOUS_TRY_NOTE: '',
  NIGHT_FEED: '-',
  BOTTLES_PER_DAY: '3x sehari',
  BOTTLES_PER_DAY_CUSTOM: '',
  ADULT_STATUS: '',
  ADULT_STATUS_OTHER: '',
  ADULT_ISSUE_DETAIL: 'Tiada',
  OTHER_SYMPTOMS: ['Tiada'],
  OTHER_SYMPTOMS_CUSTOM: '',
  CONTACT_NAME: '',
  CONTACT_PHONE: '',
  CHILD_NAME: '',
  REF_CODE: '',
  NOTES: '',
  CONSENT_CONTACT: true,
};

export const formatPhoneNumber = (phone: string): string => {
  if (!phone) return '';
  let cleaned = phone.replace(/\D/g, '');
  if (!cleaned) return phone;
  if (cleaned.startsWith('0')) {
    cleaned = '60' + cleaned.slice(1);
  } else if (cleaned.startsWith('1')) {
    cleaned = '60' + cleaned;
  }
  return cleaned;
};

export default function App() {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [formData, setFormData] = useState<QuestionnaireData>(INITIAL_FORM_DATA);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submittedLeadId, setSubmittedLeadId] = useState<string>('');
  
  // Admin Lead Manager State
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);
  const [leadsList, setLeadsList] = useState<LeadRecord[]>([]);
  const [isAdminMode, setIsAdminMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const searchParams = new URLSearchParams(window.location.search);
      return (
        searchParams.has('admin') ||
        window.location.pathname.startsWith('/admin') ||
        window.location.hash === '#admin'
      );
    }
    return false;
  });

  // Fetch stored leads for admin panel
  const fetchLeads = async () => {
    try {
      const res = await fetch('/api/leads');
      const json = await res.json();
      if (json.success && Array.isArray(json.leads)) {
        setLeadsList(json.leads);
      }
    } catch (err) {
      console.error('Error fetching leads:', err);
    }
  };

  useEffect(() => {
    let refCode = '';
    if (typeof window !== 'undefined') {
      const searchParams = new URLSearchParams(window.location.search);
      const refFromUrl = searchParams.get('ref') || searchParams.get('aff');
      if (refFromUrl) {
        refCode = refFromUrl.trim();
        try {
          localStorage.setItem('puremil_ref_code', refCode);
        } catch (e) {
          console.error(e);
        }
      } else {
        try {
          refCode = localStorage.getItem('puremil_ref_code') || '';
        } catch (e) {
          console.error(e);
        }
      }
    }
    if (refCode) {
      setFormData((prev) => ({ ...prev, REF_CODE: refCode }));
    }
    fetchLeads();
  }, []);

  const updateFormData = (fields: Partial<QuestionnaireData>) => {
    setFormData((prev) => ({ ...prev, ...fields }));
  };

  const isAdultFlow = formData.BUYER_TYPE === 'Diri sendiri';
  const isRefuseMilkGoal = formData.PRIMARY_GOAL === 'Anak tak suka susu';

  const handleNextStep = () => {
    setCurrentStep((prev) => {
      if (isAdultFlow) {
        if (prev === 1) return 3;
        if (prev === 3) return 5;
        if (prev === 5) return 6;
      }
      if (prev === 2 && isRefuseMilkGoal) {
        return 5;
      }
      return Math.min(prev + 1, 7);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrevStep = () => {
    setCurrentStep((prev) => {
      if (isAdultFlow) {
        if (prev === 6) return 5;
        if (prev === 5) return 3;
        if (prev === 3) return 1;
      }
      if (prev === 5 && isRefuseMilkGoal) {
        return 2;
      }
      return Math.max(prev - 1, 1);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitForm = async () => {
    setIsSubmitting(true);
    try {
      // Format payload for API submission
      const finalGoal = isAdultFlow
        ? (formData.ADULT_STATUS ? `Dewasa: ${formData.ADULT_STATUS}` : 'Diri sendiri')
        : formData.PRIMARY_GOAL === 'Lain-lain' && formData.PRIMARY_GOAL_OTHER
        ? `Lain-lain: ${formData.PRIMARY_GOAL_OTHER}`
        : formData.PRIMARY_GOAL;

      const milkList = Array.isArray(formData.MILK_TYPE)
        ? formData.MILK_TYPE
        : [formData.MILK_TYPE];

      const finalMilkType = milkList
        .map((m) =>
          m === 'Lain-lain' && formData.MILK_TYPE_OTHER
            ? `Lain-lain: ${formData.MILK_TYPE_OTHER}`
            : m
        )
        .join(', ');

      const eatingGrowthStr = Array.isArray(formData.EATING_GROWTH_ISSUES)
        ? formData.EATING_GROWTH_ISSUES.join(', ')
        : formData.EATING_GROWTH_ISSUES || '';

      const finalBottles =
        formData.BOTTLES_PER_DAY === 'Lain-lain' && formData.BOTTLES_PER_DAY_CUSTOM
          ? `Lain-lain: ${formData.BOTTLES_PER_DAY_CUSTOM}`
          : formData.BOTTLES_PER_DAY || '3x sehari';

      const finalPrefNote =
        formData.PREFERENCE_NOTE || (eatingGrowthStr ? `Isu: ${eatingGrowthStr}` : '-');

      const yrs = (formData.CHILD_AGE || '').trim();
      const mths = (formData.CHILD_AGE_MONTHS || '').trim();
      let finalChildAge = '';
      if (yrs && mths) {
        finalChildAge = `${yrs} tahun ${mths} bulan`;
      } else if (yrs) {
        finalChildAge = `${yrs} tahun`;
      } else if (mths) {
        finalChildAge = `${mths} bulan`;
      }

      const formattedPhone = formatPhoneNumber(formData.CONTACT_PHONE || '');
      const refCodeStored = typeof window !== 'undefined' ? (localStorage.getItem('puremil_ref_code') || '') : '';
      const finalRefCode = formData.REF_CODE || refCodeStored || '-';

      const payload = {
        ...formData,
        CHILD_NAME: formData.CHILD_NAME || '',
        CONTACT_PHONE: formattedPhone,
        REF_CODE: finalRefCode,
        CHILD_AGE: finalChildAge,
        PRIMARY_GOAL: finalGoal,
        FLOW_ID: formData.PRIMARY_GOAL || formData.ADULT_STATUS || '-',
        MILK_TYPE: finalMilkType,
        EATING_GROWTH_ISSUES: eatingGrowthStr,
        BOTTLES_PER_DAY: finalBottles,
        PREFERENCE_NOTE: finalPrefNote,
        ACTION_TYPE: 'Soal Selidik Puremil'
      };

      setFormData(prev => ({ ...prev, CONTACT_PHONE: formattedPhone, REF_CODE: finalRefCode }));

      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const json = await res.json();
      if (json.success) {
        setSubmittedLeadId(json.leadId || `PM-${Date.now().toString().slice(-6)}`);
        setCurrentStep(7);
        fetchLeads();
      } else {
        alert('Ralat menyimpan maklumat: ' + (json.error || 'Sila cuba lagi'));
      }
    } catch (err) {
      console.error('Submission failed:', err);
      // Fallback lead ID on network issue
      const fallbackId = `PM-${Date.now().toString().slice(-6)}`;
      setSubmittedLeadId(fallbackId);
      setCurrentStep(7);
    } finally {
      setIsSubmitting(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleResetForm = () => {
    const refCodeStored = typeof window !== 'undefined' ? (localStorage.getItem('puremil_ref_code') || '') : '';
    setFormData({ ...INITIAL_FORM_DATA, REF_CODE: refCodeStored });
    setSubmittedLeadId('');
    setCurrentStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  let visualStep = currentStep;
  let visualTotalSteps = 6;

  if (isAdultFlow) {
    visualTotalSteps = 4;
    if (currentStep === 1) visualStep = 1;
    if (currentStep === 3) visualStep = 2;
    if (currentStep === 5) visualStep = 3;
    if (currentStep === 6) visualStep = 4;
  } else if (isRefuseMilkGoal) {
    visualTotalSteps = 4;
    if (currentStep === 5) visualStep = 3;
    if (currentStep === 6) visualStep = 4;
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-800 font-sans selection:bg-pink-200 selection:text-pink-900 flex flex-col">
      {/* Header */}
      <Header
        onOpenAdmin={() => setIsAdminOpen(true)}
        leadCount={leadsList.length}
        isAdminMode={isAdminMode}
      />

      {/* Main Questionnaire Container */}
      <main className="flex-1 max-w-md w-full mx-auto px-4 py-6 flex flex-col justify-between">
        <div className="w-full">
          {/* Progress Indicator */}
          {currentStep < 7 && (
            <ProgressBar
              currentStep={visualStep}
              totalSteps={visualTotalSteps}
              onBack={currentStep > 1 ? handlePrevStep : undefined}
            />
          )}

          {/* Form Step Cards Container */}
          <div className="bg-white/90 backdrop-blur-xs border border-pink-100/80 rounded-3xl p-5 sm:p-6 shadow-sm shadow-pink-100/50 relative overflow-hidden">
            {/* Soft decorative background glow */}
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-pink-100/50 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-blue-100/50 rounded-full blur-2xl pointer-events-none" />

            <AnimatePresence mode="wait">
              {/* PAGE 1: Untuk Siapa */}
              {currentStep === 1 && (
                <Step1Buyer
                  key="step1"
                  selectedBuyer={formData.BUYER_TYPE}
                  onSelect={(buyer: BuyerType) => updateFormData({ BUYER_TYPE: buyer })}
                  onNext={handleNextStep}
                />
              )}

              {/* PAGE 2: Tujuan Utama */}
              {currentStep === 2 && (
                <Step2Goal
                  key="step2"
                  buyerType={formData.BUYER_TYPE}
                  primaryGoal={formData.PRIMARY_GOAL}
                  primaryGoalOther={formData.PRIMARY_GOAL_OTHER || ''}
                  onSelectGoal={(goal: string) => updateFormData({ PRIMARY_GOAL: goal })}
                  onChangeGoalOther={(text: string) => updateFormData({ PRIMARY_GOAL_OTHER: text })}
                  onNext={handleNextStep}
                />
              )}

              {/* PAGE 3: Dynamic Branching (Umur & Isu Pemakanan/Tumbesaran) */}
              {currentStep === 3 && (
                <Step3Branch
                  key="step3"
                  data={formData}
                  onChange={updateFormData}
                  onNext={handleNextStep}
                />
              )}

              {/* PAGE 4: Maklumat Susu & Kekerapan Minum */}
              {currentStep === 4 && (
                <Step4MilkHabit
                  key="step4"
                  data={formData}
                  onChange={updateFormData}
                  onNext={handleNextStep}
                />
              )}

              {/* PAGE 5: Isu Kesihatan Lain / Symptoms or Adult Issues */}
              {currentStep === 5 && (
                isAdultFlow ? (
                  <StepAdultIssues
                    key="stepAdultIssues"
                    data={formData}
                    onChange={updateFormData}
                    onNext={handleNextStep}
                  />
                ) : (
                  <Step4Symptoms
                    key="step5"
                    data={formData}
                    onChange={updateFormData}
                    onNext={handleNextStep}
                  />
                )
              )}

              {/* PAGE 6: Contact Info & Submission */}
              {currentStep === 6 && (
                <Step5Contact
                  key="step5"
                  data={formData}
                  onChange={updateFormData}
                  onSubmit={handleSubmitForm}
                  isSubmitting={isSubmitting}
                />
              )}

              {/* PAGE 7: Result & Thank You Screen */}
              {currentStep === 7 && (
                <Step6ThankYou
                  key="step6"
                  data={formData}
                  leadId={submittedLeadId}
                  onReset={handleResetForm}
                />
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Footer Brand Tagline */}
        <footer className="mt-8 text-center text-xs text-slate-500 space-y-1.5 py-4">
          <div className="flex items-center justify-center gap-1 font-semibold text-slate-600">
            <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-400" />
            <span>Puremil® — Susu Tepung Penuh Krim Berkhasiat</span>
          </div>
          <p className="text-[11px] text-slate-400">
            © 2026 Puremil Malaysia. Hak Cipta Terpelihara.
          </p>
          {!isAdminMode ? (
            <div className="pt-2">
              <button
                onClick={() => {
                  const pass = prompt('Masukkan kata laluan Admin:');
                  if (pass === 'puremil123' || pass === 'admin') {
                    setIsAdminMode(true);
                  } else if (pass !== null) {
                    alert('Kata laluan tidak tepat.');
                  }
                }}
                className="text-[10px] text-slate-300 hover:text-slate-500 transition-colors cursor-pointer"
              >
                Akses Admin Panel
              </button>
            </div>
          ) : (
            <div className="pt-2 flex items-center justify-center gap-2 text-[11px] text-pink-600 font-semibold">
              <span>Mode Admin Aktif</span>
              <button
                onClick={() => setIsAdminMode(false)}
                className="underline text-slate-400 hover:text-slate-600 cursor-pointer font-normal"
              >
                (Log keluar)
              </button>
            </div>
          )}
        </footer>
      </main>

      {/* Admin Lead Manager Drawer / Modal */}
      <AdminDrawer
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        leads={leadsList}
        onRefreshLeads={fetchLeads}
      />
    </div>
  );
}
