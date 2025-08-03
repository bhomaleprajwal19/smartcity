import connect from "@/lib/connect";
import Form from "@/models/form";

export async function POST(req) {
  try {
    const body = await req.json(); // Parse the request body
    const { email } = body; // Extract email from request

    if (!email) {
      return new Response(JSON.stringify({ error: "Email is required" }), { status: 400 });
    }

    await connect(); // Ensure database connection
    const forms = await Form.find({ email }).exec(); // Find all forms with the same email

    return new Response(JSON.stringify(forms), { status: 200 });
  } catch (error) {
    console.error("Error fetching forms:", error.message);
    return new Response(
      JSON.stringify({ error: "Internal Server Error" }),
      { status: 500 }
    );
  }
}
