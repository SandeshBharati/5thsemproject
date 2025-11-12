
import React, { useState } from 'react';

interface DonationFormProps {
  campaignTitle: string;
  onClose: () => void;
}

const DonationForm: React.FC<DonationFormProps> = ({ campaignTitle, onClose }) => {
    const [amount, setAmount] = useState<number | string>(25);
    const [customAmount, setCustomAmount] = useState<string>('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleAmountSelect = (val: number) => {
        setAmount(val);
        setCustomAmount('');
    };

    const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setCustomAmount(val);
        setAmount(Number(val));
    }
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);
        setTimeout(() => {
            setIsProcessing(false);
            setIsSuccess(true);
        }, 2000);
    }
    
    if (isSuccess) {
        return (
            <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
              <div className="bg-white rounded-xl shadow-2xl p-8 m-4 max-w-md w-full text-center">
                <svg className="w-16 h-16 text-green-500 mx-auto mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h2 className="text-2xl font-bold text-text mb-2">Thank You!</h2>
                <p className="text-gray-600 mb-6">Your generous donation to "{campaignTitle}" is greatly appreciated.</p>
                <button
                  onClick={onClose}
                  className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 px-6 rounded-lg transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
        )
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
            <div className="bg-surface rounded-xl shadow-2xl p-8 m-4 max-w-lg w-full relative">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
                <h2 className="text-2xl font-bold text-text mb-2">Support "{campaignTitle}"</h2>
                <p className="text-gray-500 mb-6">Your contribution will make a real difference.</p>
                
                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                        {[10, 25, 50, 100].map(val => (
                            <button type="button" key={val} onClick={() => handleAmountSelect(val)} className={`p-4 rounded-lg font-bold text-lg border-2 transition-all ${amount === val ? 'bg-primary text-white border-primary' : 'bg-background hover:border-primary-light border-transparent'}`}>
                                ${val}
                            </button>
                        ))}
                    </div>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="custom-amount">Or enter a custom amount</label>
                         <div className="relative">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">$</span>
                            <input type="number" id="custom-amount" value={customAmount} onChange={handleCustomAmountChange} placeholder="5.00" className="w-full p-3 pl-7 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary" />
                        </div>
                    </div>
                     <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="name">Full Name</label>
                        <input type="text" id="name" placeholder="John Doe" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary" required/>
                    </div>
                     <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="card">Card Information</label>
                        <div className="p-3 border border-gray-300 rounded-lg bg-gray-50">Mock Card Element</div>
                    </div>
                    <button type="submit" disabled={isProcessing} className="w-full bg-secondary hover:bg-secondary-dark text-white font-bold py-3 px-6 rounded-lg transition-colors flex items-center justify-center disabled:opacity-50">
                         {isProcessing && <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>}
                        {isProcessing ? 'Processing...' : `Donate $${amount || 0}`}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default DonationForm;
