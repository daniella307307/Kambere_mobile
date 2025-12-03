import React, { createContext, useState, useContext } from 'react';

type SignupContextType = {
  signupData: Record<string, any>;
  updateSignupData: (newData: Record<string, any>) => void;
};

const SignupContext = createContext<SignupContextType>({
  signupData: {},
  updateSignupData: () => {},
});

import type { PropsWithChildren } from 'react';

export const SignupProvider = ({ children }: PropsWithChildren<{}>) => {
  const [signupData, setSignupData] = useState({});

  const updateSignupData = (newData: {}) => {
    setSignupData((prev) => ({ ...prev, ...newData }));
  };

  return (
    <SignupContext.Provider value={{ signupData, updateSignupData }}>
      {children}
    </SignupContext.Provider>
  );
};

export const useSignup = () => useContext(SignupContext);
