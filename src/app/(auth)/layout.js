"use client";
import Loader from "@/components/Loader";
import { Inter } from "next/font/google";
import { useSelector } from "react-redux";

const inter = Inter({ subsets: ["latin"] });

export default function AuthLayout({ children }) {
  const { loader } = useSelector(state => state.user)
  return (
    <>
      {loader && <Loader />}
      {children}
    </>
  );
}
