function Mission() {
  return (
    <section className="bg-gray-100 py-20 px-10">

      <h2 className="text-center text-4xl font-bold">
        Mission & Vision
      </h2>

      <div className="grid md:grid-cols-2 gap-10 mt-12">

        <div className="bg-white p-8 rounded-xl shadow">
          <h3 className="text-xl font-bold">Our Mission</h3>

          <p className="text-gray-500 mt-4">
            Empower farmers with accessible AI technology
            for plant disease detection.
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow">
          <h3 className="text-xl font-bold">Our Vision</h3>

          <p className="text-gray-500 mt-4">
            Create a world where no crop is lost to
            preventable plant diseases.
          </p>
        </div>

      </div>

    </section>
  );
}

export default Mission;