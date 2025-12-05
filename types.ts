
export enum Screen {
  ROLE_SELECTION = 'ROLE_SELECTION',
  LOGIN = 'LOGIN',
  SIGNUP = 'SIGNUP',
  FORGOT_PASSWORD = 'FORGOT_PASSWORD',
  SET_NEW_PASSWORD = 'SET_NEW_PASSWORD',
  
  // Onboarding
  PROFILE_SETUP = 'PROFILE_SETUP',
  VERIFY_IDENTITY = 'VERIFY_IDENTITY',
  SELFIE_CHECK = 'SELFIE_CHECK',
  VERIFICATION_PENDING = 'VERIFICATION_PENDING',
  
  // Owner Flow
  OWNER_DASHBOARD = 'OWNER_DASHBOARD',
  MY_DOGS = 'MY_DOGS',
  ADD_DOG = 'ADD_DOG',
  TREAT_JAR = 'TREAT_JAR',
  
  // Booking Flow
  SELECT_DOG = 'SELECT_DOG',
  WALK_DETAILS = 'WALK_DETAILS',
  FIND_WALKER = 'FIND_WALKER',
  WALKER_PROFILE = 'WALKER_PROFILE',
  CONFIRMATION = 'CONFIRMATION',
  
  // Execution
  WALK_IN_PROGRESS = 'WALK_IN_PROGRESS',
  STORY_OF_WALK = 'STORY_OF_WALK',
  PAYMENT = 'PAYMENT',
  
  // Settings & Misc
  INBOX = 'INBOX',
  SETTINGS = 'SETTINGS',
  PERMISSIONS = 'PERMISSIONS'
}

export interface Dog {
  id: string;
  name: string;
  breed: string;
  image: string;
  status?: string;
  color?: string;
}

export interface Walker {
  id: string;
  name: string;
  rating: number;
  reviews: number;
  image: string;
  badges: string[];
  points: number;
  tag?: string;
}
