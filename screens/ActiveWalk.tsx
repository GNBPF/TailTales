import React, { useState } from 'react';
import { Screen } from '../types';

interface Props {
  onNavigate: (screen: Screen) => void;
  screen: Screen;
}

export const ActiveWalkScreens: React.FC<Props> = ({ onNavigate, screen }) => {
  const [modalOpen, setModalOpen] = useState(true);

  if (screen === Screen.WALK_IN_PROGRESS) {
    return (
      <div className="flex flex-col min-h-screen bg-background-light relative">
        <header className="flex items-center p-4 bg-background-light/90 sticky top-0 z-10 backdrop-blur-sm">
          <button onClick={() => onNavigate(Screen.OWNER_DASHBOARD)}><span className="material-symbols-outlined">arrow_back</span></button>
          <h2 className="flex-1 text-center font-bold">Walk in Progress</h2>
          <button className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center text-red-500"><span className="material-symbols-outlined fill">call</span></button>
        </header>
        
        <div className="px-4 py-4 border-b border-border-light flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-cover bg-center" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBpXU3LQ0gTgg8lvCIpxegOTzA-2F0oZxygSrcyyk9nspKhaYtLg7l-EDThNBnUfYja6ZIR079gT8h5B7og0dvS9xDBq8dwnEszJHkQRtZI1EQNzPC0B9sNjtYeSxQzbWIHbDKnlYtPUg8h8Fg77e5vZhyrDR_i7w_LF6uWus5ZC972l1WTWncPylkz1gUi8Hw6jVal8rXLTEJNrp9s1bBdR3_ZqZoJiPRw-HRFsh8t5V1X1Rv6Ur8uPFLKdD71fHIhDe1YTj4Y1b4")'}}></div>
          <div className="flex-1">
            <p className="font-bold text-lg">Buddy</p>
            <p className="text-subtle-light text-sm">Golden Retriever</p>
          </div>
          <div className="text-right">
            <p className="font-bold text-base">25 mins</p>
            <p className="text-subtle-light text-sm">remaining</p>
          </div>
        </div>

        <div className="p-4 flex gap-4">
          <div className="flex flex-col items-center gap-1">
            <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center"><span className="material-symbols-outlined">looks_one</span></div>
            <div className="w-0.5 grow bg-border-light"></div>
          </div>
          <div className="flex-1 pb-8">
            <p className="font-bold">The Adventure Begins</p>
            <p className="text-sm text-subtle-light mb-2">Snap a photo to start the story!</p>
            <div className="aspect-[4/5] rounded-lg overflow-hidden relative shadow-md">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdxKTGqhONW0QVWmbs9ttkfOvK6MdGyXdp_b6gK3NsqUNneO9A0vPLm6EvnFIuuhtgrqUZpOt75WBuvykZozqRHg7ydTQMSEx-z5sO5fLhdNlBJUy5JEih5aiw2IaFX8MAcrXFsV8xL6n6KKIrCraPTwql7xxd0ApM6lmf4JUeXXKHWS2KFmmpNLD75lbes709GWxrKqSsapEeXj7w0nRmfK5gORkZHNVAvu0RN_x3PHXXM4kvu4nsGeYQHKdRjCBAZxTaJjKoPdk" className="w-full h-full object-cover" />
              <div className="absolute bottom-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded">2:35 PM</div>
            </div>
          </div>
        </div>

        {/* Modal for "Walk in Progress" */}
        {modalOpen && (
          <div className="fixed inset-0 bg-black/40 z-50 flex items-end justify-center pb-8 p-4">
            <div className="bg-white w-full max-w-sm rounded-xl p-6 shadow-xl animate-bounce-in">
              <div className="flex items-center gap-4 mb-6">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBpXU3LQ0gTgg8lvCIpxegOTzA-2F0oZxygSrcyyk9nspKhaYtLg7l-EDThNBnUfYja6ZIR079gT8h5B7og0dvS9xDBq8dwnEszJHkQRtZI1EQNzPC0B9sNjtYeSxQzbWIHbDKnlYtPUg8h8Fg77e5vZhyrDR_i7w_LF6uWus5ZC972l1WTWncPylkz1gUi8Hw6jVal8rXLTEJNrp9s1bBdR3_ZqZoJiPRw-HRFsh8t5V1X1Rv6Ur8uPFLKdD71fHIhDe1YTj4Y1b4" className="w-16 h-16 rounded-full object-cover" />
                <div>
                  <h3 className="font-bold text-lg">Walk in Progress with Buddy!</h3>
                  <p className="text-sm text-subtle-light">15 mins remaining</p>
                </div>
              </div>
              <button onClick={() => { setModalOpen(false); onNavigate(Screen.STORY_OF_WALK); }} className="w-full bg-primary text-white font-bold py-3 rounded-full">Resume Walk</button>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (screen === Screen.STORY_OF_WALK) {
    return (
      <div className="flex flex-col min-h-screen bg-background-light">
        <header className="flex items-center p-4 sticky top-0 bg-background-light z-10"><button onClick={() => onNavigate(Screen.OWNER_DASHBOARD)}><span className="material-symbols-outlined">arrow_back_ios_new</span></button><h1 className="flex-1 text-center font-bold text-lg">Story of the Walk</h1><button><span className="material-symbols-outlined">ios_share</span></button></header>
        
        <div className="p-4 flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-cover bg-center" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBOj1EW06urFHjhtO77AUY8YMXHAGO_cGE2hji9JU1VpZ2pFRE8hQGP3Pa8o65c1RQo_1yPtklR7EmjE-DvKt4T7Ptpn8mhpNWZDzOMuxssaIBK0WOCenW02c8g4IyrgIjKbIqN_P9wLnHqbeS7jpQsZCxunJpbswzxFNjnTekuI-GNRK_xbNuc8HmQ85G53Z80waPuAXn4WWwf02Zm7pelDekjjHwihqfvhgk0_bckMkI_Mu6oNP7fc-dS57rHJAJ0WAHKc_FCvFs")'}}></div>
            <div><p className="font-bold">A TailTale from Alex</p><p className="text-sm text-subtle-light">Today at 2:15 PM</p></div>
          </div>

          <div className="grid grid-cols-2 grid-rows-[200px_200px] gap-2 rounded-xl overflow-hidden">
            <div className="col-span-2 bg-cover bg-center" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDxD-QT0OTxkTrEhGyTv7nl9XtDPOxAk5Mc0yHIWsfifLqXrw4VpawY5pWnFQZEg1m4iRM3JXeS8zQEDwetbe2djem_FmuXQrRm-jVpYL5lpa6elOsnOru-kCnkBKkE6U9XUogQibtFMiaeah-s0FO2O1QIhSocqgQFOESzExH9v_-CRKpoA2d1_XaZDB_y3FRsOYrxHQr3LsR9qmuH0TknWQkkmrTwxwEVZjMMQIv3dnIASIHgfd0bjASWd6l3-ZcF6EJfaPhKPIw")'}}></div>
            <div className="bg-cover bg-center" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDQD3nbGh84PXHjmab_NSnWX3TWvKn8PAZjZTadVdvQZXzIKt0sYZNONvD3w1mM87dbBqJDj705UpTAT-MEgiyvrZkBX-IKIIpCPzorKGs3KomjiqMs8BHH95F8HfR2MCy-EVu4jTu0TFX3Yl4YdV4NZrWZJlv-T7vUfAHKocVIJHNbTRHe_P-LG1FoFqkFKfgza9h1trPa8Fj0iED9RGhrHRxUHqE8G4d_DGyoRk9f9hsDE4SJ-vu1ElFVpaZfV6NOZENZ5iDXu4w")'}}></div>
            <div className="bg-cover bg-center" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBTYGyRUNbWreVJdyPm51J-4MkJgi3S6Qj4hVOOYBLN7_PEqZCeLBk90mOUryZ-Fk5hHNjd6PWE-Ik4GhXk2RWDRBYlsMYzI1IwDd5Ma5_5d4k4WeOJ2zNEQhaMiTwqEWx-6EIRYqK5kPLH0fgHO0F_V5LFK8Lxxdc3XYmw_-sA1xz4eL6uqCXgN3yZpg39-IBXBiRHe0Q6ZEPcNvN38Vy4Y3goQqrsKfxKoDzRsnEEYI6828T348k03Tj_CZP8-q83zw0nz9WyUa0")'}}></div>
          </div>

          <div className="bg-[#FFD8A8]/50 p-5 rounded-xl flex flex-col gap-4">
            <div className="flex gap-4">
              <div className="flex-1 bg-white p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-1"><span className="material-symbols-outlined text-subtle-light">timer</span><span className="text-sm font-medium">Duration</span></div>
                <p className="text-2xl font-bold">45 min</p>
              </div>
              <div className="flex-1 bg-white p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-1"><span className="material-symbols-outlined text-subtle-light">distance</span><span className="text-sm font-medium">Distance</span></div>
                <p className="text-2xl font-bold">1.2 miles</p>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 font-bold text-sm text-subtle-light mb-1"><span className="material-symbols-outlined">pets</span> Pawsitive Moments</div>
              <p>Buddy had a great time at the park and made a new friend, a cheerful Golden Retriever!</p>
            </div>
          </div>
        </div>
        <div className="p-4 mt-auto">
          <button onClick={() => onNavigate(Screen.PAYMENT)} className="w-full bg-[#52C58B] text-white font-bold h-14 rounded-xl shadow-lg">Leave a Tip & Review</button>
        </div>
      </div>
    );
  }

  if (screen === Screen.PAYMENT) {
    return (
      <div className="flex flex-col min-h-screen bg-background-light">
        <header className="flex items-center p-4"><button onClick={() => onNavigate(Screen.OWNER_DASHBOARD)}><span className="material-symbols-outlined">close</span></button><h1 className="flex-1 text-center font-bold text-lg">The Happy Handshake</h1><div className="w-6"></div></header>
        <div className="p-4 flex flex-col items-center">
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAofiFDoMAQKRX0dAZfk2csejcsmsrlZGya38ozhU9Xj_kKLTz_RAkgjNGs5fhSJholLy_VpS3Oz0Clk08Aw3RFiDL6wYdNBvcXXrBPZMWYv9eaYGPGcLbmlJpqdVQLvdisyEYWbsGJLr9kD6q7F4S3xUJM-WsVAY5QxtMkDTP7ZsrLVRGxyFnwM_9xN_Nht0l2Pc3MzTicrnlqO7JDAY9txB7jcgNl4am6DQQq_iuWAiYQ3NiJa0YPJM0gW39bvh7FrNtZ7Aq6aew" className="w-full max-w-xs mb-6" />
          
          <div className="w-full bg-white/50 rounded-lg p-4 mb-4">
            <div className="flex justify-between py-2 text-sm"><span>Adventure Time (30 mins)</span><span>₹150</span></div>
            <div className="flex justify-between py-2 text-sm"><span>Service Trust Fee</span><span>₹20</span></div>
          </div>

          <div className="w-full mb-6">
            <div className="flex justify-between items-center mb-3"><span className="font-medium">Buy them a chai?</span><span className="font-bold text-primary">₹20</span></div>
            <div className="flex gap-3">
              <button className="flex-1 h-10 rounded-full bg-primary/20 text-sm font-medium">₹0</button>
              <button className="flex-1 h-10 rounded-full bg-primary text-white text-sm font-medium shadow-sm">₹20 ☕</button>
              <button className="flex-1 h-10 rounded-full bg-primary/20 text-sm font-medium">₹50 🥤</button>
              <button className="flex-1 h-10 rounded-full bg-primary/20 text-sm font-medium">₹100 🍔</button>
            </div>
          </div>
        </div>
        <div className="mt-auto p-4 pb-8">
          <button onClick={() => onNavigate(Screen.OWNER_DASHBOARD)} className="w-full bg-primary text-white font-bold h-14 rounded-lg shadow-lg text-lg">Send ₹190 & Say Thanks</button>
        </div>
      </div>
    );
  }

  return null;
};