import React from 'react';
import { Users, MessageSquare, Calendar, HandHeart } from 'lucide-react';

const ParentEngagement = () => {
  const benefits = [
    {
      title: "Enhanced Academic Performance",
      description: "When parents are involved in their child's education, they are more likely to achieve academic success and develop a love for learning.",
      icon: Users,
    },
    {
      title: "Improved Behavior and Attitudes", 
      description: "Parent-school engagement helps to promote positive behavior, discipline, and attitudes towards education.",
      icon: HandHeart,
    },
    {
      title: "Better Communication",
      description: "Regular communication between parents and teachers ensures that everyone is on the same page, working together to support the child's growth.",
      icon: MessageSquare,
    },
    {
      title: "Increased Parental Confidence",
      description: "By being involved in their child's education, parents gain a deeper understanding of their child's strengths, weaknesses, and needs.",
      icon: Calendar,
    },
  ];

  const engagementMethods = [
    {
      title: "Regular Parent-Teacher Meetings",
      description: "We schedule regular meetings to keep parents informed about their child's progress and involve them in the decision-making process."
    },
    {
      title: "Parent-Teacher Association (PTA)",
      description: "Our PTA provides a platform for parents to come together, share ideas, and contribute to the school's growth and development."
    },
    {
      title: "Volunteer Opportunities", 
      description: "We offer various volunteer opportunities for parents to get involved in school activities, events, and decision-making processes."
    },
    {
      title: "Communication Channels",
      description: "We maintain open and regular communication with parents through email, phone calls, and parent-teacher conferences."
    }
  ];

  return (
    <section id="parent-engagement" className="py-20 bg-gradient-to-br from-yellow-50 to-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Parent-School Engagement</h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            A Key to Holistic Development. We firmly believe that a strong partnership between parents, 
            students, and mentors is essential for the holistic development of a child.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <img
              src="https://images.pexels.com/photos/1181534/pexels-photo-1181534.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Parent-teacher engagement"
              className="rounded-2xl shadow-lg"
            />
          </div>
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-900">Why Parent-School Engagement Matters</h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              We recognize that parents are their child's first and most influential teachers, and we strive 
              to work collaboratively with them to provide a supportive and nurturing environment that fosters 
              academic excellence, emotional intelligence, and social responsibility.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <benefit.icon className="h-12 w-12 text-yellow-700 mb-4" />
              <h4 className="text-xl font-semibold text-gray-900 mb-3">{benefit.title}</h4>
              <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>

        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">How We Engage with Parents</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {engagementMethods.map((method, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <h4 className="text-xl font-semibold text-gray-900 mb-4">{method.title}</h4>
                <p className="text-gray-600 leading-relaxed">{method.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-yellow-700 text-white p-12 rounded-2xl text-center">
          <h3 className="text-3xl font-bold mb-4">Join Us in Shaping the Future</h3>
          <p className="text-xl leading-relaxed mb-8">
            We invite you to partner with us in providing a world-class education for your child. 
            Together, we can create a supportive and inclusive community that fosters academic excellence, 
            creativity, and character development.
          </p>
          <a
            href="#registration"
            className="bg-white text-yellow-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 inline-flex items-center"
          >
            Let's Work Together
            <Users className="ml-2 h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ParentEngagement;