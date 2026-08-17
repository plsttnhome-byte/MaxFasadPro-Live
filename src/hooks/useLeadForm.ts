"use client";

import { useState } from "react";
import { sendLead } from "@/lib/actions";

interface LeadFields {
  name: string;
  phone: string;
  message: string;
}

export function useLeadForm() {
  const [submitted, setSubmitted] = useState(false);
  const [phoneTouched, setPhoneTouched] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(false);

  async function submit(fields: LeadFields) {
    if (!fields.phone.trim()) {
      setPhoneTouched(true);
      return;
    }

    setSubmitting(true);
    setError(false);

    try {
      const result = await sendLead(fields);
      if (!result.ok) throw new Error("Request failed");
      setSubmitted(true);
    } catch {
      setError(true);
    } finally {
      setSubmitting(false);
    }
  }

  return { submitted, phoneTouched, submitting, error, submit, clearPhoneTouched: () => setPhoneTouched(false) };
}
