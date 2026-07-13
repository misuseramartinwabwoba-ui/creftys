import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Calculator, Wallet, Clock, CheckCircle, AlertCircle, MessageCircle, Phone, ArrowLeft } from 'lucide-react';
import { InstallmentCalculator } from '../components/home/InstallmentCalculator';

export default function InstallmentsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-700 mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Home
      </Link>
      
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-3">Buy on Installments</h1>
        <p className="text-slate-500 max-w-2xl mx-auto">
          Ugandan model: 50-70% down payment, 1-6 months term. Negotiate directly with property owners.
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <InstallmentCalculator />
        
        <div className="bg-amber-50 rounded-2xl p-6 border border-amber-200">
          <h3 className="font-semibold text-amber-800 mb-3">How It Works</h3>
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="w-6 h-6 bg-amber-200 rounded-full flex items-center justify-center text-amber-700 text-xs font-bold">1</div>
              <div>
                <p className="font-medium">Find a property that accepts installments</p>
                <p className="text-sm text-amber-700">Look for "Accepts Installments" badge on listings</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-6 h-6 bg-amber-200 rounded-full flex items-center justify-center text-amber-700 text-xs font-bold">2</div>
              <div>
                <p className="font-medium">Negotiate terms with the owner</p>
                <p className="text-sm text-amber-700">Down payment (50-70%), term (1-6 months), monthly amount</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-6 h-6 bg-amber-200 rounded-full flex items-center justify-center text-amber-700 text-xs font-bold">3</div>
              <div>
                <p className="font-medium">Sign agreement and make payments</p>
                <p className="text-sm text-amber-700">Owner holds title until final payment</p>
              </div>
            </div>
          </div>
          
          <div className="mt-6 pt-4 border-t border-amber-200">
            <Link 
              to="/search?installments=true" 
              className="block text-center bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-xl font-semibold"
            >
              Browse Installment Properties
            </Link>
          </div>
        </div>
      </div>
      
      <div className="mt-8 text-center">
        <p className="text-sm text-slate-500">
          Own a property? <Link to="/owner/dashboard" className="text-blue-600">Set your own installment terms</Link> on your dashboard.
        </p>
      </div>
    </div>
  );
}
