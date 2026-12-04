export type ContactData = { name: string; email: string; subject: string; message: string };
export type Errors = Partial<Record<keyof ContactData, string>>;
export function validate(d: ContactData): Errors {
  const e: Errors = {};
  if (d.name.trim().length < 2 || d.name.length > 80) e.name = "Enter your name (2–80 characters).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email) || d.email.length > 120) e.email = "Enter a valid email address.";
  if (d.subject.trim().length < 3 || d.subject.length > 140) e.subject = "Enter a subject (3–140 characters).";
  if (d.message.trim().length < 10 || d.message.length > 4000) e.message = "Write a message of 10–4000 characters.";
  return e;
}
