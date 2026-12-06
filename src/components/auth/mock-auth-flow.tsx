import { createContext, use, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";

type MockAuthState = {
  pendingEmail: string | null;
  setPendingEmail: Dispatch<SetStateAction<string | null>>;
};

const MockAuthContext = createContext<MockAuthState | null>(null);

export function MockAuthFlow({ children }: { children: ReactNode }) {
  const [pendingEmail, setPendingEmail] = useState<string | null>(null);

  return <MockAuthContext value={{ pendingEmail, setPendingEmail }}>{children}</MockAuthContext>;
}

export function useMockAuthFlow() {
  const flow = use(MockAuthContext);
  if (!flow) {
    throw new Error("MockAuthFlow must wrap the auth routes");
  }
  return flow;
}
