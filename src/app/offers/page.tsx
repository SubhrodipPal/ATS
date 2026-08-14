'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function OffersPage() {
  const { data: session } = useSession();
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOffers();
  }, []);

  const fetchOffers = async () => {
    try {
      const res = await fetch('/api/offers');
      if (res.ok) {
        const data = await res.json();
        setOffers(data.offers);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-8 text-white">Loading...</div>;

  return (
    <div className="min-h-screen p-8 text-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
            Offers Management
          </h1>
          {session?.user?.role !== 'candidate' && (
            <Link 
              href="/offers/create"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition-colors"
            >
              Create New Offer
            </Link>
          )}
        </div>

        <div className="grid gap-4">
          {offers.map((offer: any, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              key={offer._id}
              className="p-6 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm flex justify-between items-center"
            >
              <div>
                <h3 className="text-xl font-semibold">{offer.role}</h3>
                <p className="text-gray-400">{offer.candidateName} • {offer.department}</p>
                <div className="mt-2 text-sm text-gray-300">
                  {offer.currency} {offer.salary} • {new Date(offer.joiningDate).toLocaleDateString()}
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium uppercase tracking-wider
                  ${offer.status === 'draft' ? 'bg-gray-500/20 text-gray-300' : 
                    offer.status === 'sent' ? 'bg-blue-500/20 text-blue-300' : 
                    offer.status === 'accepted' ? 'bg-green-500/20 text-green-300' : 
                    'bg-red-500/20 text-red-300'}`}>
                  {offer.status}
                </span>
                <Link
                  href={`/offers/${offer._id}`}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors"
                >
                  View Details
                </Link>
              </div>
            </motion.div>
          ))}
          {offers.length === 0 && (
            <div className="text-center p-8 text-gray-400 bg-white/5 rounded-xl border border-white/10">
              No offers found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
