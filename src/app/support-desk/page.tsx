import type { Metadata } from "next";
import Desk from "./Desk";
import "./desk.css";

export const metadata: Metadata = {
  title: "Support Desk | Lucas Alcântara",
  description: "Demonstração de triagem de chamados de TI com React, TypeScript, API e SQLite.",
};

export default function SupportDeskPage() {
  return <Desk />;
}
