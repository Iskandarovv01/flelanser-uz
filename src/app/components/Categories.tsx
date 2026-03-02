import { Code, Palette, PenTool, TrendingUp, Video } from 'lucide-react';

export function Categories() {
  const categories = [
    {
      icon: Code,
      title: 'Web Development',
      description: 'Build modern websites and web applications',
      count: '1,200+ freelancers',
    },
    {
      icon: Palette,
      title: 'Graphic Design',
      description: 'Create stunning visuals and brand identities',
      count: '850+ freelancers',
    },
    {
      icon: PenTool,
      title: 'Copywriting',
      description: 'Craft compelling content and copy',
      count: '620+ freelancers',
    },
    {
      icon: TrendingUp,
      title: 'Marketing',
      description: 'Grow your business with digital marketing',
      count: '540+ freelancers',
    },
    {
      icon: Video,
      title: 'Video Editing',
      description: 'Professional video production and editing',
      count: '380+ freelancers',
    },
  ];

  return (
    <section id="categories" className="py-16 sm:py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Popular Categories
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover talented freelancers across various specializations
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group border border-transparent hover:border-blue-200"
              >
                {/* Icon */}
                <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
                  <Icon size={32} className="text-blue-600" strokeWidth={1.5} />
                </div>

                {/* Content */}
                <h3 className="font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {category.title}
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  {category.description}
                </p>
                <p className="text-xs font-medium text-blue-600">
                  {category.count}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
