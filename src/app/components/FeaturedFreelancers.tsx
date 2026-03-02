import { Star, MapPin } from 'lucide-react';
import { Button } from '@/app/components/ui/button';

export function FeaturedFreelancers() {
  const freelancers = [
  // section id for header scroll targets
  

    {
      name: 'Aziza Karimova',
      profession: 'Full Stack Developer',
      location: 'Tashkent',
      rating: 4.9,
      reviews: 127,
      hourlyRate: '50,000',
      skills: ['React', 'Node.js', 'TypeScript'],
      avatar: '👩‍💻',
    },
    {
      name: 'Timur Abdullayev',
      profession: 'UI/UX Designer',
      location: 'Samarkand',
      rating: 5.0,
      reviews: 89,
      hourlyRate: '40,000',
      skills: ['Figma', 'Adobe XD', 'Illustration'],
      avatar: '👨‍🎨',
    },
    {
      name: 'Dilnoza Rashidova',
      profession: 'Content Writer',
      location: 'Bukhara',
      rating: 4.8,
      reviews: 156,
      hourlyRate: '30,000',
      skills: ['Copywriting', 'SEO', 'Translation'],
      avatar: '✍️',
    },
    {
      name: 'Rustam Ismoilov',
      profession: 'Digital Marketer',
      location: 'Tashkent',
      rating: 4.9,
      reviews: 94,
      hourlyRate: '45,000',
      skills: ['SEO', 'PPC', 'Social Media'],
      avatar: '📊',
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Featured Freelancers
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Work with top-rated professionals from across Uzbekistan
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {freelancers.map((freelancer, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-blue-200 transition-all duration-300"
            >
              {/* Avatar */}
              <div className="flex justify-center mb-4">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center text-5xl">
                  {freelancer.avatar}
                </div>
              </div>

              {/* Name & Profession */}
              <div className="text-center mb-4">
                <h3 className="font-bold text-gray-900 mb-1">
                  {freelancer.name}
                </h3>
                <p className="text-sm text-gray-600 mb-2">
                  {freelancer.profession}
                </p>
                <div className="flex items-center justify-center text-xs text-gray-500">
                  <MapPin size={12} className="mr-1" />
                  {freelancer.location}
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center justify-center mb-4">
                <Star size={16} className="text-yellow-400 fill-yellow-400 mr-1" />
                <span className="font-bold text-gray-900">{freelancer.rating}</span>
                <span className="text-sm text-gray-500 ml-1">
                  ({freelancer.reviews} reviews)
                </span>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2 mb-4">
                {freelancer.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="text-xs bg-blue-50 text-blue-600 px-3 py-1 rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Rate & Button */}
              <div className="border-t pt-4">
                <div className="text-center mb-3">
                  <span className="text-sm text-gray-600">Starting at</span>
                  <div className="text-xl font-bold text-gray-900">
                    {freelancer.hourlyRate} <span className="text-sm font-normal">UZS/hr</span>
                  </div>
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  View Profile
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="border-blue-600 text-blue-600 hover:bg-blue-50">
            View All Freelancers
          </Button>
        </div>
      </div>
    </section>
  );
}
