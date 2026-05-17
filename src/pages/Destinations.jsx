function Destinations() {
  const places = [
    {
      name: 'Bali',
      image:
        'https://images.unsplash.com/photo-1537996194471-e657df975ab4',
    },
    {
      name: 'Switzerland',
      image:
        'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee',
    },
    {
      name: 'Japan',
      image:
        'https://images.unsplash.com/photo-1492571350019-22de08371fd3',
    },
  ]

  return (
    <div className='max-w-7xl mx-auto py-14 px-6'>
      <h1 className='text-5xl font-bold text-center mb-12'>
        Top Destinations
      </h1>

      <div className='grid md:grid-cols-3 gap-8'>
        {places.map((place, index) => (
          <div
            key={index}
            className='bg-white rounded-2xl overflow-hidden shadow-lg hover:scale-105 duration-300'
          >
            <img
              src={place.image}
              alt={place.name}
              className='h-72 w-full object-cover'
            />

            <div className='p-5 text-center'>
              <h2 className='text-3xl font-bold'>{place.name}</h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Destinations