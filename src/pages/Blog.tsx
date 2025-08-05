import React, { useState } from 'react';
import { Calendar, User, Tag, Clock, Search, ArrowRight, BookOpen, Heart, Brain, Users } from 'lucide-react';

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: 'All Articles', count: 12 },
    { id: 'education', name: 'Modern Education', count: 4 },
    { id: 'parenting', name: 'Parenting Tips', count: 3 },
    { id: 'technology', name: 'AI & Technology', count: 3 },
    { id: 'school-life', name: 'School Life', count: 2 }
  ];

  const featuredPosts = [
    {
      id: 1,
      title: "Why AI & Coding Are the New Superpowers Every Child Needs",
      excerpt: "Discover how artificial intelligence and coding skills are becoming as essential as reading and writing for your child's future success.",
      author: "Dr. Arjun Patel",
      date: "March 15, 2025",
      readTime: "5 min read",
      category: "technology",
      tags: ["AI", "Coding", "Future Skills", "Education"],
      image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      featured: true
    },
    {
      id: 2,
      title: "The Art of Raising Confident Children: A Parent's Guide",
      excerpt: "Simple, practical strategies to help your child develop unshakeable confidence and resilience in today's challenging world.",
      author: "Ms. Priya Sharma",
      date: "March 12, 2025",
      readTime: "7 min read",
      category: "parenting",
      tags: ["Confidence", "Parenting", "Child Development", "Self-Esteem"],
      image: "https://images.pexels.com/photos/8471979/pexels-photo-8471979.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      featured: true
    }
  ];

  const blogPosts = [
    {
      id: 3,
      title: "Making Math Fun: Creative Ways to Love Numbers",
      excerpt: "Transform your child's relationship with mathematics through games, real-world applications, and joyful learning experiences.",
      author: "Prof. Rajesh Singh",
      date: "March 10, 2025",
      readTime: "4 min read",
      category: "education",
      tags: ["Mathematics", "Learning", "Teaching Methods"],
      image: "https://images.pexels.com/photos/8471888/pexels-photo-8471888.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
    },
    {
      id: 4,
      title: "Screen Time vs. Learning Time: Finding the Perfect Balance",
      excerpt: "Practical guidelines for managing your child's digital consumption while maximizing educational benefits.",
      author: "Dr. Meera Agarwal",
      date: "March 8, 2025",
      readTime: "6 min read",
      category: "parenting",
      tags: ["Screen Time", "Digital Wellness", "Balance"],
      image: "https://images.pexels.com/photos/4144223/pexels-photo-4144223.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
    },
    {
      id: 5,
      title: "The Magic of Project-Based Learning in Action",
      excerpt: "See how our students tackle real-world problems through collaborative projects that spark creativity and critical thinking.",
      author: "Ms. Kavya Sharma",
      date: "March 5, 2025",
      readTime: "5 min read",
      category: "education",
      tags: ["Project Learning", "Collaboration", "Creativity"],
      image: "https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
    },
    {
      id: 6,
      title: "Building Emotional Intelligence: The Hidden Curriculum",
      excerpt: "Why emotional intelligence matters more than ever and how we nurture these crucial life skills in our students.",
      author: "Dr. Meera Agarwal",
      date: "March 3, 2025",
      readTime: "8 min read",
      category: "education",
      tags: ["Emotional Intelligence", "Social Skills", "Character Development"],
      image: "https://images.pexels.com/photos/3755511/pexels-photo-3755511.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
    },
    {
      id: 7,
      title: "Homework Harmony: Making Study Time Stress-Free",
      excerpt: "Transform homework battles into peaceful, productive sessions with these proven strategies from our teachers.",
      author: "Ms. Priya Sharma",
      date: "March 1, 2025",
      readTime: "6 min read",
      category: "parenting",
      tags: ["Homework", "Study Habits", "Stress Management"],
      image: "https://images.pexels.com/photos/4491881/pexels-photo-4491881.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
    },
    {
      id: 8,
      title: "The Future Classroom: How Technology Enhances Learning",
      excerpt: "Explore how we blend traditional teaching wisdom with cutting-edge technology to create engaging learning experiences.",
      author: "Prof. Rajesh Singh",
      date: "February 28, 2025",
      readTime: "7 min read",
      category: "technology",
      tags: ["EdTech", "Innovation", "Classroom Technology"],
      image: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
    },
    {
      id: 9,
      title: "Celebrating Diversity: Our Multicultural Learning Environment",
      excerpt: "How our diverse school community enriches learning and prepares students for a global future.",
      author: "Dr. Meera Agarwal",
      date: "February 25, 2025",
      readTime: "5 min read",
      category: "school-life",
      tags: ["Diversity", "Culture", "Global Citizenship"],
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
    },
    {
      id: 10,
      title: "From Robots to Apps: Student Innovation Showcase",
      excerpt: "Meet the young innovators creating amazing projects in our AI and Coding labs, from helpful apps to creative robots.",
      author: "Dr. Arjun Patel",
      date: "February 22, 2025",
      readTime: "6 min read",
      category: "technology",
      tags: ["Student Projects", "Innovation", "Robotics"],
      image: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
    },
    {
      id: 11,
      title: "Sports and Character: Lessons Beyond the Field",
      excerpt: "How our sports programs teach invaluable life lessons about teamwork, perseverance, and gracious competition.",
      author: "Coach Michael Thompson",
      date: "February 20, 2025",
      readTime: "4 min read",
      category: "school-life",
      tags: ["Sports", "Character Building", "Teamwork"],
      image: "https://images.pexels.com/photos/262524/pexels-photo-262524.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
    },
    {
      id: 12,
      title: "Preparing for Tomorrow: Career Guidance in the AI Age",
      excerpt: "How we help students navigate career choices in a rapidly evolving job market dominated by AI and technology.",
      author: "Ms. Kavya Sharma",
      date: "February 18, 2025",
      readTime: "8 min read",
      category: "education",
      tags: ["Career Guidance", "Future Jobs", "AI Impact"],
      image: "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
    }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'education': return BookOpen;
      case 'parenting': return Heart;
      case 'technology': return Brain;
      case 'school-life': return Users;
      default: return BookOpen;
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'education': return 'from-blue-500 to-blue-600';
      case 'parenting': return 'from-pink-500 to-rose-500';
      case 'technology': return 'from-purple-500 to-purple-600';
      case 'school-life': return 'from-green-500 to-green-600';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  return (
    <div className="pt-8">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              Stories & Insights
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Discover valuable insights, parenting tips, and educational wisdom from our 
              passionate educators and child development experts.
            </p>
          </div>

          {/* Search and Filter */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <div className="flex flex-col lg:flex-row gap-6">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="text"
                    placeholder="Search articles, topics, or tags..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => {
              const IconComponent = getCategoryIcon(category.id);
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                    selectedCategory === category.id
                      ? `bg-gradient-to-r ${getCategoryColor(category.id)} text-white shadow-lg`
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <IconComponent className="h-4 w-4 mr-2" />
                  {category.name}
                  <span className={`ml-2 text-xs px-2 py-1 rounded-full ${
                    selectedCategory === category.id ? 'bg-white/20' : 'bg-gray-200'
                  }`}>
                    {category.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Featured Stories
            </h2>
            <p className="text-xl text-gray-600">
              Don't miss these popular articles from our educators
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-white text-xs font-medium bg-gradient-to-r ${getCategoryColor(post.category)}`}>
                      Featured
                    </span>
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center text-sm text-gray-500 mb-4">
                    <User className="h-4 w-4 mr-1" />
                    <span className="mr-4">{post.author}</span>
                    <Calendar className="h-4 w-4 mr-1" />
                    <span className="mr-4">{post.date}</span>
                    <Clock className="h-4 w-4 mr-1" />
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 mb-3 leading-tight">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {post.excerpt}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {post.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <button className="inline-flex items-center text-blue-600 font-medium hover:text-blue-800 transition-colors duration-300">
                    Read Full Article
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Latest Articles
            </h2>
            <p className="text-xl text-gray-600">
              Fresh insights and practical wisdom for parents and educators
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="bg-gradient-to-br from-gray-50 to-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-white text-xs font-medium bg-gradient-to-r ${getCategoryColor(post.category)}`}>
                      {categories.find(cat => cat.id === post.category)?.name || 'Article'}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <User className="h-3 w-3 mr-1" />
                    <span className="mr-3">{post.author}</span>
                    <Calendar className="h-3 w-3 mr-1" />
                    <span className="mr-3">{post.date}</span>
                    <Clock className="h-3 w-3 mr-1" />
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3 leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {post.excerpt}
                  </p>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {post.tags.slice(0, 2).map((tag, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs"
                      >
                        #{tag}
                      </span>
                    ))}
                    {post.tags.length > 2 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
                        +{post.tags.length - 2} more
                      </span>
                    )}
                  </div>
                  <button className="inline-flex items-center text-blue-600 font-medium text-sm hover:text-blue-800 transition-colors duration-300">
                    Read More
                    <ArrowRight className="ml-1 h-3 w-3" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-16">
              <div className="bg-gray-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Search className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No articles found</h3>
              <p className="text-gray-600">Try adjusting your search or category filter.</p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Stay Connected with Us
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Get the latest educational insights, parenting tips, and school updates 
            delivered straight to your inbox every week.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-6 py-4 rounded-full text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-white focus:outline-none"
            />
            <button className="bg-white text-blue-600 px-8 py-4 rounded-full font-medium hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
              Subscribe
            </button>
          </div>
          <p className="text-blue-200 text-sm mt-4">
            Join 500+ parents who love our weekly newsletter. Unsubscribe anytime.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Blog;