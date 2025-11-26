import React, { createContext, useContext, useState } from "react";

interface SessionContextType {
  sessionExpired: boolean;
  setSessionExpired: (expired: boolean) => void;
}

const SessionContext = createContext<SessionContextType | undefined>(undefined);

let externalSetSessionExpired: ((expired: boolean) => void) | null = null;

export const setGlobalSessionExpired = (expired: boolean) => {
  if (externalSetSessionExpired) externalSetSessionExpired(expired);
};

export const SessionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sessionExpired, setSessionExpired] = useState(false);
  return (
    <SessionContext.Provider value={{ sessionExpired, setSessionExpired }}>
      {children}
    </SessionContext.Provider>
  );
};

export const useSession = () => {
  const context = useContext(SessionContext);
  if (!context) throw new Error("useSession must be used within a SessionProvider");
  return context;
};