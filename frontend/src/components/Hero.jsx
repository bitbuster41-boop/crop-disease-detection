import heroImg from "../assets/hero_image.jpg";

function Hero() {
return ( <section className="bg-gray-50 py-20 px-6 md:px-16 lg:px-24"> <div className="grid md:grid-cols-2 gap-12 items-center">

```
    {/* LEFT CONTENT */}
    <div>

      <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium inline-block">
        🌱 Smart Plant Health Analysis
      </span>

      <h1 className="text-4xl md:text-5xl font-bold mt-6 leading-tight text-gray-900">
        Protect Your Plants
        <br />
        with <span className="text-green-500">AI-Powered</span>
        <br />
        Disease Detection
      </h1>

      <p className="text-gray-600 mt-6 text-lg max-w-xl">
        Upload a photo of your plant and get instant, accurate diagnosis
        of diseases. Our AI helps detect plant problems early and protect
        your crops.
      </p>

      {/* Buttons */}
      <div className="flex flex-wrap gap-4 mt-8">

        <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-medium transition">
          Get Started Free →
        </button>

        <button className="border border-gray-300 hover:bg-gray-100 px-6 py-3 rounded-lg font-medium transition">
          Login to Dashboard
        </button>

      </div>

      {/* Feature badges */}
      <div className="flex flex-wrap gap-4 mt-10 text-gray-600">

        <span className="border px-4 py-2 rounded-full text-sm">
          🛡 AI-Powered Detection
        </span>

        <span className="border px-4 py-2 rounded-full text-sm">
          🌿 Multiple Plant Species
        </span>

        <span className="border px-4 py-2 rounded-full text-sm">
          ⚡ Instant Results
        </span>

      </div>

    </div>

    {/* RIGHT IMAGE */}
    <div className="relative">

      <img
        src={heroImg}
  alt="Plant"
  className="rounded-xl shadow-lg"
      />

      {/* Floating Card */}
      <div className="absolute bottom-6 left-6 bg-white shadow-lg px-4 py-3 rounded-xl flex items-center gap-3">

        <span className="text-green-500 text-xl">🛡</span>

        <div>
          <p className="font-semibold text-sm text-gray-800">
            Disease Detected
          </p>
          <p className="text-xs text-gray-500">
            95% Confidence
          </p>
        </div>

      </div>

    </div>

  </div>
</section>

);
}

export default Hero;
