// Email templates. Inline CSS only (email clients strip <style>/external CSS).
// Kept simple and on-brand — no heavy design.

const BRAND = "Resource Base";
const ACCENT = "#694ce6";
const SITE = "https://resource-base.com";
const REPO = "https://github.com/emreerdendev/Resource-Base";
const DISCORD = "https://discord.gg/2C8pYMVAw5";

function shell(opts: {
  heading: string;
  intro: string;
  cta?: { label: string; url: string };
  /** Trusted HTML shown under the button. */
  extra?: string;
  outro?: string;
}): string {
  const { heading, intro, cta, extra, outro } = opts;
  return `<!doctype html>
<html>
  <body style="margin:0;padding:0;background:#0b0b12;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#0b0b12;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:440px;background:#16121f;border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,0.08);">
            <tr>
              <td style="padding:28px 32px 8px;">
                <span style="display:inline-block;font-size:18px;font-weight:700;color:#ffffff;">${BRAND}</span>
              </td>
            </tr>
            <tr>
              <td style="padding:8px 32px 0;">
                <h1 style="margin:0 0 12px;font-size:20px;line-height:1.3;color:#ffffff;font-weight:700;">${heading}</h1>
                <p style="margin:0 0 20px;font-size:14px;line-height:1.6;color:#b8b3c7;">${intro}</p>
              </td>
            </tr>
            ${
              cta
                ? `<tr><td style="padding:0 32px 8px;">
                <a href="${cta.url}" style="display:inline-block;background:${ACCENT};color:#ffffff;text-decoration:none;font-size:14px;font-weight:600;padding:12px 22px;border-radius:10px;">${cta.label}</a>
              </td></tr>
              <tr><td style="padding:8px 32px 0;">
                <p style="margin:0;font-size:12px;line-height:1.6;color:#7c7790;word-break:break-all;">${cta.url}</p>
              </td></tr>`
                : ""
            }
            ${extra ? `<tr><td style="padding:20px 32px 0;">${extra}</td></tr>` : ""}
            ${outro ? `<tr><td style="padding:16px 32px 0;"><p style="margin:0;font-size:12px;line-height:1.6;color:#7c7790;">${outro}</p></td></tr>` : ""}
            <tr>
              <td style="padding:24px 32px 28px;">
                <hr style="border:none;border-top:1px solid rgba(255,255,255,0.08);margin:0 0 16px;" />
                <p style="margin:0;font-size:12px;color:#5f5b72;">
                  <a href="${SITE}" style="color:#7c7790;text-decoration:none;">${SITE.replace("https://", "")}</a>
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function resetPasswordEmail(url: string): {
  subject: string;
  html: string;
  text: string;
} {
  return {
    subject: `Reset your ${BRAND} password`,
    html: shell({
      heading: "Reset your password",
      intro:
        "We received a request to reset your password. Click the button below to choose a new one. This link expires in 1 hour.",
      cta: { label: "Reset password", url },
      outro:
        "If you didn't request this, you can safely ignore this email — your password won't change.",
    }),
    text: `Reset your ${BRAND} password\n\nWe received a request to reset your password. Open this link to choose a new one (expires in 1 hour):\n\n${url}\n\nIf you didn't request this, you can safely ignore this email.`,
  };
}

export function verifyEmail(url: string): {
  subject: string;
  html: string;
  text: string;
} {
  return {
    subject: `Verify your ${BRAND} email`,
    html: shell({
      heading: "Confirm your email",
      intro:
        "Welcome to Resource Base! Confirm your email address to activate your account and sign in. This link expires in 24 hours.",
      cta: { label: "Verify email", url },
      outro:
        "If you didn't create this account, you can safely ignore this email — no account will be activated.",
    }),
    text: `Verify your ${BRAND} email\n\nConfirm your email address to activate your account. Open this link (expires in 24 hours):\n\n${url}\n\nIf you didn't create this account, you can safely ignore this email.`,
  };
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c);

