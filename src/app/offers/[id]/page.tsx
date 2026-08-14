'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

export default function OfferDetailPage() {
  const { data: session } = useSession();
  const params = useParams();
  const router = useRouter();
  const [offer, setOffer] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOffer();
  }, [params.id]);

  const fetchOffer = async () => {
    try {
      const res = await fetch(`/api/offers/${params.id}`);
      if (res.ok) {
        const data = await res.json();
        setOffer(data.offer);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (status: string) => {
    try {
      const res = await fetch(`/api/offers/${params.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        fetchOffer();
      }
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) return <div className="p-8 text-white">Loading...</div>;
  if (!offer) return <div className="p-8 text-white">Offer not found</div>;

  return (
    <div className="min-h-screen p-8 text-white">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <button 
            onClick={() => router.back()}
            className="text-gray-400 hover:text-white transition-colors"
          >
            &larr; Back to Offers
          </button>
          <div className="flex gap-4">
            <button 
              onClick={() => window.print()}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors print:hidden"
            >
              Download PDF
            </button>
            {session?.user?.role !== 'candidate' && offer.status === 'draft' && (
              <button 
                onClick={() => handleStatusChange('sent')}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-medium transition-colors"
              >
                Send Offer
              </button>
            )}
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white text-gray-900 p-12 rounded-xl shadow-2xl print:shadow-none print:p-0"
        >
          <div className="border-b border-gray-200 pb-8 mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Company Name</h1>
            <p className="text-gray-500">123 Tech Street, Silicon Valley, CA 94025</p>
          </div>

          <div dangerouslySetInnerHTML={{ __html: offer.templateContent }} className="prose max-w-none" />

          {session?.user?.role === 'candidate' && offer.status === 'sent' && (
            <div className="mt-12 pt-8 border-t border-gray-200 flex gap-4 print:hidden">
              <button 
                onClick={() => handleStatusChange('accepted')}
                className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors flex-1"
              >
                Accept Offer
              </button>
              <button 
                onClick={() => handleStatusChange('rejected')}
                className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors flex-1"
              >
                Reject Offer
              </button>
            </div>
          )}

          {offer.status !== 'draft' && offer.status !== 'sent' && (
            <div className={`mt-8 p-4 rounded-lg text-center font-medium
              ${offer.status === 'accepted' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              Offer {offer.status.charAt(0).toUpperCase() + offer.status.slice(1)} 
              {offer.respondedAt && ` on ${new Date(offer.respondedAt).toLocaleDateString()}`}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
