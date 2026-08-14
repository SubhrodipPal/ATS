import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import { OfferLetter as Offer, OfferStatus } from '@/models/OfferLetter';
import { Application } from '@/models/Application';

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();
    const offer = await Offer.findById(id);
    if (!offer) {
      return NextResponse.json({ error: 'Offer not found' }, { status: 404 });
    }

    if (session.user.role === 'candidate' && offer.candidate.toString() !== session.user.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    return NextResponse.json({ offer });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { status } = body;
    
    await connectDB();
    const offer = await Offer.findById(id);
    
    if (!offer) {
      return NextResponse.json({ error: 'Offer not found' }, { status: 404 });
    }

    if (session.user.role === 'candidate') {
      if (offer.candidate.toString() !== session.user.id || !['accepted', 'rejected'].includes(status)) {
         return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
    } else if (session.user.role !== 'candidate') {
       // Recruiters updating other fields
       Object.assign(offer, body);
    }

    if (status === 'sent' && offer.status !== OfferStatus.SENT) {
      offer.status = OfferStatus.SENT;
      offer.sentAt = new Date();
    } else if (['accepted', 'rejected'].includes(status) && offer.status !== status) {
      offer.status = status as OfferStatus;
      offer.respondedAt = new Date();
      if (offer.application) {
        await Application.findByIdAndUpdate(offer.application, { status });
      }
    }

    await offer.save();
    return NextResponse.json({ offer });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
