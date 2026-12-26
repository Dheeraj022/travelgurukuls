import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { enquirySchema } from "@/lib/validations/enquiry";

export const runtime = "nodejs";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;

    const parsed = enquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ||
            "Please check your enquiry details and try again.",
        },
        { status: 400 }
      );
    }

    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_PASS?.replace(/\s+/g, "").trim();
    const smtpHost = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
    const smtpPort = Number(process.env.SMTP_PORT || 465);
    const toEmails =
      process.env.ENQUIRY_TO_EMAILS?.trim() ||
      "info@travelgurukuls.org, dheerajkumar8179@gmail.com";

    if (!smtpUser || !smtpPass) {
      return NextResponse.json(
        {
          error:
            "Email service credentials (SMTP_USER / SMTP_PASS) are not configured on this server.",
        },
        { status: 500 }
      );
    }

    const data = parsed.data;
    const travellersSummary = [
      `${data.adults} ${data.adults === 1 ? "Adult" : "Adults"}`,
      data.children > 0
        ? `${data.children} ${data.children === 1 ? "Child" : "Children"}`
        : null,
      data.infants > 0
        ? `${data.infants} ${data.infants === 1 ? "Infant" : "Infants"}`
        : null,
    ]
      .filter(Boolean)
      .join(", ");

    const attributionRows = [
      ["Landing Page", String(body.landingPage || "")],
      ["Referrer", String(body.referrer || "")],
      ["UTM Source", String(body.utmSource || "")],
      ["UTM Medium", String(body.utmMedium || "")],
      ["UTM Campaign", String(body.utmCampaign || "")],
      ["UTM Term", String(body.utmTerm || "")],
      ["UTM Content", String(body.utmContent || "")],
      ["GCLID", String(body.gclid || "")],
      ["FBCLID", String(body.fbclid || "")],
    ].filter(([, val]) => val.trim().length > 0);

    const subject = `New Travel Enquiry — ${data.destination} (${data.fullName})`;

    const htmlRows = [
      ["Destination", data.destination],
      ["Holiday Type", data.holidayType],
      ["Preferred Month", data.travelMonth],
      ["Exact Departure Date", data.departureDate || "Not specified"],
      ["Flexible Dates", data.flexibleDates ? "Yes" : "No"],
      ["Travellers", travellersSummary],
      ["Budget per Person", data.budgetPerPerson],
      ["Full Name", data.fullName],
      ["Mobile Number", data.phone],
      ["Email Address", data.email],
      ["Additional Notes", data.message || "None"],
      ...attributionRows,
    ]
      .map(
        ([label, val]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #E8E6E2;font-weight:600;color:#172B3D;width:38%;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:10px 14px;border-bottom:1px solid #E8E6E2;color:#252525;vertical-align:top;">${escapeHtml(val)}</td>
        </tr>`
      )
      .join("");

    const html = `
      <div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;background:#FAF8F4;padding:24px;border-radius:12px;">
        <div style="background:#172B3D;color:#FFFFFF;padding:20px 24px;border-radius:10px 10px 0 0;">
          <p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#F07828;font-weight:700;">Travel Gurukuls</p>
          <h1 style="margin:6px 0 0;font-size:22px;font-weight:600;">New Holiday Enquiry</h1>
        </div>
        <div style="background:#FFFFFF;border:1px solid #E8E6E2;border-top:none;border-radius:0 0 10px 10px;overflow:hidden;">
          <table style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.5;">
            ${htmlRows}
          </table>
          <div style="padding:16px 24px;background:#FEF3EA;font-size:12px;color:#70757A;">
            Reply directly to this email to reach <strong style="color:#172B3D;">${escapeHtml(data.fullName)}</strong> (${escapeHtml(data.email)}) or call <strong style="color:#172B3D;">${escapeHtml(data.phone)}</strong>.
          </div>
        </div>
      </div>
    `;

    const text = [
      `New Travel Enquiry — Travel Gurukuls`,
      ``,
      `Destination: ${data.destination}`,
      `Holiday Type: ${data.holidayType}`,
      `Preferred Month: ${data.travelMonth}`,
      `Exact Departure Date: ${data.departureDate || "Not specified"}`,
      `Flexible Dates: ${data.flexibleDates ? "Yes" : "No"}`,
      `Travellers: ${travellersSummary}`,
      `Budget per Person: ${data.budgetPerPerson}`,
      ``,
      `Full Name: ${data.fullName}`,
      `Mobile Number: ${data.phone}`,
      `Email: ${data.email}`,
      `Notes: ${data.message || "None"}`,
      ...attributionRows.map(([k, v]) => `${k}: ${v}`),
    ].join("\n");

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: `"Travel Gurukuls Website" <${smtpUser}>`,
      to: toEmails,
      replyTo: data.email,
      subject,
      text,
      html,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Enquiry email error:", err);
    return NextResponse.json(
      {
        error:
          "Unable to send your enquiry email right now. Please try again or reach us on WhatsApp.",
      },
      { status: 500 }
    );
  }
}
