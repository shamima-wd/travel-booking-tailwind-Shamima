function Contact() {
  return (
    <div className='min-h-screen flex items-center justify-center px-6 py-14'>
      <div className='bg-white shadow-xl rounded-2xl p-10 w-full max-w-xl'>
        <h1 className='text-4xl font-bold text-center mb-8'>Contact Us</h1>

        <form className='space-y-5'>
          <input
            type='text'
            placeholder='Your Name'
            className='w-full border border-gray-300 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500'
          />

          <input
            type='email'
            placeholder='Your Email'
            className='w-full border border-gray-300 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500'
          />

          <textarea
            rows='5'
            placeholder='Your Message'
            className='w-full border border-gray-300 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500'
          ></textarea>

          <button className='bg-blue-700 hover:bg-blue-800 duration-200 text-white font-semibold w-full py-4 rounded-lg'>
            Send Message
          </button>
        </form>
      </div>
    </div>
  )
}

export default Contact