export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",   // <-- Important!
      },
      body: JSON.stringify({
        access_key: process.env.WEB3FORMS_KEY, // store your key in .env.local
        ...req.body,
      }),
    });

    const json = await response.json();

    if (json.success) {
      return res.status(200).json({
        success: true,
        message: "Email sent successfully",
      });
    } else {
      return res.status(400).json({
        success: false,
        message: json.message || "Failed to send email",
      });
    }
  } catch (error) {
    console.error("Web3Forms API Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}
