export default function handler(req, res) {
  const target = process.env.NEXT_SITE_URL;

  if (!target) {
    return res.status(500).send("Redirect not configured");
  }

  res.setHeader("Cache-Control", "no-store");
  return res.redirect(302, target);
}
