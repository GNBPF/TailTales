import React from 'react';
import { Screen } from '../types';

interface Props {
  onNavigate: (screen: Screen) => void;
  screen: Screen;
}

export const OnboardingScreens: React.FC<Props> = ({ onNavigate, screen }) => {
  if (screen === Screen.PROFILE_SETUP) {
    return (
      <div className="relative flex min-h-screen flex-col bg-background-light">
        <div className="h-1/3 w-full absolute top-0 bg-cover opacity-20" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBXCZK33KzaRMt7-rYzn1JXWJI2_kBU3Kq-FkSCw7iIzAUEl-hCKi_eJXwk95DSK26SC1RLyhx7odnLuLo9Dgz4ffFRoMx7x-zmei70XAlRr2-jdf8YJSW9Yqaza-3dLsV7ylneYH5TPA5LYnb6kAH9gOlUss57Fvn5P19WS_yEkU2oPOftVVXuZOHX5_CM5m_ZeZDOPNeBJMP_IOxCwvIf6Fny3OpRv4HEf1fGnXUlcXTb3f3d37U59XJxu087qXKyvRBCMEPdPJQ")' }}></div>
        <div className="relative z-10 flex flex-1 flex-col p-6">
          <header className="flex items-center justify-between">
            <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white/80" onClick={() => onNavigate(Screen.SIGNUP)}><span className="material-symbols-outlined">arrow_back_ios_new</span></button>
            <span className="text-sm font-semibold uppercase tracking-wider text-subtle-light">Step 2 of 4</span>
            <div className="w-10"></div>
          </header>
          <div className="mt-8 text-center">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4"><span className="material-symbols-outlined text-4xl text-primary">person</span></div>
            <h1 className="text-3xl font-bold">Set Up Your Profile</h1>
          </div>
          <div className="mt-8 flex flex-col gap-4">
            <input className="w-full rounded-xl border border-border-light bg-white p-4 pl-12 h-14" placeholder="Full Name" />
            <input className="w-full rounded-xl border border-border-light bg-white p-4 pl-12 h-14" placeholder="Phone Number" />
            <div className="mt-4"><button onClick={() => onNavigate(Screen.VERIFY_IDENTITY)} className="w-full rounded-xl bg-primary py-4 text-white font-bold shadow-lg">Save & Continue</button></div>
          </div>
        </div>
      </div>
    );
  }

  if (screen === Screen.VERIFY_IDENTITY) {
    return (
      <div className="flex flex-col min-h-screen bg-background-light p-4">
        <header className="flex items-center mb-6"><button onClick={() => onNavigate(Screen.PROFILE_SETUP)}><span className="material-symbols-outlined">arrow_back</span></button><h2 className="flex-1 text-center font-bold text-lg">Verify Your Identity</h2><div className="w-6"></div></header>
        <div className="w-full h-48 rounded-xl bg-cover bg-center mb-6" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA4fszh1IBVed6RJrKuLdqdWObhE_03liGepBhNhRKaEwmUYjWL9cCPHMdNZJzLw8MSfTNQpityK6j_-B59GdwpXbigAHyDS_j7rMV1Q-ubflybWWJR7rZXpsaQfc_jcRijy6oxjSzq6T_joFTU5LmPUqCGcO8rAbPpm_GuFdsd6Wc1x6O4HhCox7fWTzHhOepqXvUFud5jYJLeeLktwyIWJ2_Q0ncE-puWyQS56ktCQAmNKG5z7guDIoONwam8W0nclI0SFFq3fNQ")' }}></div>
        <h1 className="text-3xl font-bold mb-2">Upload Your ID</h1>
        <p className="text-text-light mb-6">We need to verify your identity with a government-issued ID.</p>
        <div className="border-2 border-dashed border-primary/50 rounded-lg p-8 flex flex-col items-center justify-center bg-primary/10 mb-8 cursor-pointer" onClick={() => onNavigate(Screen.VERIFICATION_PENDING)}>
          <span className="material-symbols-outlined text-4xl text-primary mb-2">upload_file</span>
          <p className="font-semibold text-primary">Tap to upload your ID</p>
        </div>
        <button onClick={() => onNavigate(Screen.VERIFICATION_PENDING)} className="w-full bg-primary text-white font-bold py-4 rounded-full mt-auto">Upload ID</button>
      </div>
    );
  }

  if (screen === Screen.VERIFICATION_PENDING) {
    return (
      <div className="flex flex-col min-h-screen bg-background-light items-center justify-center p-6 text-center">
        <div className="w-64 h-64 bg-contain bg-center bg-no-repeat mb-6" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCEf2a-3R_93Cz6-ic0vIT0KKlZeFUkVdnku7lyQFqqnXy0tjUS0uGpM4tMutrwHyIQBr2FdmPlU_eVfmKG79SOowrLCepjxZW-7Z1da72VTDMjzmnZ3kgnhKF6L37F5W4mj88ZNxogOvuvQ3i_HvZ1quT-0K5VsSZ4WibugWtkyULDVLbbOHLOnf0VsuJm2xI-FkqgIagIEXl451V5hcI4ApjTIrZIrbD0qsnxW25PDZcIUSaTAmmnb3M-9mYdAg-j9UxT9WnT4yE")' }}></div>
        <h1 className="text-3xl font-bold text-sky-blue mb-4">Just a little 'paws'...</h1>
        <p className="text-text-light mb-8">Your application is under review. This usually takes 24-48 hours.</p>
        <button onClick={() => onNavigate(Screen.OWNER_DASHBOARD)} className="w-full max-w-sm bg-sunny-yellow text-text-light font-bold py-4 rounded-full">Go to Dashboard (Demo)</button>
      </div>
    );
  }

  return null;
};