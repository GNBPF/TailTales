import React from 'react';
import { Screen } from '../types';

interface Props {
  onNavigate: (screen: Screen) => void;
  screen: Screen;
}

export const AuthScreens: React.FC<Props> = ({ onNavigate, screen }) => {
  if (screen === Screen.ROLE_SELECTION) {
    return (
      <div className="relative flex h-screen w-full flex-col overflow-hidden">
        {/* Top: Owner */}
        <div className="flex-1 flex flex-col justify-end relative cursor-pointer" onClick={() => onNavigate(Screen.SIGNUP)}>
          <div className="absolute inset-0 bg-center bg-no-repeat bg-cover" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBXCZK33KzaRMt7-rYzn1JXWJI2_kBU3Kq-FkSCw7iIzAUEl-hCKi_eJXwk95DSK26SC1RLyhx7odnLuLo9Dgz4ffFRoMx7x-zmei70XAlRr2-jdf8YJSW9Yqaza-3dLsV7ylneYH5TPA5LYnb6kAH9gOlUss57Fvn5P19WS_yEkU2oPOftVVXuZOHX5_CM5m_ZeZDOPNeBJMP_IOxCwvIf6Fny3OpRv4HEf1fGnXUlcXTb3f3d37U59XJxu087qXKyvRBCMEPdPJQ")', opacity: 0.8 }}></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#fcfaf8]/70 via-[#fcfaf8]/30 to-transparent"></div>
          <div className="relative p-6 text-center">
            <h1 className="text-[#1c130d] tracking-tight text-[32px] font-bold leading-tight">Busy day?</h1>
            <div className="flex justify-center items-center gap-2 mt-4">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#9c6c49]">I'm an Owner</p>
              <span className="material-symbols-outlined text-[#9c6c49]">arrow_downward</span>
            </div>
          </div>
        </div>
        {/* Divider */}
        <div className="relative shrink-0 flex items-center justify-center py-4 bg-[#fcfaf8] -my-1 z-10">
          <div className="w-full h-px bg-[#f47b25]/20"></div>
          <div className="absolute flex items-center justify-center w-16 h-16 bg-[#f47b25] rounded-full shadow-lg">
            <span className="material-symbols-outlined text-3xl text-white">pets</span>
          </div>
        </div>
        {/* Bottom: Walker */}
        <div className="flex-1 flex flex-col justify-start relative cursor-pointer" onClick={() => onNavigate(Screen.SIGNUP)}>
          <div className="absolute inset-0 bg-center bg-no-repeat bg-cover" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCchG-gyKAb7S0RUmDB0HAX8ZOHX21JFvmIGSDxG7ewcdECvpo_TZdULkyBwLJmwegmGdmsbeLLpNa2pz2Kxjd7Z4Xkwz5sq-Y9t5gIHAlpylhPk7iQt9tfJAyjvELdOPlUEygtx8tWcIfHPTye03QZbwub4AD5cYFBf2l-R7wfMYiv8ECl0mpwG5OdekuphOoQeuHyMehU19G6oL1y_ybS17YkMjNNTpVOa2WrZA59vViaZdREq2dyh-tusiCX4WLui_pfMjJJ8B8")', opacity: 0.8 }}></div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#fcfaf8]/70 via-[#fcfaf8]/30 to-transparent"></div>
          <div className="relative p-6 text-center">
            <div className="flex justify-center items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-[#9c6c49]">arrow_upward</span>
              <p className="text-sm font-semibold uppercase tracking-wider text-[#9c6c49]">I'm a Walker</p>
            </div>
            <h1 className="text-[#1c130d] tracking-tight text-[32px] font-bold leading-tight">Free evening?</h1>
          </div>
        </div>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-full px-4 z-20">
          <p className="text-[#9c6c49] text-sm font-normal text-center bg-[#fcfaf8]/70 backdrop-blur-sm py-2 px-4 rounded-full">Tap to choose your path</p>
        </div>
      </div>
    );
  }

  if (screen === Screen.SIGNUP) {
    return (
      <div className="flex min-h-screen w-full flex-col bg-background-light">
        <div className="w-full bg-cover bg-center min-h-[218px]" style={{ backgroundImage: 'linear-gradient(0deg, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0) 35%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAelzk4WvKMS_bP9ZeyEHHT2YAqbkYc6S3I55R82zslr2Zd1rQdtKQ68sHqA8zPEyCcGkvlksjkPlvcIIRXnnDcU0sjGsosOpA1BQralXefh2BTKAXWT8q3VePAQtWWJXdnF2kX5Mmopyzt470fx-4A4XGixyHrdX-2_DTc49eostWy20UvKQ-HglS_bf8MB61f6K-vt0z2IorQS_Ntr3vpa62wNZQqwXr6J3LI2RHl99qq_vPx7qpn9jM5IL4Z3EzOrM64X8XeCI0")' }}>
          <div className="flex h-full items-end p-6"><p className="text-white text-[32px] font-bold">Join the Pack</p></div>
        </div>
        <div className="px-4 py-6 flex flex-col gap-4">
          <p className="text-center text-text-light">Create your account to start sharing stories.</p>
          <input className="w-full rounded-lg border border-border-light bg-white p-4 h-14" placeholder="Full Name" />
          <input className="w-full rounded-lg border border-border-light bg-white p-4 h-14" placeholder="Email or Phone" />
          <input className="w-full rounded-lg border border-border-light bg-white p-4 h-14" type="password" placeholder="Password" />
          <button onClick={() => onNavigate(Screen.PROFILE_SETUP)} className="h-14 w-full rounded-lg bg-primary text-white font-bold">Create Account</button>
          <p className="text-center mt-4">Already have an account? <span className="font-bold text-primary cursor-pointer" onClick={() => onNavigate(Screen.LOGIN)}>Log In</span></p>
        </div>
      </div>
    );
  }

  if (screen === Screen.LOGIN) {
    return (
      <div className="flex flex-col min-h-screen p-4 bg-background-light">
        <div className="w-full max-w-xs mx-auto py-8">
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCP82B_NXxfaITjNqo8VwAd9QtZQPID-hqBlK31jspVtwaR-LEsK5yOwCjnso2NC-nCqWVw-VKKINNHY5gwO8ah43DbvgwyxNHzAY1iBG6pxRZ_esM4d51asuKeZ4fqf6AQyGcouIYGZKD8CIrEjIfcdbm4x-YQKPDDLyc_EkaOaGIh5Tovak9BU0QhAoS3mw2R-lXNEx-YSqpOSWzf16kFjYDV2NXRCBr8-V6P4aASVAX7FtjcUnU_J8uVDN3Vv_Sp6WDu-wG6viI" className="w-full rounded-xl object-cover h-48" alt="Happy dog" />
        </div>
        <h1 className="text-[32px] font-bold text-center text-text-light mb-8">Welcome Back!</h1>
        <div className="flex flex-col gap-4">
          <input className="w-full rounded-lg border border-border-light bg-white p-4 h-14" placeholder="Email or Phone Number" />
          <input className="w-full rounded-lg border border-border-light bg-white p-4 h-14" type="password" placeholder="Password" />
          <div className="text-right"><span className="text-sm font-medium text-sky-blue cursor-pointer" onClick={() => onNavigate(Screen.FORGOT_PASSWORD)}>Forgot Password?</span></div>
          <button onClick={() => onNavigate(Screen.OWNER_DASHBOARD)} className="h-14 w-full rounded-lg bg-primary text-white font-bold mt-4">Log In</button>
        </div>
        <div className="mt-auto pb-8 text-center">
          <p>New to TailTales? <span className="font-bold text-primary cursor-pointer" onClick={() => onNavigate(Screen.SIGNUP)}>Sign Up</span></p>
        </div>
      </div>
    );
  }

  return null;
};