import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import { useAuth } from '../../context/AuthContext';
import { submitPaper, createPaymentIntent } from '../../services/api';
import { UserRole } from '../../types';
import { loadStripe } from '@stripe/stripe-js';
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js';


// Replace with your actual Stripe publishable key
const stripePromise = loadStripe('pk_test_51Pbag5P6v686AAkpoE9oFmKffz2oA82uA05kHqM8JGxNqX3tS9y2yH2nU8nI12m32lGqFkI5iKnhl4J3H0g6LgV7008tYvJ8Q1');

const CARD_ELEMENT_OPTIONS = {
    style: {
        base: {
            color: '#32325d',
            fontFamily: '"Helvetica Neue", Helvetica, sans-serif',
            fontSmoothing: 'antialiased',
            fontSize: '16px',
            '::placeholder': {
                color: '#aab7c4'
            }
        },
        invalid: {
            color: '#fa755a',
            iconColor: '#fa755a'
        }
    }
};

const CheckoutForm: React.FC<{
    clientSecret: string;
    onSuccessfulPayment: () => void;
    isProcessing: boolean;
    setIsProcessing: (processing: boolean) => void;
    disabled: boolean;
}> = ({ clientSecret, onSuccessfulPayment, isProcessing, setIsProcessing, disabled }) => {
    const stripe = useStripe();
    const elements = useElements();
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();

        if (!stripe || !elements || disabled) {
            return;
        }

        const cardElement = elements.getElement(CardElement);
        if (!cardElement) {
            setError("Card details not found. Please refresh and try again.");
            return;
        }

        // Start the processing state for the payment attempt.
        setIsProcessing(true);
        setError(null);

        const { error: confirmError, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
            payment_method: {
                card: cardElement,
            },
        });

        if (confirmError) {
            setError(confirmError.message ?? "An error occurred during payment.");
            // If payment fails, reset the processing state.
            setIsProcessing(false);
        } else if (paymentIntent?.status === 'succeeded') {
            console.log("Stripe payment confirmed successfully.");
            // 1. Payment is successful. Now, trigger the next step: paper submission.
            // We do NOT reset `isProcessing` here, because the overall operation is not finished.
            // The parent component will reset it after the paper submission is complete.
            onSuccessfulPayment();
        } else {
            setError(`Payment failed with an unexpected status: ${paymentIntent?.status}`);
            // If payment fails, reset the processing state.
            setIsProcessing(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="p-4 border rounded-md bg-gray-50">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Payment Details (Fee: $150.00)
                </label>
                <CardElement options={CARD_ELEMENT_OPTIONS} />
            </div>
            {error && <div className="text-danger text-sm mt-2">{error}</div>}
            
            <div className="text-right mt-6">
                <button
                    type="submit"
                    disabled={!stripe || isProcessing || disabled}
                    className="inline-flex justify-center py-2 px-6 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-secondary hover:bg-pink-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                    {isProcessing ? 'Processing...' : 'Pay & Submit Paper'}
                </button>
            </div>
        </form>
    );
};

const UploadPaper: React.FC = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [title, setTitle] = useState('');
    const [abstract, setAbstract] = useState('');
    const [keywords, setKeywords] = useState('');
    const [file, setFile] = useState<File | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [clientSecret, setClientSecret] = useState<string | null>(null);

    useEffect(() => {
        const fetchPaymentIntent = async () => {
            const response = await createPaymentIntent(15000); // Amount in cents
            if (response.success && response.clientSecret) {
                setClientSecret(response.clientSecret);
            }
        };
        fetchPaymentIntent();
    }, []);
    
    if (!user) {
        return <p>You must be logged in to upload a paper.</p>;
    }
    
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setFile(e.target.files[0]);
        }
    };

    // This function is called ONLY after a successful payment confirmation from Stripe.
    const handleSuccessfulPayment = async () => {
        console.log("Payment successful. Proceeding with paper submission...");

        // Defensive check: ensure all data is still valid before submitting.
        if (!file || !user) {
            alert('Your payment was successful, but required user or file data is missing. Please contact support.');
            setIsProcessing(false); // Reset state
            return;
        }

        try {
            // 2. Call the API to submit the paper details.
            await submitPaper({
                title,
                abstract,
                authorId: user.id,
                authorName: user.name,
                keywords: keywords.split(',').map(k => k.trim()),
            });
            alert('Payment successful and paper submitted!');
            navigate('/author/submissions');
        } catch (error) {
            // 3. Handle the specific case where payment succeeded but paper submission failed.
            console.error('Failed to submit paper after successful payment', error);
            alert('CRITICAL: Your payment was successful, but an error occurred while saving your paper submission. Please contact support immediately with your paper title.');
        } finally {
            // 4. Reset the processing state, regardless of submission success or failure.
            // This re-enables the form UI.
            setIsProcessing(false);
        }
    };

    const canSubmit = !!(title && abstract && keywords && file);

    return (
        <div className="flex gap-8">
            <Sidebar role={UserRole.AUTHOR} />
            <div className="flex-1 animate-fade-in">
                <h1 className="text-3xl font-bold text-gray-800 mb-6">Upload New Paper</h1>
                <div className="bg-white p-8 rounded-lg shadow-lg max-w-4xl mx-auto">
                    <div className="space-y-6">
                        <fieldset disabled={isProcessing} className="space-y-6">
                            <div>
                                <label htmlFor="title" className="block text-sm font-medium text-gray-700">Paper Title</label>
                                <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary disabled:bg-gray-100" />
                            </div>
                            <div>
                                <label htmlFor="abstract" className="block text-sm font-medium text-gray-700">Abstract</label>
                                <textarea id="abstract" rows={6} value={abstract} onChange={(e) => setAbstract(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary disabled:bg-gray-100"></textarea>
                            </div>
                            <div>
                                <label htmlFor="keywords" className="block text-sm font-medium text-gray-700">Keywords (comma-separated)</label>
                                <input type="text" id="keywords" value={keywords} onChange={(e) => setKeywords(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary disabled:bg-gray-100" />
                            </div>
                            <div>
                                <label htmlFor="file-upload" className="block text-sm font-medium text-gray-700">Paper Manuscript (PDF)</label>
                                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                                    <div className="space-y-1 text-center">
                                        <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true"><path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" /></svg>
                                        <div className="flex text-sm text-gray-600">
                                            <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-primary hover:text-blue-800 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary">
                                                <span>Upload a file</span>
                                                <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept=".pdf" required />
                                            </label>
                                            <p className="pl-1">or drag and drop</p>
                                        </div>
                                        <p className="text-xs text-gray-500">PDF up to 10MB</p>
                                        {file && <p className="text-sm text-green-600 mt-2">Selected: {file.name}</p>}
                                    </div>
                                </div>
                            </div>
                        </fieldset>

                        <hr />

                        {clientSecret ? (
                            <Elements stripe={stripePromise} options={{ clientSecret }}>
                                <CheckoutForm 
                                    clientSecret={clientSecret}
                                    onSuccessfulPayment={handleSuccessfulPayment}
                                    isProcessing={isProcessing}
                                    setIsProcessing={setIsProcessing}
                                    disabled={!canSubmit}
                                />
                            </Elements>
                        ) : (
                            <div className="text-center py-4">
                                <p>Loading payment form...</p>
                            </div>
                        )}
                        {!canSubmit && <p className="text-sm text-center text-red-600 -mt-4">Please fill in all paper details and select a file before proceeding to payment.</p>}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UploadPaper;