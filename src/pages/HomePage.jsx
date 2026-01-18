import React from 'react';
import { Link } from 'react-router-dom';
import { Dumbbell, Users, Award, Clock, MapPin, Phone, ArrowRight } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';

const HomePage = () => {
  const branches = [
    {
      id: 1,
      name: 'FitGym Hà Nội',
      address: '123 Đường ABC, Quận Cầu Giấy, Hà Nội',
      phone: '024 xxxx xxxx',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
    },
    {
      id: 2,
      name: 'FitGym Hồ Chí Minh',
      address: '456 Đường XYZ, Quận 1, TP.HCM',
      phone: '028 xxxx xxxx',
      image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80',
    },
    {
      id: 3,
      name: 'FitGym Đà Nẵng',
      address: '789 Đường DEF, Quận Hải Châu, Đà Nẵng',
      phone: '0236 xxxx xxxx',
      image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&q=80',
    },
  ];

  const features = [
    {
      icon: Dumbbell,
      title: 'Thiết bị hiện đại',
      description: 'Trang thiết bị gym cao cấp, nhập khẩu từ Mỹ và châu Âu',
    },
    {
      icon: Users,
      title: 'HLV chuyên nghiệp',
      description: 'Đội ngũ huấn luyện viên giàu kinh nghiệm, tận tâm',
    },
    {
      icon: Clock,
      title: 'Mở cửa 24/7',
      description: 'Linh hoạt thời gian tập luyện phù hợp với lịch trình của bạn',
    },
    {
      icon: Award,
      title: 'Chất lượng đảm bảo',
      description: 'Cam kết mang đến trải nghiệm tập luyện tốt nhất',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-[#0a0a0a]">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80')] bg-cover bg-center opacity-40"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent"></div>
        </div>

        {/* Floating Elements - Updated Colors */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#77ff33]/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#77ff33]/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          <h1 className="text-5xl md:text-8xl font-display font-black mb-6 animate-slide-up uppercase tracking-tighter leading-none">
            <span className="text-[#77ff33]">Build Unstoppable</span>
            <br />
            <span className="text-white">Momentum</span>
          </h1>
          <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto animate-slide-up uppercase tracking-widest font-medium" style={{ animationDelay: '0.2s' }}>
            Elite Gym System - The Forge for Champions
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <Button variant="primary" icon={ArrowRight}>
              Join The Elite
            </Button>
            <Button variant="outline">
              Locations
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-[#77ff33] rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 uppercase">
              <span className="text-[#77ff33]">Why Choose</span> Elite Gym?
            </h2>
            <p className="text-slate-400 text-lg uppercase tracking-wider">
              We define the standard of fitness
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="text-center group hover:bg-[#77ff33]/5 transition-colors">
                <div className="inline-flex p-4 rounded-2xl bg-[#77ff33]/10 mb-4 group-hover:bg-[#77ff33] transition-colors duration-300">
                  <feature.icon className="w-8 h-8 text-[#77ff33] group-hover:text-black transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-display font-bold mb-2 uppercase">
                  {feature.title}
                </h3>
                <p className="text-slate-400">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Branches Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0f140a]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 uppercase">
              <span className="text-[#77ff33]">Our</span> Strongholds
            </h2>
            <p className="text-slate-400 text-lg uppercase tracking-wider">
              Nationwide locations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {branches.map((branch) => (
              <Card key={branch.id} className="overflow-hidden p-0 border-[#2e4b20]">
                <div className="relative h-48 overflow-hidden grayscale group hover:grayscale-0 transition-all duration-500">
                  <img
                    src={branch.image}
                    alt={branch.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent"></div>
                  <div className="absolute inset-0 bg-[#77ff33]/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-display font-bold mb-4 text-white uppercase">
                    {branch.name}
                  </h3>
                  <div className="space-y-2 text-slate-300">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-5 h-5 text-[#77ff33] flex-shrink-0 mt-0.5" />
                      <span>{branch.address}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-5 h-5 text-[#77ff33]" />
                      <span>{branch.phone}</span>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full mt-6 border-[#77ff33]/30 text-[#77ff33] hover:bg-[#77ff33] hover:text-black hover:border-[#77ff33]">
                    View Details
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Card className="text-center bg-[#16240f] border-[#77ff33]/30">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 uppercase">
              Ready to Forge Your Legacy?
            </h2>
            <p className="text-slate-300 text-lg mb-8 uppercase tracking-wide">
              Join today and get exclusive access to The Forge
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary" icon={ArrowRight}>
                Become A Member
              </Button>
              <Link to="/login">
                <Button variant="secondary">
                  Access Portal
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