/** A suggested new resource or company was approved and is live. */
export function approvalEmail(opts: { kind: "resource" | "company"; name: string; url: string }): {
  subject: string;
  html: string;
  text: string;
} {
  const what = opts.kind === "company" ? "company" : "resource";
  const name = opts.name.trim().slice(0, 200);
  const heading = opts.kind === "company" ? "Your company suggestion was approved" : "Your resource was approved";
  const live = `“${name}” is now live in the ${BRAND} directory. Thanks for contributing — it counts toward your contributor badge.`;
  // What to do next: each a short line with a link.
  const shareUrl = `https://x.com/intent/post?text=${encodeURIComponent(`${name} on ${BRAND}`)}&url=${encodeURIComponent(opts.url)}`;
  const next = [
    { title: "Share it", body: `Let others find the ${what} you added.`, label: "Share on X", url: shareUrl },
    { title: "You're on the Contributions page", body: "See everyone who helps build the directory.", label: "View contributors", url: `${SITE}/contributions` },
    { title: "Share your CV", body: "Upload it to your profile so others can find and learn from it.", label: "Upload your CV", url: `${SITE}/profile/edit?tab=cv` },
    { title: "Know another gem?", body: "Every approved suggestion counts toward your next badge tier.", label: "Suggest a resource", url: `${SITE}/submit/resource` },
    { title: "Enjoying Resource Base?", body: "A star helps more people discover the project.", label: "Star on GitHub", url: REPO },
  ];
  const extra = `<p style="margin:0 0 10px;font-size:12px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#7c7790;">What's next</p>
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid rgba(255,255,255,0.08);border-radius:12px;">
                  ${next
                    .map(
                      (n, i) => `<tr><td style="padding:14px 16px;${i ? "border-top:1px solid rgba(255,255,255,0.08);" : ""}">
                    <p style="margin:0 0 2px;font-size:14px;font-weight:600;color:#ffffff;">${n.title}</p>
                    <p style="margin:0 0 6px;font-size:13px;line-height:1.5;color:#b8b3c7;">${n.body}</p>
                    <a href="${escapeHtml(n.url)}" style="font-size:13px;font-weight:600;color:#a593ff;text-decoration:none;">${n.label} →</a>
                  </td></tr>`,
                    )
                    .join("")}
                </table>
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:16px;background:#5865F2;border-radius:12px;">
                  <tr><td style="padding:16px;">
                    <p style="margin:0 0 2px;font-size:11px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:rgba(255,255,255,0.75);">PSIBS! · Discord</p>
                    <p style="margin:0 0 4px;font-size:15px;font-weight:700;color:#ffffff;">Come hang out with us</p>
                    <p style="margin:0 0 12px;font-size:13px;line-height:1.5;color:rgba(255,255,255,0.9);">We'd love to have you in our Discord community — a place for people building products, startups and indie projects to share, ask and help each other grow.</p>
                    <a href="${DISCORD}" style="display:inline-block;background:#ffffff;color:#4752C4;text-decoration:none;font-size:13px;font-weight:700;padding:9px 16px;border-radius:8px;">Join the Discord</a>
                  </td></tr>
                </table>`;
  return {
    subject: `${heading} 🎉`,
    html: shell({
      heading: escapeHtml(heading),
      intro: escapeHtml(live),
      cta: { label: `View ${what}`, url: opts.url },
      extra,
      outro: `You're receiving this because you suggested it on ${BRAND}.`,
    }),
    text: `${heading}\n\n${live}\n\nView it: ${opts.url}\n\nWhat's next\n${next
      .map((n) => `- ${n.title} — ${n.body} ${n.url}`)
      .join("\n")}\n\nCome hang out with us on Discord (PSIBS!) — a community for people building products, startups and indie projects to share, ask and help each other grow: ${DISCORD}\n\nYou're receiving this because you suggested it on ${BRAND}.`,
  };
}
