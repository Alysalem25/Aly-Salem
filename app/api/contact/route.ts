// export async function POST(req: Request) {
//   const f = await req.formData();
//   const [name, email, subject, message] = ["name", "email", "subject", "message"].map((k) => String(f.get(k) ?? "").trim().slice(0, 4000));
//   const fail = (error: string, status: number) => Response.json({ error }, { status });
//   if (!name || !/^\S+@\S+\.\S+$/.test(email) || !subject || !message) return fail("Fill in every field with a valid email.", 400);
//   const {
//     RESEND_API_KEY: key, CONTACT_TO: to, CONTACT_FROM: from
//   } = process.env;
//   if (!key || !to || !from) return fail("The form is not connected yet, so nothing was sent.", 503);
//   const r = await fetch("https://api.resend.com/emails",
//     {
//       method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
//       body: JSON.stringify({ from, to, reply_to: email, subject, text: `${name} <${email}>\n\n${message}` })
//     });
//   return r.ok ? Response.json({ ok: true }) : fail("The email service rejected the message. Try again later.", 502);
// }


// // import { Resend } from 'resend';

// // const resend = new Resend(process.env.RESEND_API_KEY);

// // resend.emails.send({
// //   from: 'onboarding@resend.dev',
// //   to: 'alysalem25t@gmail.com',
// //   subject: 'Hello World',
// //   html: '<p>Congrats on sending your <strong>first email</strong>!</p>'
// // });

import { Resend } from "resend";

export async function POST(req: Request) {
  const form = await req.formData();
  const [name, email, subject, message] = ["name", "email", "subject", "message"].map((k) =>
    String(form.get(k) ?? "").trim().slice(0, 4000)
  );
  const fail = (error: string, status: number) => Response.json({ error }, { status });

  if (!name || !/^\S+@\S+\.\S+$/.test(email) || !subject || !message) {
    return fail("Fill in every field with a valid email.", 400);
  }

  const key = process.env.RESEND_API_KEY ;
  if (!key) return fail("RESEND_API_KEY is missing.", 503);

  const { error } = await new Resend(key).emails.send({
    from: "Portfolio <onboarding@resend.dev>",
    to: "alysalem25t@gmail.com",
    replyTo: email,
    subject: `Portfolio: ${subject}`,
    text: `${name} <${email}>\n\n${message}`,
  });

  if (error) {
    console.error("Resend:", error);
    return fail("The email could not be sent. Please try again later.", 502);
  }
  return Response.json({ ok: true });
}