export type ContactFields = {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  message: string;
};

export function buildWhatsAppUrl(phoneE164: string, message: string): string {
  return `https://wa.me/${phoneE164}?text=${encodeURIComponent(message)}`;
}

export function buildContactMessage(fields: ContactFields): string {
  const lines = [
    "Olá, vim pelo site da Pharmer.",
    `Nome: ${fields.name}`,
    `E-mail: ${fields.email}`,
  ];
  if (fields.phone?.trim()) lines.push(`Telefone: ${fields.phone.trim()}`);
  if (fields.company?.trim()) lines.push(`Empresa: ${fields.company.trim()}`);
  lines.push(`Mensagem: ${fields.message}`);
  return lines.join("\n");
}
