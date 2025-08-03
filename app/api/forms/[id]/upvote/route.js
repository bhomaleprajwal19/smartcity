import connect from '../../../../../lib/connect';
import Form from '../../../../../models/form';


export async function POST(req, { params }) {
    const { id } = params;
    try {
      await connect(); // Ensure the connection to the database
  
      // Find the form by ID
      const form = await Form.findById(id);
      if (!form) {
        return new Response('Form not found', { status: 404 });
      }
  
      // Toggle upvoted status and update the upvotes count
      if (form.upvoted) {
        form.upvotes -= 1; // Decrease upvotes if already upvoted
      } else {
        form.upvotes += 1; // Increase upvotes if not upvoted
      }
  
      form.upvoted = !form.upvoted; // Toggle the upvoted state
  
      // Save the updated form to the database
      await form.save();
  
      // Return updated upvotes count in the response
      return new Response(JSON.stringify({ upvotes: form.upvotes }), { status: 200 });
    } catch (error) {
      console.error('Error occurred:', error);
      return new Response('Failed to update upvote count', { status: 500 });
    }
  }
