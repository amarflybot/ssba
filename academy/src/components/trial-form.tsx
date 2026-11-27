"use client";
import { useSearchParams } from "next/navigation";
import EnquiryForm from "./enquiry-form";

export default function TrialForm() {
  const query = useSearchParams();
  const centre = query.get("centre") || "";
  const programme = query.get("programme") || "";
  return (
    <EnquiryForm
      key={`${centre}:${programme}`}
      initialCentre={centre}
      initialProgramme={programme}
    />
  );
}
