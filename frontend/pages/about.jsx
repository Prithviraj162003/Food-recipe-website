export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold text-center">About DishHub</h2>
      <p className="mt-6 text-slate-700 leading-relaxed">
        DishHub is a modern, full-stack demo application designed to showcase how recipes and food
        dishes can be beautifully managed, published, and displayed on a responsive dashboard.
        Built using powerful technologies like <span className="font-semibold">Next.js, Express, MongoDB, and Tailwind CSS</span>,
        it demonstrates smooth frontend-backend integration, authentication, CRUD operations, and
        real-time status toggling.
      </p>

      <h3 className="text-xl font-semibold mt-8">🎯 What DishHub Offers</h3>
      <ul className="mt-3 list-disc pl-6 text-slate-700 space-y-2">
        <li>Display rich recipe cards with images, description, and publish status.</li>
        <li>Toggle publish/unpublish status with instant UI and backend updates.</li>
        <li>Secure login system using JWT authentication.</li>
        <li>Sample seeded recipes with valid images and descriptive content.</li>
        <li>Responsive layout for seamless viewing on mobile, tablet, and desktop.</li>
      </ul>

      <h3 className="text-xl font-semibold mt-8">💡 Technologies Used</h3>
      <p className="mt-3 text-slate-700">
        DishHub demonstrates the use of a modern full-stack architecture:
      </p>
      <ul className="mt-2 list-disc pl-6 text-slate-700 space-y-1">
        <li><b>Frontend:</b> Next.js, React, Tailwind CSS</li>
        <li><b>Backend:</b> Node.js, Express.js</li>
        <li><b>Database:</b> MongoDB with Mongoose</li>
        <li><b>Authentication:</b> JSON Web Tokens (JWT)</li>
      </ul>

      <h3 className="text-xl font-semibold mt-8">🚀 Purpose of this Project</h3>
      <p className="mt-3 text-slate-700 leading-relaxed">
        DishHub is a learning and demonstration project aimed to help developers understand how to 
        build scalable web applications with full CRUD functionality, authentication, clean UI, 
        and backend integration. It can be extended into a full recipe management platform or used 
        as a project for learning and portfolio building.
      </p>

      <p className="mt-8 text-center text-slate-600 italic">
        “Good food is all about presentation, taste, and experience — and so is great web development!”
      </p>
    </div>
  );
}
