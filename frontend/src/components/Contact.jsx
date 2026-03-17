function Contact() {
return ( <section className="bg-gray-50 py-20 px-6 md:px-16 lg:px-24">

```
  {/* Heading */}
  <div className="text-center mb-12">
    <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
      Get In Touch
    </span>

    <h2 className="text-4xl font-bold mt-4 text-gray-900">
      Contact Us
    </h2>

    <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
      Have questions about PlantGuard? We'd love to hear from you.
      Send us a message and we'll respond as soon as possible.
    </p>
  </div>


  {/* Contact Layout */}
  <div className="grid md:grid-cols-2 gap-10">

    {/* Left Side - Contact Info */}
    <div className="bg-gray-100 p-8 rounded-xl">

      <h3 className="text-xl font-semibold mb-6">
        Contact Information
      </h3>

      <div className="space-y-6">

        <div className="flex items-center gap-4">
          <div className="bg-green-100 text-green-600 p-3 rounded-lg">
            ✉
          </div>

          <div>
            <p className="text-gray-500 text-sm">Email</p>
            <p className="font-medium">support@plantguard.com</p>
          </div>
        </div>


        <div className="flex items-center gap-4">
          <div className="bg-green-100 text-green-600 p-3 rounded-lg">
            📞
          </div>

          <div>
            <p className="text-gray-500 text-sm">Phone</p>
            <p className="font-medium">+1 (555) 123-4567</p>
          </div>
        </div>


        <div className="flex items-center gap-4">
          <div className="bg-green-100 text-green-600 p-3 rounded-lg">
            📍
          </div>

          <div>
            <p className="text-gray-500 text-sm">Location</p>
            <p className="font-medium">San Francisco, CA</p>
          </div>
        </div>

      </div>

    </div>


    {/* Right Side - Contact Form */}
    <div>

      <div className="grid grid-cols-2 gap-4">

        <input
          type="text"
          placeholder="Your Name"
          className="border border-gray-300 p-3 rounded-lg w-full"
        />

        <input
          type="email"
          placeholder="Email Address"
          className="border border-gray-300 p-3 rounded-lg w-full"
        />

      </div>


      <textarea
        placeholder="Your Message"
        className="border border-gray-300 p-3 rounded-lg w-full mt-4 h-32"
      ></textarea>


      <button className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-lg mt-6 transition">
        Send Message ✈
      </button>

    </div>

  </div>

</section>

);
}

export default Contact;
