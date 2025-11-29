import { useState } from 'react';
import { ConnectWallet } from '@onchainkit/wallet';

export default function Home() {
  const [feedback, setFeedback] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('feedback submitted:', feedback);
    alert('thanks for the anonymous feedback!');
    setFeedback('');
  };

  return (
    <div className='p-8 max-w-md mx-auto'>
      <h1 className='text-2xl font-bold mb-4'>anonymous feedback on base</h1>
      <form onSubmit={handleSubmit} className='space-y-4'>
        <textarea 
          value={feedback} 
          onChange={(e) => setFeedback(e.target.value)} 
          placeholder='share your thoughts anonymously...' 
          rows={6} 
          className='w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500' 
          required 
        />
        <button type='submit' className='w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600'>submit feedback</button>
      </form>
      <div className='mt-6'>
        <ConnectWallet />
      </div>
    </div>
  );
}
