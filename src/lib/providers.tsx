"use client";

import { store } from "@/redux/store";
import { Provider } from "react-redux";
import { AppProvider } from "./app-context";
import { LocaleProvider } from "@/components/common/locale-provider";

const Providers = ({ children }: { children: React.ReactNode }) => {
  return <Provider store={store}><LocaleProvider><AppProvider>{children}</AppProvider></LocaleProvider></Provider>;
};

export default Providers;
