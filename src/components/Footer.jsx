import React from 'react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900/50 border-t border-white/10 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-display font-bold gradient-text mb-4">
              FitGym Pro
            </h3>
            <p className="text-slate-400 mb-4">
              Hệ thống phòng gym hàng đầu Việt Nam với nhiều chi nhánh trên toàn quốc.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-lg bg-white/5 hover:bg-orange-500/20 hover:text-orange-400 transition-all duration-300">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-white/5 hover:bg-orange-500/20 hover:text-orange-400 transition-all duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-white/5 hover:bg-orange-500/20 hover:text-orange-400 transition-all duration-300">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-display font-semibold mb-4">Liên kết nhanh</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-slate-400 hover:text-orange-400 transition-colors">
                  Về chúng tôi
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-orange-400 transition-colors">
                  Chi nhánh
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-orange-400 transition-colors">
                  Dịch vụ
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-orange-400 transition-colors">
                  Liên hệ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-display font-semibold mb-4">Liên hệ</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-slate-400">
                <Phone className="w-4 h-4 text-orange-400" />
                <span>1900 xxxx</span>
              </li>
              <li className="flex items-center gap-2 text-slate-400">
                <Mail className="w-4 h-4 text-orange-400" />
                <span>info@fitgympro.vn</span>
              </li>
              <li className="flex items-center gap-2 text-slate-400">
                <MapPin className="w-4 h-4 text-orange-400" />
                <span>Hà Nội, Việt Nam</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-center text-slate-400">
          <p>&copy; 2026 FitGym Pro. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
