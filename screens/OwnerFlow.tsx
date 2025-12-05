import React from 'react';
import { Screen, Dog } from '../types';
import { DOGS } from '../constants';

interface Props {
  onNavigate: (screen: Screen) => void;
  screen: Screen;
}

export const OwnerFlow: React.FC<Props> = ({ onNavigate, screen }) => {
  if (screen === Screen.OWNER_DASHBOARD) {
    return (
      <div className="relative flex min-h-screen w-full flex-col bg-background-light">
        <header className="flex items-center justify-between p-4 sticky top-0 bg-background-light z-10">
          <span className="material-symbols-outlined text-text-light cursor-pointer" onClick={() => onNavigate(Screen.SETTINGS)}>menu</span>
          <h1 className="text-lg font-bold">My Dogs' Tales</h1>
          <div className="h-10 w-10 rounded-full bg-cover bg-center cursor-pointer" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDbqeE6AI7gNOo-kYPYXepTIU7H-9_S2M-2QcgR3_KPzZMuaIfsKlsWEnKWih_DNnuhn2iIowW6o7kbu3Zmfz-kLboGLlcWe4U8wCFkT1gZ6zuLd8Ef2OHj7PAcf6FG_ffNlTAvpX12ItF7TlbQONIEZ8iOzhRAzsylQqYYQcYtxe-7ZIWyzW7hyjloWEOMI6nrmiMdHMgkvyxCFPk9y-bH_g1OeuDeWTxvQbJFdvksxaQDJ90DVEsYVH88TQ6wsgat6SQ6oeSt4mM")' }} onClick={() => onNavigate(Screen.SETTINGS)}></div>
        </header>

        {/* Dog Carousel */}
        <div className="flex w-full overflow-x-auto px-4 py-4 gap-4 no-scrollbar">
          {DOGS.map((dog) => (
            <div key={dog.id} className="flex flex-col items-center gap-2 min-w-[80px]">
              <div className="relative">
                <div className="w-20 h-20 rounded-full bg-cover bg-center border-4 border-white shadow-md" style={{ backgroundImage: `url("${dog.image}")` }}></div>
                {dog.status && (
                  <div className={`absolute bottom-0 right-0 h-7 w-7 rounded-full flex items-center justify-center border-2 border-white ${dog.name === 'Bruno' ? 'bg-primary' : 'bg-blue-100'}`}>
                    <span className="material-symbols-outlined text-xs">{dog.name === 'Bruno' ? 'pets' : 'schedule'}</span>
                  </div>
                )}
              </div>
              <p className="text-sm font-bold">{dog.name}</p>
              <p className="text-xs text-subtle-light -mt-1 truncate w-20 text-center">{dog.status}</p>
            </div>
          ))}
          <div className="flex flex-col items-center gap-2 min-w-[80px] opacity-60 cursor-pointer" onClick={() => onNavigate(Screen.ADD_DOG)}>
            <div className="w-20 h-20 rounded-full border-2 border-dashed border-gray-400 flex items-center justify-center bg-gray-100">
              <span className="material-symbols-outlined text-gray-500">add</span>
            </div>
            <p className="text-sm font-medium">Add Dog</p>
          </div>
        </div>

        {/* Recent Adventures */}
        <h2 className="text-[22px] font-bold px-4 py-4">Recent Adventures</h2>
        <div className="px-4 pb-24 flex flex-col gap-6">
          <div className="rounded-xl overflow-hidden shadow-sm bg-white cursor-pointer" onClick={() => onNavigate(Screen.STORY_OF_WALK)}>
            <div className="h-48 bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAyktk_fY2nNStehwbfMnRus4_SKFkgi3kxfyzHnhkUQpFjZv02X6o4YYpj9FuajkYil9ZyOEPH2JF48N3OiQ4oFuR0xGHMh7RtIVwfhDmCI1JDdc2bwn8VQwXCHdxbdiXPKx7ScWBDoUlp-8_0zOqfkB481QE8-RIaBfkVZmBC1D7ZmdpOKEIHrp3ehkCVZqWNicbxlu7c6Xqatzi_JyouebRPevRfocQxO-mPeh7L430BCyfSfmbZa3u81Max28NjrnFtUgiiFiI")' }}></div>
            <div className="p-4">
              <p className="text-sm text-subtle-light">Walk with Alex - Today, 2:15 PM</p>
              <h3 className="text-lg font-bold mt-1">Bruno met a new friend!</h3>
              <p className="text-sm text-text-light mt-2 line-clamp-2">He was so excited to play with a fluffy poodle at the park. They chased each other for a whole ten minutes!</p>
            </div>
          </div>
          <div className="rounded-xl overflow-hidden shadow-sm bg-white">
            <div className="h-48 bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD1Zzl1RAX5XyPnk5ZMy3_2809AjfLHe6rmXBzpQX5fLPe2vt19SzqMhyy25BIHebccsIOie_TrYKj9YIh6z3PBVOX1WHa1Il1Gd0SPw9kVysmoM9eR2n4J84ImdWThEV_a90xZJgHBx-7BIsH-PjN91UM9mTaw84NuyztGkRi7LviPrjc1uK4zf3N7flmdgelU0V3QP6l2tlbMEfFVU4epI_xexWs01c51PrzfxtBOYL0EM8pTmgZX_2ttzZ8CinpP2gJZmfSPeD4")' }}></div>
            <div className="p-4">
              <p className="text-sm text-subtle-light">Walk with Chloe - Yesterday, 4:00 PM</p>
              <h3 className="text-lg font-bold mt-1">Daisy loved the sunny weather!</h3>
            </div>
          </div>
        </div>

        {/* FAB */}
        <div className="fixed bottom-6 right-6 z-20">
          <button onClick={() => onNavigate(Screen.SELECT_DOG)} className="flex items-center gap-2 bg-primary text-white px-6 py-4 rounded-full shadow-lg font-bold hover:scale-105 transition-transform">
            <span className="material-symbols-outlined">add</span>
            Schedule a Walk
          </button>
        </div>
      </div>
    );
  }

  if (screen === Screen.ADD_DOG) {
    return (
      <div className="flex flex-col min-h-screen bg-background-light p-4">
        <header className="flex items-center mb-6"><button onClick={() => onNavigate(Screen.OWNER_DASHBOARD)}><span className="material-symbols-outlined">arrow_back</span></button><h2 className="flex-1 text-center font-bold text-lg">Add New Profile</h2><div className="w-6"></div></header>
        <div className="flex flex-col items-center mb-8">
          <div className="w-32 h-32 rounded-full border-2 border-dashed border-subtle-light flex items-center justify-center bg-subtle-light/20 mb-4"><span className="material-symbols-outlined text-4xl text-subtle-light">add_a_photo</span></div>
          <button className="text-primary font-bold text-sm bg-primary/20 px-4 py-2 rounded-full">Add Photo</button>
        </div>
        <div className="flex flex-col gap-4">
          <input className="w-full rounded-xl border border-border-light bg-white p-4 h-14" placeholder="Name (e.g. Buddy)" />
          <input className="w-full rounded-xl border border-border-light bg-white p-4 h-14" placeholder="Breed (e.g. Golden Retriever)" />
          <input className="w-full rounded-xl border border-border-light bg-white p-4 h-14" placeholder="Age (e.g. 5 years)" />
          <textarea className="w-full rounded-xl border border-border-light bg-white p-4 min-h-[120px]" placeholder="Quirk/Personality (e.g. Loves to chase butterflies...)"></textarea>
        </div>
        <div className="mt-auto pt-8 pb-4">
          <button onClick={() => onNavigate(Screen.OWNER_DASHBOARD)} className="w-full bg-primary text-white font-bold py-4 rounded-full">Save Profile</button>
        </div>
      </div>
    );
  }

  return null;
};