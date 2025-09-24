export default function HomePage() {
  return (
    <section className="text-center">
      <img
        src="www.avif"
        alt="Fitness Training"
        className="w-full h-96 object-cover rounded-xl shadow-md mb-8"
      />
      <h2 className="text-4xl font-extrabold text-blue-600 mb-4">
        Transform Your Body, Transform Your Life
      </h2>
      <p className="text-lg text-gray-600 mb-6">
        Join FitLife today and unlock personalized training programs, nutrition
        plans, and a supportive fitness community.
      </p>
      <button className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-700 transition">
        Join Now
      </button>
    </section>
  );
}
