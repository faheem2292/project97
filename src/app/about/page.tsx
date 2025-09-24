export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto text-center">
      <h2 className="text-3xl font-bold text-blue-600 mb-4">About FitLife</h2>
      <p className="text-gray-600 text-lg leading-relaxed mb-6">
        At FitLife, we believe fitness is more than just exercise — it’s a way
        of life. Our mission is to empower people with the tools, guidance, and
        motivation they need to achieve their health goals.
      </p>
      <img
        src="https://images.unsplash.com/photo-1554284126-aa88f22d8b74"
        alt="Healthy Lifestyle"
        className="w-full h-80 object-cover rounded-lg shadow-md"
      />
    </div>
  );
}
