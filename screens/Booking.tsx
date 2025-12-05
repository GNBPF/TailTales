
import React from 'react';
import { Screen, Walker } from '../types';
import { WALKERS, DOGS } from '../constants';

interface Props {
  onNavigate: (screen: Screen) => void;
  screen: Screen;
  selectedWalker: Walker | null;
  setSelectedWalker: (walker: Walker) => void;
}

export const BookingScreens: React.FC<Props> = ({ onNavigate, screen, selectedWalker, setSelectedWalker }) => {
  if (screen === Screen.SELECT_DOG) {
    return (
      <div className="flex flex-col min-h-screen bg-background-light">
        <header className="flex items-center p-4"><button onClick={() => onNavigate(Screen.OWNER_DASHBOARD)}><span className="material-symbols-outlined">arrow_back</span></button><h2 className="flex-1 text-center font-bold">Select Dog</h2><div className="w-6"></div></header>
        <h1 className="text-3xl font-bold px-4 pt-4">Who's going for an adventure?</h1>
        <div className="grid grid-cols-2 gap-4 p-4 mt-4">
          {DOGS.map((dog, idx) => (
            <div key={dog.id} className={`rounded-xl p-2 text-center border-2 transition-all cursor-pointer ${idx === 0 ? 'border-primary bg-primary/10' : 'border-transparent hover:bg-gray-100'}`} onClick={() => onNavigate(Screen.WALK_DETAILS)}>
              <div className="relative mb-2">
                <div className="aspect-square bg-cover bg-center rounded-full" style={{ backgroundImage: `url("${dog.image}")` }}></div>
                {idx === 0 && <div className="absolute -bottom-1 right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center border-2 border-white"><span className="material-symbols-outlined text-white text-sm">check</span></div>}
              </div>
              <p className="font-bold">{dog.name}</p>
              <p className="text-xs text-subtle-light">{dog.breed}</p>
            </div>
          ))}
        </div>
        <div className="mt-auto p-4 bg-white/80 backdrop-blur-sm sticky bottom-0">
          <button onClick={() => onNavigate(Screen.WALK_DETAILS)} className="w-full bg-primary text-white font-bold py-4 rounded-full">Next</button>
        </div>
      </div>
    );
  }

  if (screen === Screen.WALK_DETAILS) {
    return (
      <div className="flex flex-col min-h-screen bg-background-light">
        <header className="flex items-center p-4"><button onClick={() => onNavigate(Screen.SELECT_DOG)}><span className="material-symbols-outlined">arrow_back</span></button><h2 className="flex-1 text-center font-bold">Walk Details</h2><div className="w-6"></div></header>
        <main className="px-6 py-4 flex-grow">
          <section className="py-4">
            <h2 className="text-2xl font-bold mb-4">How long is the adventure?</h2>
            <div className="flex gap-3">
              {['30 min', '45 min', '60 min'].map((time, i) => (
                <button key={time} className={`h-12 px-6 rounded-full border ${i === 0 ? 'bg-sunny-yellow border-transparent font-bold' : 'bg-white border-border-light'}`}>{time}</button>
              ))}
            </div>
          </section>
          <section className="py-4">
            <h2 className="text-2xl font-bold mb-4">When should we start?</h2>
            <div className="flex gap-4">
              <div className="relative flex-1">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-subtle-light">calendar_month</span>
                <input className="w-full h-14 pl-12 pr-4 rounded-lg border border-border-light" placeholder="Select date" />
              </div>
              <div className="relative flex-1">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-subtle-light">schedule</span>
                <input className="w-full h-14 pl-12 pr-4 rounded-lg border border-border-light" placeholder="Select time" />
              </div>
            </div>
          </section>
          <section className="py-4">
            <h2 className="text-2xl font-bold mb-2">Select Neighborhood Pack Zone</h2>
            <div className="flex overflow-x-auto gap-4 py-4 no-scrollbar">
              <div className="min-w-[200px] rounded-lg overflow-hidden border-4 border-primary relative h-40">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9wOAd6ZMTz_aPb7QsebtaxLxXd0rjDTkK4J2JQHTX-m9yEOvPwY8x9wB_CCICYbRL-h2ad7UGM3_6YIDbSJgcMkxq-meaOiZ2k01OInYtwwCjmemZvczyVO2qvY-zTzbaz6XaIBFv_9O_iS8UPK7tdIFAqy9Epku_Rh4pzt4KELH_cOcFtlsSsbxs051un3fwRk_nwEA3Z_pOfryK2FwT7pKxX9ue5u0xdxCGGOUlj9pqgO3QZtLSdUwSDlxy9MxY6S41-cE6SUk" className="w-full h-full object-cover" />
                <div className="absolute bottom-2 left-2 text-white font-bold text-lg drop-shadow-md">Sunnyvale Park</div>
              </div>
              <div className="min-w-[200px] rounded-lg overflow-hidden relative h-40 opacity-70">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmSK3IFAJoZ2DY77KtuBHpFCglGF86W00Rcmuc58jAX0TgTy7CD9tVp9QPhxbs8BgZRFRof8lb1dZX4MGQbvcEGO6R0KR_egkVt_yEm7_2QKjMendm2d3HnBwEcBIgBKZpm2S-5nfFmmzphTSk4j1kMxWOXrwEGIoes9xmO2_8xKU1wCVb0Q6gBuozytb4BhbSs-mQLqOvVTYyBykU5eLpBpIJXkBJ5BzKuhCrvBcbxs0QnVg0cTUFx4TetfG6nmQWuvyEoQlCo58" className="w-full h-full object-cover" />
                <div className="absolute bottom-2 left-2 text-white font-bold text-lg drop-shadow-md">Maple Creek</div>
              </div>
            </div>
          </section>
        </main>
        <div className="p-6 sticky bottom-0 bg-gradient-to-t from-background-light to-transparent">
          <button onClick={() => onNavigate(Screen.FIND_WALKER)} className="w-full bg-primary text-white font-bold py-4 rounded-full shadow-lg">Find Walker</button>
        </div>
      </div>
    );
  }

  if (screen === Screen.FIND_WALKER) {
    return (
      <div className="flex flex-col min-h-screen bg-background-light">
        <header className="flex items-center p-4 sticky top-0 bg-background-light/90 z-10 backdrop-blur-sm"><button onClick={() => onNavigate(Screen.WALK_DETAILS)}><span className="material-symbols-outlined">arrow_back</span></button><h2 className="flex-1 text-center font-bold">Meet Your Walkers</h2><div className="w-6"></div></header>
        <div className="p-4 flex flex-col gap-4">
          {WALKERS.map((walker) => (
            <div key={walker.id} className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex gap-4">
                <img src={walker.image} className="w-16 h-16 rounded-full object-cover" />
                <div className="flex-1">
                  <h3 className="font-bold text-lg">{walker.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-subtle-light">
                    <span className="flex items-center"><span className="material-symbols-outlined text-sunny-yellow text-sm fill">star</span> {walker.rating}</span>
                    <span>•</span>
                    <span className="flex items-center"><span className="material-symbols-outlined text-primary text-sm fill">pets</span> {walker.points} pts</span>
                  </div>
                </div>
              </div>
              <div className="mt-3 inline-block bg-sky-blue/20 text-sky-blue px-3 py-1 rounded-full text-xs font-bold">{walker.tag}</div>
              <div className="flex gap-2 mt-4">
                <button className="flex-1 py-2 border border-primary text-primary font-bold rounded-lg" onClick={() => { setSelectedWalker(walker); onNavigate(Screen.WALKER_PROFILE); }}>View Profile</button>
                <button className="flex-1 py-2 bg-primary text-white font-bold rounded-lg" onClick={() => { setSelectedWalker(walker); onNavigate(Screen.CONFIRMATION); }}>Select Walker</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (screen === Screen.WALKER_PROFILE) {
    const walker = selectedWalker || WALKERS[1];
    return (
      <div className="flex flex-col min-h-screen bg-background-light">
        <header className="flex items-center p-4"><button onClick={() => onNavigate(Screen.FIND_WALKER)}><span className="material-symbols-outlined">arrow_back</span></button><h2 className="flex-1 text-center font-bold">Walker Profile</h2><div className="w-6"></div></header>
        <div className="flex flex-col items-center p-4">
          <img src={walker.image} className="w-32 h-32 rounded-full mb-4 object-cover" />
          <h1 className="text-2xl font-bold">{walker.name}</h1>
          <div className="flex items-center gap-1 text-sky-blue font-medium mt-1"><span className="material-symbols-outlined text-sm">verified</span> Verified Student</div>
          <div className="w-full bg-white rounded-xl p-4 mt-6 border border-border-light text-center">
            <span className="text-3xl font-bold text-primary">{walker.points}</span>
            <p className="text-sm text-subtle-light flex items-center justify-center gap-1"><span className="material-symbols-outlined text-sm">pets</span> Good Boy Points</p>
          </div>
          <div className="flex gap-3 w-full mt-6">
            <button className="flex-1 bg-primary text-white font-bold py-3 rounded-full" onClick={() => onNavigate(Screen.CONFIRMATION)}>Book a Walk</button>
            <button className="flex-1 bg-primary/10 text-primary font-bold py-3 rounded-full">Message</button>
          </div>
          <div className="w-full mt-8">
            <h3 className="font-bold text-xl mb-2">About Me</h3>
            <p className="text-text-light">Hi! I'm {walker.name.split(' ')[0]}, a university student who absolutely adores dogs. I've grown up with them my whole life and can't wait to meet your furry friend!</p>
          </div>
        </div>
      </div>
    );
  }

  if (screen === Screen.CONFIRMATION) {
    const walkerName = selectedWalker?.name || "Luna W.";
    const walkerImage = selectedWalker?.image || "https://lh3.googleusercontent.com/aida-public/AB6AXuADCrD9Rt6BtkSq3IxuQECbzcLUxbF_pALq9BMvSKSi2xjinpzTZeUJGTD7sof9LHwvDCZCSwPHvZdYGYSkFAeX28SUPCzj5jh1o-XBqe-Vvv9lgRBbfMJd2f4P2kzMujDtXpk3DNtTkw7JqlPmUTHi6tt7z96U2b5Lqj0IJVh0CQkHPwqD1pcrWwR4hiZkXY6wyjwQoW1xkfWrGzd0-VgLlWi6IHIv4XT2iXj9RFWv7kzCIE7bb4Ir9_zvXPdZ998PQg5HGqieV4g";
    const walkerRating = selectedWalker?.rating || 4.9;

    return (
      <div className="flex flex-col min-h-screen bg-background-light items-center pt-8 px-4">
        <div className="w-64 mb-6"><img src="https://lh3.googleusercontent.com/aida-public/AB6AXuArKpdeXdsIwEdNDTzsK-C28uOtSFirmGINueYMYfvRl7PwUt8GCuDawoMrIf7t-ZYfi9yzHULwZy3izt8l1kuaKsFrrTdSdB8o3jxARWirozMZubuqk71FCrSdfZjZ_CWcvUIAycXV9P6MoH3qpOHHWm2iwPfojh8tVU9gyR45re4yqBTV2jD3E0vb3-R5SVVyaSzoKfGEi_jbCzJj57fwCLIqm2cXJQ3L5g3h7cfiUQejNi8AHUWtoLHm4TApqwTSSmTKFx_oGkA" className="w-full" /></div>
        <h1 className="text-3xl font-bold text-center">Adventure Confirmed!</h1>
        <p className="text-subtle-light mt-2">{walkerName.split(' ')[0]} is excited to walk!</p>
        
        <div className="bg-white w-full rounded-lg p-4 mt-8 shadow-sm flex items-center gap-4">
          <img src={walkerImage} className="w-16 h-16 rounded-full object-cover" />
          <div>
            <p className="font-bold text-lg">{walkerName}</p>
            <div className="flex text-sunny-yellow"><span className="material-symbols-outlined text-sm fill">star</span><span className="material-symbols-outlined text-sm fill">star</span><span className="material-symbols-outlined text-sm fill">star</span><span className="material-symbols-outlined text-sm fill">star</span><span className="material-symbols-outlined text-sm fill">star_half</span> <span className="text-text-light text-sm ml-1">{walkerRating}</span></div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 w-full mt-4 bg-white p-4 rounded-lg shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-mint-green/30 flex items-center justify-center"><span className="material-symbols-outlined text-green-700">calendar_month</span></div>
            <div><p className="text-xs text-subtle-light">Date</p><p className="font-bold">Oct 26</p></div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-sky-blue/30 flex items-center justify-center"><span className="material-symbols-outlined text-blue-700">schedule</span></div>
            <div><p className="text-xs text-subtle-light">Time</p><p className="font-bold">3:00 PM</p></div>
          </div>
        </div>

        <div className="text-center mt-8">
          <p className="text-sm text-subtle-light">Chapter begins in...</p>
          <p className="text-2xl font-bold text-primary">2h 15m</p>
        </div>

        <button onClick={() => onNavigate(Screen.WALK_IN_PROGRESS)} className="w-full bg-sunny-yellow h-14 rounded-lg font-bold text-lg mt-8">Go to Activity</button>
      </div>
    );
  }

  return null;
};
