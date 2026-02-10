import { createRoot } from "react-dom/client";
import { ThemeProvider } from "next-themes";
import { Toaster } from "@/components/ui/sonner";
import App from "./App.tsx";
import { MockAuthProvider } from '@/contexts/MockAuthContext';
import { MockAttendanceProvider } from '@/contexts/MockAttendanceContext';
import { MockFeeProvider } from '@/contexts/MockFeeContext';
import { TimetableProvider } from '@/contexts/TimetableContext';
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
    <MockAuthProvider>
      <MockAttendanceProvider>
        <MockFeeProvider>
          <TimetableProvider>
            <App />
            <Toaster />
          </TimetableProvider>
        </MockFeeProvider>
      </MockAttendanceProvider>
    </MockAuthProvider>
  </ThemeProvider>
);
