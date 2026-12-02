import { normaliseEthPhone, toWhatsAppPhoneDigits } from '@/src/lib/ethiopia';
import { sanitizeSocialUsername } from '@/src/lib/security';

export type QuickReplyLang = 'en' | 'am';

export type QuickReplyTemplate = {
  id: string;
  labelEn: string;
  labelAm: string;
  textEn: string;
  textAm: string;
};

export const CALLBACK_QUICK_REPLY_TEMPLATES: QuickReplyTemplate[] = [
  {
    id: 'back-10m',
    labelEn: 'Back in 10 min',
    labelAm: 'በ10 ደቂቃ እደውላለሁ',
    textEn: "Sorry I missed your call — I'll call you back in 10 minutes.",
    textAm: 'ይቅርታ ስልክህን አላነሳሁም — በ10 ደቂቃ ውስጥ እደውልልሃለሁ።',
  },
  {
    id: 'in-meeting',
    labelEn: 'In a meeting',
    labelAm: 'ስብሰባ ላይ ነኝ',
    textEn: 'I am in a meeting right now. Can I call you back shortly?',
    textAm: 'አሁን ስብሰባ ላይ ነኝ። ትንሽ ቆይቼ ልደውልልህ?',
  },
  {
    id: 'driving',
    labelEn: 'Driving now',
    labelAm: 'እየነዳሁ ነው',
    textEn: 'Driving at the moment — I will call you as soon as I stop.',
    textAm: 'አሁን እየነዳሁ ነው — እንደቆምኩ ወዲያው እደውልልሃለሁ።',
  },
  {
    id: 'text-urgent',
    labelEn: 'Text if urgent',
    labelAm: 'አስቸኳይ ከሆነ ጻፍልኝ',
    textEn: "Can't talk right now — please send a text if it's urgent.",
    textAm: 'አሁን ማውራት አልችልም — አስቸኳይ ከሆነ መልዕክት ላክልኝ።',
  },
];

export function getQuickReplyText(
  template: QuickReplyTemplate,
  lang: QuickReplyLang,
): string {
  return lang === 'am' ? template.textAm : template.textEn;
}

export function buildSmsReplyHref(phoneNumber: string, message: string): string {
  const cleanPhone = phoneNumber.trim().replace(/[^\d+]/g, '');
  const body = encodeURIComponent(message.trim());
  return `sms:${cleanPhone}?body=${body}`;
}

export function buildWhatsAppReplyHref(phoneNumber: string, message: string): string {
  const digits = toWhatsAppPhoneDigits(phoneNumber);
  const text = encodeURIComponent(message.trim());
  if (!digits) {
    return `https://wa.me/?text=${text}`;
  }
  return `https://wa.me/${digits}?text=${text}`;
}

export function buildTelegramReplyHref(
  phoneNumber: string,
  message: string,
  telegramUsername?: string | null,
): string {
  const text = encodeURIComponent(message.trim());
  const cleanUser = sanitizeSocialUsername(telegramUsername ?? '');
  if (cleanUser) {
    return `https://t.me/${cleanUser}?text=${text}`;
  }
  const local = normaliseEthPhone(phoneNumber);
  if (/^0[79]\d{8}$/.test(local)) {
    return `https://t.me/+251${local.slice(1)}?text=${text}`;
  }
  const digits = phoneNumber.replace(/\D/g, '');
  if (digits.length >= 9) {
    return `https://t.me/+${digits}?text=${text}`;
  }
  return `https://t.me/share/url?url=&text=${text}`;
}
