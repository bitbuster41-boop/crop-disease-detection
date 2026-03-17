function Features() {

  return (

    <section className="text-center py-20 px-10">

      <p className="bg-green-100 text-green-600 px-4 py-2 inline-block rounded-full">
        About PlantGuard
      </p>

      <h2 className="text-4xl font-bold mt-6">
        Advanced Technology for Healthier Plants
      </h2>

      <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
        PlantGuard combines artificial intelligence with agricultural
        expertise to help farmers detect plant diseases early.
      </p>

      <div className="grid md:grid-cols-4 gap-8 mt-14">

        <div className="p-6 rounded-xl shadow">
          📷
          <h3 className="font-bold mt-4">Upload Photo</h3>
          <p className="text-gray-500 text-sm">
            Take a clear photo of your plant
          </p>
        </div>

        <div className="p-6 rounded-xl shadow">
          🧠
          <h3 className="font-bold mt-4">AI Analysis</h3>
          <p className="text-gray-500 text-sm">
            AI analyzes the disease pattern
          </p>
        </div>

        <div className="p-6 rounded-xl shadow">
          📄
          <h3 className="font-bold mt-4">Get Diagnosis</h3>
          <p className="text-gray-500 text-sm">
            Receive detailed disease information
          </p>
        </div>

        <div className="p-6 rounded-xl shadow">
          🌱
          <h3 className="font-bold mt-4">Take Action</h3>
          <p className="text-gray-500 text-sm">
            Follow treatment recommendations
          </p>
        </div>

      </div>

    </section>

  );
}

export default Features;