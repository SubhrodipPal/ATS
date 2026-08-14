import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import { OfferLetter as Offer } from '@/models/OfferLetter';

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();
    
    let offers = [];
    if (session.user.role === 'candidate') {
      offers = await Offer.find({ candidateEmail: session.user.email }).sort({ createdAt: -1 });
    } else {
      // Recruiters/Admin see all offers or their created offers
      offers = await Offer.find({}).sort({ createdAt: -1 });
    }

    return NextResponse.json({ offers });
  } catch (error) {
    console.error('Error fetching offers:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || session.user.role === 'candidate') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { applicationId, candidateName, candidateEmail, role, department, salary, currency, joiningDate, location, benefits } = body;

    await connectDB();

    // Generate template content (HTML string for the offer letter)
    const templateContent = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <h2>Offer Letter</h2>
        <p>Dear ${candidateName},</p>
        <p>We are thrilled to offer you the position of <strong>${role}</strong> in the <strong>${department}</strong> department.</p>
        <p><strong>Salary:</strong> ${currency} ${salary} per annum</p>
        <p><strong>Joining Date:</strong> ${new Date(joiningDate).toDateString()}</p>
        <p><strong>Location:</strong> ${location}</p>
        <h3>Benefits:</h3>
        <ul>
          ${benefits.map((b: string) => `<li>${b}</li>`).join('')}
        </ul>
        <p>We look forward to welcoming you to the team!</p>
        <p>Best regards,<br/>The Hiring Team</p>
      </div>
    `;

    const offer = await Offer.create({
      applicationId,
      candidateName,
      candidateEmail,
      role,
      department,
      salary,
      currency,
      joiningDate,
      location,
      benefits,
      templateContent,
      status: 'draft',
      createdBy: session.user.id,
    });

    return NextResponse.json({ offer }, { status: 201 });
  } catch (error) {
    console.error('Error creating offer:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
