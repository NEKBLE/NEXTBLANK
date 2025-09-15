import React, { useState, useEffect, useMemo } from 'react';
import { CloseIcon } from './icons/CloseIcon';
import { WalletIcon } from './icons/WalletIcon';
import { PiggyBankIcon } from './icons/PiggyBankIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { ClockIcon } from './icons/ClockIcon';


// --- Constants and Helper Functions ---
const enlistmentDate = new Date('2024-09-09T00:00:00');
const dischargeDate = new Date('2026-06-08T00:00:00');

const pfcDate = new Date(enlistmentDate); pfcDate.setMonth(pfcDate.getMonth() + 2);
const cplDate = new Date(pfcDate); cplDate.setMonth(cplDate.getMonth() + 6);
const sgtDate = new Date(cplDate); sgtDate.setMonth(sgtDate.getMonth() + 6);

const payScales = { 2024: { '이병': 640000, '일병': 800000, '상병': 1000000, '병장': 1250000 }, 2025: { '이병': 860000, '일병': 1000000, '상병': 1200000, '병장': 1500000 }, 2026: { '이병': 860000, '일병': 1000000, '상병': 1200000, '병장': 1500000 } };
const savingsInfo = { 2024: { amount: 400000 }, 2025: { amount: 550000 }, 2026: { amount: 550000 } };
const metaphors = [ { limit: 10, icon: '🛫', title: '이륙 허가!', text: '이제 막 활주로에 들어섰습니다.'}, { limit: 25, icon: '✈️', title: '상승 중', text: '순항 고도를 향해 날아오르고 있습니다.'}, { limit: 50, icon: '☁️', title: '순항 고도 진입', text: '비행의 절반을 향해 안정적으로 비행 중입니다.'}, { limit: 75, icon: '🌍', title: '지상이 보인다!', text: '긴 비행의 끝이 보이기 시작합니다.'}, { limit: 90, icon: '🛬', title: '착륙 준비', text: '목표 지점이 코앞입니다.'}, { limit: 99.9, icon: '🎉', title: '최종 접근', text: '활주로에 거의 닿았습니다!'}, { limit: 101, icon: '🥳', title: '전역!', text: '축하합니다! 무사히 귀환했습니다.'} ];

const msToDays = (ms: number) => ms / (1000 * 60 * 60 * 24);
const formatDate = (date: Date) => `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')}`;
const formatTime = (date: Date) => date.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
const getCurrentRank = (now: Date) => { if (now >= sgtDate) return '병장'; if (now >= cplDate) return '상병'; if (now >= pfcDate) return '일병'; return '이병'; };

const calculateTotalPayout = () => {
    let totalPrincipal = 0, totalSupport = 0; const lastPaymentMonth = new Date(dischargeDate); lastPaymentMonth.setMonth(lastPaymentMonth.getMonth() - 1); const govSupportRate = 1.0;
    for (let y = enlistmentDate.getFullYear(); y <= lastPaymentMonth.getFullYear(); y++) {
        const startMonth = (y === enlistmentDate.getFullYear()) ? enlistmentDate.getMonth() : 0; const endMonth = (y === lastPaymentMonth.getFullYear()) ? lastPaymentMonth.getMonth() : 11;
        for (let m = startMonth; m <= endMonth; m++) { const savingAmount = savingsInfo[y]?.amount || 0; totalPrincipal += savingAmount; totalSupport += savingAmount * govSupportRate; }
    }
    return totalPrincipal + totalSupport;
};

interface ServiceTrackerProps {
  onClose: () => void;
}

const GlassCard: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className = '' }) => (
    <div className={`p-4 bg-white/60 dark:bg-neutral-800/70 backdrop-blur-2xl rounded-2xl border border-black/10 dark:border-white/10 shadow-lg ${className}`}>
        {children}
    </div>
);

