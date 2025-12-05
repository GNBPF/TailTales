import React from 'react';
import { Screen } from '../types';

interface Props {
  onNavigate: (screen: Screen) => void;
  screen: Screen;
}

export const SettingsScreens: React.FC<Props> = ({ onNavigate, screen }) => {
  if (screen === Screen.INBOX) {
    return (
      <div className="flex flex-col min-h-screen bg-background-light">
        <header className="flex items-center p-4"><button onClick={() => onNavigate(Screen.OWNER_DASHBOARD)}><span className="material-symbols-outlined">arrow_back_ios_new</span></button><h2 className="flex-1 text-center font-bold text-xl">Inbox</h2><button><span className="material-symbols-outlined">edit_square</span></button></header>
        <div className="px-4 py-2">
          <div className="bg-black/5 rounded-full h-12 flex items-center px-4 gap-2 text-text-light/60"><span className="material-symbols-outlined">search</span> Search by name...</div>
        </div>
        
        <p className="px-4 pt-4 pb-2 text-xs font-bold uppercase text-subtle-light tracking-widest">Active Chapter</p>
        <div className="mx-4 bg-primary/10 border-l-4 border-primary rounded-r-lg p-3 flex items-center gap-4 cursor-pointer" onClick={() => onNavigate(Screen.WALK_IN_PROGRESS)}>
          <div className="relative">
            <div className="w-14 h-14 rounded-full bg-cover bg-center" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAw2oZ3n5GW5383nip-uzFhCStg7hBlqEwtvpEUHQ0F5v2or-WhS4YWhg9t6_Onl5s6qsJsiAwzKaUSaYAbmbzW7aHtvFuHbVj_vpGLNdUFqV4mIjRB53naQFFOIoNGT8NUusan_Txg7pp2mxscx6wJhkUc-sPJaQ9UGI_-0LXInw8m1m-4Ww_ydeGsTfGYMKW7_7ItRDai-bUCihJdwQ32IdqRLSLXub8NLr-rMnb9-n7LDv4BmdIJi8uWUOUNeEJkgzgHEAvgiM4")'}}></div>
            <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-bold truncate">Sarah & Milo</p>
            <p className="text-sm text-primary font-medium truncate">Walk in progress: headed to park!</p>
          </div>
          <span className="text-sm">Now</span>
        </div>

        <p className="px-4 pt-6 pb-2 text-xs font-bold uppercase text-subtle-light tracking-widest">Messages</p>
        <div className="px-4 flex flex-col gap-2">
          <div className="flex items-center gap-4 py-2">
            <div className="w-14 h-14 rounded-full bg-cover bg-center shrink-0" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB-_uUxF2j8G_iYMX-tiex7XRNzl6kp6erZkfiS5Vi-cSrKZHtZTQoNusw3bhEoWG-IHdGjIM__tF8XiI0CyQpwp0JgVTdoW4APU6bSMFFkfOWFNm9LJcNVDGMgt7OgY6zBQkR3aQ_I9w3_jHt-GfJ2kYkZnAZYTrvYGZkFxEeO0AiB4DjPVtqBp6E0b2QzqpeZRtRzCBcAbBDgZcVCVgQwHnOQ6j6kNwKeMjw7ZBGL1J7tvT4PazKwIsPB4Pct4d1vZmCCihUN5Ww")'}}></div>
            <div className="flex-1 min-w-0">
              <p className="font-bold truncate">Alex Chen & Buddy</p>
              <p className="text-sm text-text-light/80 truncate">Sounds good, see you tomorrow at 3!</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-text-light/70 mb-1">5m ago</p>
              <div className="w-3 h-3 bg-primary rounded-full ml-auto"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (screen === Screen.SETTINGS) {
    return (
      <div className="flex flex-col min-h-screen bg-background-light">
        <header className="flex items-center p-4"><button onClick={() => onNavigate(Screen.OWNER_DASHBOARD)}><span className="material-symbols-outlined">arrow_back_ios_new</span></button><h1 className="flex-1 text-center font-bold text-lg">Settings & Account</h1><div className="w-6"></div></header>
        
        <div className="flex flex-col items-center p-6 pb-8">
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbqeE6AI7gNOo-kYPYXepTIU7H-9_S2M-2QcgR3_KPzZMuaIfsKlsWEnKWih_DNnuhn2iIowW6o7kbu3Zmfz-kLboGLlcWe4U8wCFkT1gZ6zuLd8Ef2OHj7PAcf6FG_ffNlTAvpX12ItF7TlbQONIEZ8iOzhRAzsylQqYYQcYtxe-7ZIWyzW7hyjloWEOMI6nrmiMdHMgkvyxCFPk9y-bH_g1OeuDeWTxvQbJFdvksxaQDJ90DVEsYVH88TQ6wsgat6SQ6oeSt4mM" className="w-24 h-24 rounded-full object-cover mb-4" />
          <h2 className="text-2xl font-bold">Sarah Lane</h2>
          <p className="text-subtle-light">Dog Owner</p>
        </div>

        <div className="px-4 flex flex-col gap-4">
          <div className="bg-white rounded-xl overflow-hidden p-1">
            {['My Profile', 'My Dogs', 'The Treat Jar'].map((item, i) => (
              <div key={item} className="flex items-center p-3 hover:bg-black/5 rounded-lg cursor-pointer">
                <span className="material-symbols-outlined text-primary mr-4">{['person', 'pets', 'card_giftcard'][i]}</span>
                <span className="flex-1 font-medium">{item}</span>
                <span className="material-symbols-outlined text-subtle-light">chevron_right</span>
              </div>
            ))}
          </div>
          
          <div className="bg-white rounded-xl overflow-hidden p-1">
            <div className="flex items-center p-3 hover:bg-black/5 rounded-lg cursor-pointer" onClick={() => onNavigate(Screen.INBOX)}>
              <span className="material-symbols-outlined text-primary mr-4">inbox</span>
              <span className="flex-1 font-medium">Inbox / Messages</span>
              <span className="material-symbols-outlined text-subtle-light">chevron_right</span>
            </div>
          </div>

          <div className="bg-white rounded-xl overflow-hidden p-1 mt-auto">
            <div className="flex items-center p-3 hover:bg-red-50 rounded-lg cursor-pointer text-red-500" onClick={() => onNavigate(Screen.LOGIN)}>
              <span className="material-symbols-outlined mr-4">logout</span>
              <span className="flex-1 font-medium">Log Out</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
};