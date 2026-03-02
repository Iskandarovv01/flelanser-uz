import { Clock, DollarSign, Briefcase } from 'lucide-react';
import { Button } from '@/app/components/ui/button';

export function JobListings() {
  const jobs = [
  // section id for header scroll targets
  

    {
      title: 'E-commerce Website Development',
      budget: '5,000,000 - 8,000,000',
      deadline: '30 days',
      category: 'Web Development',
      description: 'Looking for an experienced developer to build a full-featured e-commerce platform with payment integration.',
      skills: ['React', 'Node.js', 'MongoDB'],
      postedBy: 'Tech Solutions LLC',
      proposals: 12,
    },
    {
      title: 'Brand Identity Design',
      budget: '3,000,000 - 5,000,000',
      deadline: '20 days',
      category: 'Graphic Design',
      description: 'Need a creative designer to develop complete brand identity including logo, color palette, and style guide.',
      skills: ['Adobe Illustrator', 'Branding', 'Logo Design'],
      postedBy: 'StartupHub UZ',
      proposals: 8,
    },
    {
      title: 'Social Media Content Creation',
      budget: '2,000,000 - 3,500,000',
      deadline: '15 days',
      category: 'Marketing',
      description: 'Seeking content creator for Instagram and Telegram marketing campaigns with weekly deliverables.',
      skills: ['Social Media', 'Copywriting', 'Canva'],
      postedBy: 'Fashion Boutique',
      proposals: 15,
    },
    {
      title: 'Mobile App UI/UX Design',
      budget: '4,000,000 - 6,000,000',
      deadline: '25 days',
      category: 'UI/UX Design',
      description: 'Design modern and intuitive mobile app interface for iOS and Android platforms.',
      skills: ['Figma', 'Mobile Design', 'Prototyping'],
      postedBy: 'Digital Agency',
      proposals: 10,
    },
    {
      title: 'Product Video Editing',
      budget: '1,500,000 - 2,500,000',
      deadline: '10 days',
      category: 'Video Editing',
      description: 'Edit promotional videos for product launches with motion graphics and color grading.',
      skills: ['Premiere Pro', 'After Effects', 'Color Grading'],
      postedBy: 'E-commerce Store',
      proposals: 6,
    },
    {
      title: 'SEO Content Writing',
      budget: '2,500,000 - 4,000,000',
      deadline: '30 days',
      category: 'Copywriting',
      description: 'Write SEO-optimized blog posts and articles for technology website.',
      skills: ['SEO', 'Content Writing', 'Research'],
      postedBy: 'Tech Blog',
      proposals: 18,
    },
  ];

  return (
    <section id="jobs" className="py-16 sm:py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Latest Job Listings
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Browse through hundreds of available projects
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {jobs.map((job, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-blue-200 transition-all duration-300"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 hover:text-blue-600 cursor-pointer">
                    {job.title}
                  </h3>
                  <p className="text-sm text-gray-500">{job.postedBy}</p>
                </div>
                <span className="bg-blue-50 text-blue-600 text-xs font-medium px-3 py-1 rounded-full whitespace-nowrap">
                  {job.category}
                </span>
              </div>

              {/* Description */}
              <p className="text-gray-600 mb-4 text-sm">
                {job.description}
              </p>

              {/* Skills */}
              <div className="flex flex-wrap gap-2 mb-4">
                {job.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Meta Info */}
              <div className="grid grid-cols-3 gap-4 mb-4 py-4 border-t border-b">
                <div className="flex items-center text-sm">
                  <DollarSign size={16} className="text-gray-400 mr-2" />
                  <div>
                    <div className="text-xs text-gray-500">Budget</div>
                    <div className="font-medium text-gray-900">{job.budget} UZS</div>
                  </div>
                </div>
                <div className="flex items-center text-sm">
                  <Clock size={16} className="text-gray-400 mr-2" />
                  <div>
                    <div className="text-xs text-gray-500">Deadline</div>
                    <div className="font-medium text-gray-900">{job.deadline}</div>
                  </div>
                </div>
                <div className="flex items-center text-sm">
                  <Briefcase size={16} className="text-gray-400 mr-2" />
                  <div>
                    <div className="text-xs text-gray-500">Proposals</div>
                    <div className="font-medium text-gray-900">{job.proposals}</div>
                  </div>
                </div>
              </div>

              {/* Button */}
              <Button className="w-full bg-blue-600 hover:bg-blue-700">
                View Details
              </Button>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="border-blue-600 text-blue-600 hover:bg-blue-50">
            View All Jobs
          </Button>
        </div>
      </div>
    </section>
  );
}
