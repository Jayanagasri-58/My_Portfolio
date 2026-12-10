import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import {
  buildGmailComposeUrl,
  buildMailtoUrl,
  buildOutlookComposeUrl,
  formatContactEmailBody,
  validateContactForm,
} from "../src/lib/contactEmail.ts";

test("validateContactForm requires all fields and valid email format", () => {
  assert.deepEqual(
    validateContactForm({ name: "  ", email: "a@b.com", subject: "Hi", message: "Test" }).valid,
    false
  );
  assert.deepEqual(
    validateContactForm({ name: "Alex", email: "not-an-email", subject: "Hi", message: "Test" }),
    {
      valid: false,
      error: "Please enter a valid email address.",
      trimmed: { name: "Alex", email: "not-an-email", subject: "Hi", message: "Test" },
    }
  );
  assert.deepEqual(
    validateContactForm({
      name: " Alex ",
      email: " alex@example.com ",
      subject: " Project Inquiry ",
      message: " Hello Jaya! ",
    }),
    {
      valid: true,
      trimmed: {
        name: "Alex",
        email: "alex@example.com",
        subject: "Project Inquiry",
        message: "Hello Jaya!",
      },
    }
  );
});

test("Gmail, Outlook, and mailto compose URLs populate and encode special characters properly", () => {
  const values = {
    name: "Alex Rivera",
    email: "alex+work@example.com",
    subject: "AI & ML Collaboration? Let's talk!",
    message: "Hi Jaya,\nLine 2 with 100% focus & #1 priority.",
  };

  const expectedBody = formatContactEmailBody(values);
  assert.match(expectedBody, /^Name: Alex Rivera\nEmail: alex\+work@example\.com\n\nHi Jaya,/);

  const gmailUrl = buildGmailComposeUrl("jayanagasri2007@gmail.com", values);
  assert.ok(gmailUrl.startsWith("https://mail.google.com/mail/?view=cm&fs=1&to=jayanagasri2007%40gmail.com"));
  const parsedGmail = new URL(gmailUrl);
  assert.equal(parsedGmail.searchParams.get("to"), "jayanagasri2007@gmail.com");
  assert.equal(parsedGmail.searchParams.get("su"), values.subject);
  assert.equal(parsedGmail.searchParams.get("body"), expectedBody);

  const outlookUrl = buildOutlookComposeUrl("24P31A42I0@acet.ac.in", values);
  assert.ok(outlookUrl.startsWith("https://outlook.office.com/mail/deeplink/compose?to=24P31A42I0%40acet.ac.in"));
  const parsedOutlook = new URL(outlookUrl);
  assert.equal(parsedOutlook.searchParams.get("to"), "24P31A42I0@acet.ac.in");
  assert.equal(parsedOutlook.searchParams.get("subject"), values.subject);
  assert.equal(parsedOutlook.searchParams.get("body"), expectedBody);

  const mailtoGmail = buildMailtoUrl("jayanagasri2007@gmail.com", values);
  assert.ok(mailtoGmail.startsWith("mailto:jayanagasri2007@gmail.com?subject="));
  assert.ok(!mailtoGmail.includes("AI+"), "mailto URL must encode spaces as %20, not +");
  assert.ok(mailtoGmail.includes("AI%20%26%20ML%20Collaboration%3F"));

  const mailtoOutlook = buildMailtoUrl("24P31A42I0@acet.ac.in", values);
  assert.ok(mailtoOutlook.startsWith("mailto:24P31A42I0@acet.ac.in?subject="));
  assert.ok(mailtoOutlook.includes("%231%20priority."));
});

test("Contact component uses real compose handlers without fake delivery success or default mail app row", async () => {
  const contact = await readFile(new URL("../src/components/Contact.tsx", import.meta.url), "utf8");

  assert.doesNotMatch(contact, /\/api\/contact/);
  assert.doesNotMatch(contact, /Your message has been received/);
  assert.doesNotMatch(contact, /Or open in default mail app/);
  assert.doesNotMatch(contact, /buildMailtoUrl/);
  const handleSubmitBody = contact.match(/const handleSubmit = [\s\S]*?^\s{2}\};/m)?.[0] ?? "";
  assert.ok(handleSubmitBody.length > 0);
  assert.doesNotMatch(handleSubmitBody, /openComposeWindow\("gmail"\)/);
  assert.match(handleSubmitBody, /if\s*\(!selectedService\)/);
  assert.match(handleSubmitBody, /openComposeWindow\(selectedService\)/);
  assert.match(contact, /Send Message/);
  assert.match(contact, /Send via Gmail/);
  assert.match(contact, /Send via Outlook/);
  assert.match(contact, /buildGmailComposeUrl/);
  assert.match(contact, /buildOutlookComposeUrl/);
  assert.match(contact, /press Send/i);
});
