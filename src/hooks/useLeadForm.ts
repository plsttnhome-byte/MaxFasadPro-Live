"use client";

import { useState } from "react";

const BOT_TOKEN = process.env.NEXT_PUBLIC_TELEGRAM_BOT_TOKEN;
const CHAT_IDS = (process.env.NEXT_PUBLIC_TELEGRAM_CHAT_ID ?? "")
  .split(",")
  .map((id) => id.trim())
  .filter(Boolean);

interface LeadFields {
  name: string;
  phone: string;
  message: string;
}

function buildMessage(fields: LeadFields) {
  return [
    "Нова заявка з сайту MaxFasadPro",
    `Ім'я: ${fields.name || "Не вказано"}`,
    `Телефон: ${fields.phone}`,
    fields.message && `Повідомлення: ${fields.message}`,
  ]
    .filter(Boolean)
    .join("\n");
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
      if (!BOT_TOKEN || CHAT_IDS.length === 0) {
        throw new Error("Telegram bot token or chat IDs are not configured");
      }

      const text = buildMessage(fields);
      const results = await Promise.all(
        CHAT_IDS.map((chatId) =>
          fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ chat_id: chatId, text }),
          })
            .then((res) => res.ok)
            .catch(() => false)
        )
      );

      if (!results.some(Boolean)) throw new Error("Telegram delivery failed for all recipients");
      setSubmitted(true);
    } catch {
      setError(true);
    } finally {
      setSubmitting(false);
    }
  }

  return { submitted, phoneTouched, submitting, error, submit, clearPhoneTouched: () => setPhoneTouched(false) };
}
