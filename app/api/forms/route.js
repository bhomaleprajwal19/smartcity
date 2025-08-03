import connect from '../../../lib/connect';
import Form from '../../../models/form';
import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    // Connect to the database
    await connect();

    // Parse JSON request body
    const formData = await req.json();
    
    
   
    // Create a new Form instance
    const newForm = new Form({
      name: formData.name,
      category: formData.category,
      img: formData.img, // Save image buffer to DB
      problem: formData.problem,
      area: formData.area,
      sector: formData.sector,
      description: formData.description,
      date: formData.date,
      upvotes: formData.upvotes,
      email: formData.email
    });

    // Save the form to the database
    await newForm.save();

    // Respond with the created form
    return NextResponse.json(newForm, { status: 201 });
  } catch (error) {
    // Log and respond with error details
    console.error('Form submission failed:', error);
    return NextResponse.json(
      { message: 'Internal Server Error', error: error.message },
      { status: 500 }
    );
  }
}

export async function GET(req) {
  try {
    // Connect to the database
    await connect();

    // Fetch all forms from the database
    const forms = await Form.find();

    // Respond with the fetched forms
    return NextResponse.json(forms);
  } catch (error) {
    // Log and respond with error details
    console.error('Form fetch failed:', error);
    return NextResponse.json(
      { message: 'Internal Server Error', error: error.message },
      { status: 500 }
    );
  }
}