const ServiceTracker: React.FC<ServiceTrackerProps> = ({ onClose }) => {
    const [now, setNow] = useState(new Date());

    const totalPayout = useMemo(() => calculateTotalPayout(), []);

    useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 50);
        return () => clearInterval(timer);
    }, []);

    const totalServiceMillis = dischargeDate.getTime() - enlistmentDate.getTime();
    let servedMillis = now.getTime() - enlistmentDate.getTime();
    if (servedMillis < 0) servedMillis = 0;
    if (now > dischargeDate) servedMillis = totalServiceMillis;

    const percentage = (servedMillis / totalServiceMillis) * 100;
    const remainingDays = Math.max(0, Math.ceil(msToDays(dischargeDate.getTime() - now.getTime())));
    const currentRank = getCurrentRank(now);
    const currentYear = now.getFullYear();
    const baseSalary = payScales[currentYear]?.[currentRank] || 0;
    const monthlySaving = savingsInfo[currentYear]?.amount || 0;
    const currentSalary = baseSalary - monthlySaving;
    const currentMetaphor = metaphors.find(m => percentage < m.limit) || metaphors[metaphors.length - 1];

    return (
        <div className="fixed inset-0 bg-black/50 dark:bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 modal-overlay" onClick={onClose}>
            <div className="w-full max-w-lg bg-transparent rounded-2xl modal-content-slide-up" onClick={e => e.stopPropagation()}>
                <div className="p-4 sm:p-6 space-y-4">
                    <header className="relative flex items-center justify-center p-4 bg-white/60 dark:bg-neutral-800/70 backdrop-blur-2xl rounded-2xl border border-black/10 dark:border-white/10 shadow-lg">
                        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100">ROKAF 861 Tracker</h1>
                        <button 
                            onClick={onClose} 
                            className="absolute top-1/2 right-3 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-black/5 dark:bg-white/5 rounded-full text-slate-500 dark:text-slate-400 hover:bg-black/10 dark:hover:bg-white/10 transition-colors" 
                            aria-label="닫기"
                        >
                            <CloseIcon className="w-6 h-6" />
                        </button>
                    </header>

                    <GlassCard className="text-center">
                        <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-2">현재 복무율</p>
                        <p className="text-4xl lg:text-5xl font-bold my-1 tabular-nums bg-gradient-to-r from-sky-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                            {percentage.toFixed(7)}%
                        </p>
                        <div className="w-full bg-slate-200 dark:bg-neutral-700 rounded-full h-2.5 mt-3 overflow-hidden">
                            <div className="bg-gradient-to-r from-sky-400 via-blue-500 to-purple-600 h-full rounded-full" style={{ width: `${percentage}%` }}></div>
                        </div>
                    </GlassCard>

                    <div className="grid grid-cols-2 gap-4">
                        <GlassCard className="!p-4 flex flex-col items-center justify-center h-full text-center">
                            <WalletIcon className="w-8 h-8 mb-3 text-slate-500 dark:text-slate-400" />
                            <p className="text-xs text-slate-500 dark:text-slate-400 leading-tight">이달의 월급</p>
                            <p className="text-2xl font-bold mt-2">{currentSalary.toLocaleString()}원</p>
                        </GlassCard>
                        <GlassCard className="!p-4 flex flex-col items-center justify-center h-full text-center">
                            <PiggyBankIcon className="w-8 h-8 mb-3 text-slate-500 dark:text-slate-400" />
                            <p className="text-xs text-slate-500 dark:text-slate-400 leading-tight">군적금 수령액</p>
                            <p className="text-2xl font-bold mt-2">{totalPayout.toLocaleString()}원</p>
                        </GlassCard>
                    </div>

                    <GlassCard className="text-center">
                        <p className="text-4xl mb-2">{currentMetaphor.icon}</p>
                        <p className="font-semibold text-base mb-1">{currentMetaphor.title}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{currentMetaphor.text}</p>
                    </GlassCard>

                    <div className="grid grid-cols-3 gap-3 text-center">
                        <GlassCard className="!p-3 flex flex-col items-center justify-center h-full">
                            <CheckCircleIcon className="w-6 h-6 mb-2 text-slate-500 dark:text-slate-400"/>
                            <p className="text-xs text-slate-500 dark:text-slate-400 leading-tight">복무한 날</p>
                            <p className="text-lg font-semibold mt-1 tabular-nums">{Math.floor(msToDays(servedMillis)).toLocaleString()}일</p>
                        </GlassCard>
                        <GlassCard className="!p-3 flex flex-col items-center justify-center h-full">
                            <ClockIcon className="w-6 h-6 mb-2 text-slate-500 dark:text-slate-400"/>
                            <p className="text-xs text-slate-500 dark:text-slate-400 leading-tight">남은 날</p>
                            <p className="text-lg font-semibold mt-1 tabular-nums">{remainingDays.toLocaleString()}일</p>
                        </GlassCard>
                         <GlassCard className="!p-3 flex flex-col items-center justify-center h-full">
                            <ClockIcon className="w-6 h-6 mb-2 text-slate-500 dark:text-slate-400"/>
                            <p className="text-xs text-slate-500 dark:text-slate-400 leading-tight">현재 시각</p>
                            <p className="text-lg font-semibold tabular-nums mt-1">{formatTime(now)}</p>
                        </GlassCard>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServiceTracker;