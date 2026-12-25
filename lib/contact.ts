export const categories = ["General enquiry", "Editorial corrections", "Business partnership", "Advertising", "Product review", "Technical support", "Other"];
export const limits = { name: 100, email: 254, subject: 160, message: 5000 };
export function validate(form: FormData) {
  const value = (key: string) => {
    const entry = form.get(key);
    return typeof entry === "string" ? entry.trim() : "";
  };
  const data = { name: value("name"), email: value("email"), subject: value("subject"), message: value("message"), category: value("category") };
  for (const [field, max] of Object.entries(limits)) {
    const input = data[field as keyof typeof limits];
    if (!input || input.length > max || /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(input) || (field !== "message" && /[\r\n]/.test(input))) return null;
  }
  return categories.includes(data.category) && /^[^\s@<>]+@[^\s@<>.]+(\.[^\s@<>.]+)+$/.test(data.email) && data.message.length >= 10 ? data : null;
}
