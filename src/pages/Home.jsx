function Home() {
  return (
    <div>
      <section
        className='h-[75vh] bg-cover bg-center flex items-center justify-center'
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')",
        }}
      >
        <div className='bg-black/50 p-8 rounded-2xl text-center text-white max-w-xl mx-4'>
          <h1 className='text-5xl font-bold mb-4'>Explore Beautiful Places</h1>
          <p className='text-lg'>
            Discover amazing destinations and book your dream vacation today.
          </p>
        </div>
      </section>

      <section className='max-w-7xl mx-auto py-14 px-6'>
        <h2 className='text-4xl font-bold text-center mb-10'>Popular Tours</h2>

        <div className='grid md:grid-cols-3 gap-8'>
          {[
            {
              name: 'Paris',
              image:
                'https://images.unsplash.com/photo-1499856871958-5b9627545d1a',
            },
            {
              name: 'Maldives',
              image:
                'https://images.unsplash.com/photo-1514282401047-d79a71a590e8',
            },
            {
              name: 'Dubai',
              image:
                'https://images.unsplash.com/photo-1512453979798-5ea266f8880c',
            },
          ].map((place, index) => (
            <div
              key={index}
              className='bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl duration-300'
            >
              <img
                src={place.image}
                alt={place.name}
                className='h-60 w-full object-cover'
              />

              <div className='p-5'>
                <h3 className='text-2xl font-bold mb-2'>{place.name}</h3>
                <p className='text-gray-600'>
                  Enjoy unforgettable experiences and beautiful scenery.
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home