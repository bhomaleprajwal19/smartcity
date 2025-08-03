// app/api/forms/[id]/route.js
import connect from '../../../../lib/connect'; // Ensure the correct relative path
import Form from '../../../../models/form'
import { ObjectId } from 'mongodb';

export async function GET(req, { params }) {
  try {
    const { id } = params; // Extract ID from parameters
    const db = await connect(); // Connect to the database

    // Validate the ID format
    if (!ObjectId.isValid(id)) {
      return new Response(JSON.stringify({ error: 'Invalid ID format' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Query the database
    const form = await Form.findById(id);
    if (!form) {
      return new Response(JSON.stringify({ error: 'Form not found' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Return the found document
    return new Response(JSON.stringify(form), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error in GET /api/forms/[id]:', error); // Log the error for debugging
    return new Response(JSON.stringify({ error: 'Server error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
