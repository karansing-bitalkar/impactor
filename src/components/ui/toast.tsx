import * as React from "react";

export const ToastProvider = ({ children }: { children: React.ReactNode }) => (
  <div>{children}</div>
);

export const ToastViewport = () => (
  <div className="fixed bottom-4 right-4 z-50" />
);

export const Toast = ({ children }: { children: React.ReactNode }) => (
  <div className="bg-black text-white px-4 py-2 rounded shadow mb-2">
    {children}
  </div>
);

export const ToastTitle = ({ children }: { children: React.ReactNode }) => (
  <div className="font-semibold">{children}</div>
);

export const ToastDescription = ({ children }: { children: React.ReactNode }) => (
  <div className="text-sm">{children}</div>
);

export const ToastClose = () => (
  <button className="ml-2 text-red-400">✕</button>
);