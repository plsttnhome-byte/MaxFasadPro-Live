"use server";

const MAX_FIELD_LENGTH = 500;

function truncate(value: string, max: number) {
  return value.trim().slice(0, max);
}

interface LeadInput {
  name: string;
  phone: string;
  message: string;
}

export async function sendLead({ name, phone, message }: LeadInput): Promise<{ ok: boolean }> {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    console.error("TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not configured");
    return { ok: false };
  }

  const safePhone = truncate(phone, MAX_FIELD_LENGTH);
  if (!safePhone) {
    return { ok: false };
  }
  const safeName = truncate(name, MAX_FIELD_LENGTH);
  const safeMessage = truncate(message, MAX_FIELD_LENGTH);

  const lines = [
    "Нова заявка з сайту MaxFasadPro",
    `Телефон: ${safePhone}`,
    safeName && `Ім'я: ${safeName}`,
    safeMessage && `Повідомлення: ${safeMessage}`,
  ].filter(Boolean);

  const telegramResponse = await fetch(
    `https://api.telegram.org/bot${botToken}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: lines.join("\n") }),
    }
  );

  if (!telegramResponse.ok) {
    console.error("Telegram API error:", await telegramResponse.text());
    return { ok: false };
  }

  return { ok: true };
}
