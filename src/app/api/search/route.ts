import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import { User } from '@/models/User';
import { Job } from '@/models/Job';
import mongoose from 'mongoose';

// Attempt to load Application model without crashing if it doesn't exist
const Application = mongoose.models.Application || mongoose.model('Application', new mongoose.Schema({}));

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const q = searchParams.get('q');

    if (!q || q.length < 2) {
      return NextResponse.json({ results: [] });
    }

    await connectDB();
    const regex = new RegExp(q, 'i');

    const [users, jobs, applications] = await Promise.all([
      // Only admins/recruiters should search all users
      session.user.role !== 'candidate' 
        ? User.find({ $or: [{ name: regex }, { email: regex }] }).select('name email role').limit(5)
        : Promise.resolve([]),
        
      Job.find({ $or: [{ title: regex }, { department: regex }, { location: regex }] }).select('title department location').limit(5),
      
      session.user.role !== 'candidate'
        ? Application.find({ $or: [{ candidateName: regex }, { email: regex }] }).limit(5)
        : Promise.resolve([])
    ]);

    const results = [
      ...users.map(u => ({ id: u._id, title: u.name, subtitle: u.email, type: 'User', link: `/dashboard/admin` })),
      ...jobs.map(j => ({ id: j._id, title: j.title, subtitle: `${j.department} • ${j.location}`, type: 'Job', link: `/jobs/${j._id}` })),
      ...applications.map(a => ({ id: a._id, title: a.candidateName, subtitle: `Application`, type: 'Application', link: `/applications/${a._id}` }))
    ];

    return NextResponse.json({ results });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
