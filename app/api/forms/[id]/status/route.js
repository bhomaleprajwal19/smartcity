import form from "@/models/form";
import { NextResponse } from "next/server";
import connect from "@/lib/connect";
// Connect to database before handling requests
export async function GET(req, { params }) {
  await connect();
  const { id } = params;

  try {
    const complaint = await form.findById(id);
    if (!complaint) {
      return NextResponse.json({ message: "Complaint not found" }, { status: 404 });
    }
    return NextResponse.json({ status: complaint.status }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: "Server Error", error: error.message }, { status: 500 });
  }p
}

export async function PUT(req, { params }) {
  await connect();
  const { id } = params;

  try {
    const { status } = await req.json();
    const updatedComplaint = await form.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!updatedComplaint) {
      return NextResponse.json({ message: "Complaint not found" }, { status: 404 });
    }

    return NextResponse.json({ status: updatedComplaint.status }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: "Server Error", error: error.message }, { status: 500 });
  }
}
