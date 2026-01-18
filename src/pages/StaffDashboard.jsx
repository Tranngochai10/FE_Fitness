import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Calendar,
  CheckCircle,
  Bell,
  LogOut,
  UserCheck,
  Clock,
  Menu,
  X,
  Dumbbell,
  UserPlus,
  Package,
  DollarSign,
  Award,
} from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';

const StaffDashboard = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  // Form state for new member
  const [newMember, setNewMember] = useState({
    name: '',
    email: '',
    phone: '',
    package: '',
    ptOption: 'none',
    ptName: '',
  });

  const stats = [
    {
      title: 'Check-in hôm nay',
      value: '87',
      icon: UserCheck,
      color: 'from-orange-500 to-red-500',
    },
    {
      title: 'Đăng ký mới',
      value: '12',
      icon: UserPlus,
      color: 'from-purple-500 to-indigo-500',
    },
    {
      title: 'Hoa hồng tháng',
      value: '15.5M',
      icon: DollarSign,
      color: 'from-green-500 to-emerald-500',
    },
    {
      title: 'Thông báo',
      value: '3',
      icon: Bell,
      color: 'from-cyan-500 to-blue-500',
    },
  ];

  const packages = [
    { id: 1, name: 'Gói Basic', duration: '1 tháng', price: '500,000đ', commission: '50,000đ' },
    { id: 2, name: 'Gói Standard', duration: '3 tháng', price: '1,350,000đ', commission: '135,000đ' },
    { id: 3, name: 'Gói Premium', duration: '6 tháng', price: '2,500,000đ', commission: '250,000đ' },
    { id: 4, name: 'Gói VIP', duration: '12 tháng', price: '4,500,000đ', commission: '450,000đ' },
  ];

  const ptPackages = [
    { id: 1, name: 'PT Basic', sessions: '4 buổi/tháng', price: '1,200,000đ', commission: '120,000đ' },
    { id: 2, name: 'PT Standard', sessions: '8 buổi/tháng', price: '2,200,000đ', commission: '220,000đ' },
    { id: 3, name: 'PT Premium', sessions: '12 buổi/tháng', price: '3,000,000đ', commission: '300,000đ' },
  ];

  const todaySchedule = [
    { id: 1, time: '09:00', member: 'Nguyễn Văn A', activity: 'Đăng ký gói Premium', status: 'completed' },
    { id: 2, time: '10:30', member: 'Trần Thị B', activity: 'Tư vấn PT', status: 'completed' },
    { id: 3, time: '14:00', member: 'Lê Văn C', activity: 'Đăng ký mới', status: 'upcoming' },
    { id: 4, time: '16:00', member: 'Phạm Thị D', activity: 'Gia hạn gói', status: 'upcoming' },
  ];

  const recentRegistrations = [
    { id: 1, name: 'Nguyễn Văn A', package: 'Premium 6 tháng', pt: 'PT Standard', commission: '550,000đ', time: '08:30' },
    { id: 2, name: 'Trần Thị B', package: 'Standard 3 tháng', pt: 'Không', commission: '135,000đ', time: '09:15' },
    { id: 3, name: 'Lê Văn C', package: 'VIP 12 tháng', pt: 'PT Premium', commission: '750,000đ', time: '10:00' },
  ];

  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'register', name: 'Đăng ký thành viên', icon: UserPlus },
    { id: 'packages', name: 'Quản lý gói', icon: Package },
    { id: 'checkin', name: 'Check-in', icon: UserCheck },
    { id: 'schedule', name: 'Lịch làm việc', icon: Calendar },
  ];

  const handleLogout = () => {
    navigate('/login');
  };

  const handleAddMember = (e) => {
    e.preventDefault();
    // Simulate adding member
    console.log('New member:', newMember);
    setNewMember({
      name: '',
      email: '',
      phone: '',
      package: '',
      ptOption: 'none',
      ptName: '',
    });
    alert('Đăng ký thành viên thành công!');
  };

  return (
    <div className="min-h-screen bg-slate-950 flex">
      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 glass-card border-r border-white/10 transform transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600">
                <Dumbbell className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-display font-bold gradient-text">
                  FitGym Pro
                </h1>
                <p className="text-xs text-slate-400">Staff Panel</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                  activeTab === item.id
                    ? 'bg-purple-500/20 text-purple-400'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.name}</span>
              </button>
            ))}
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-white/10">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-all duration-300"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Đăng xuất</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Header */}
        <header className="glass-card border-b border-white/10 sticky top-0 z-30">
          <div className="px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-white/5"
              >
                {sidebarOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
              <div>
                <h2 className="text-2xl font-display font-bold">
                  Chào mừng, Staff
                </h2>
                <p className="text-slate-400 text-sm">
                  Chi nhánh Hà Nội - Ca sáng
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button className="relative p-2 rounded-lg hover:bg-white/5">
                <Bell className="w-6 h-6" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <div className="hidden sm:flex items-center gap-3 px-4 py-2 rounded-xl bg-white/5">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 flex items-center justify-center text-white font-bold">
                  S
                </div>
                <div className="text-sm">
                  <div className="font-semibold">Staff User</div>
                  <div className="text-slate-400">staff@fitgympro.vn</div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-6 space-y-6">
          {activeTab === 'dashboard' && (
            <>
              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                  <Card key={index} hover={false} className="relative overflow-hidden">
                    <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${stat.color} opacity-10 rounded-full blur-2xl`}></div>
                    <div className="relative">
                      <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${stat.color} mb-4`}>
                        <stat.icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-3xl font-display font-bold mb-1">
                        {stat.value}
                      </div>
                      <div className="text-slate-400 text-sm">
                        {stat.title}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Today's Schedule */}
                <Card>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-display font-bold flex items-center gap-2">
                      <Calendar className="w-6 h-6 text-purple-400" />
                      Lịch hôm nay
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {todaySchedule.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                      >
                        <div className="flex-shrink-0">
                          <div className="flex items-center gap-2 text-sm">
                            <Clock className="w-4 h-4 text-purple-400" />
                            <span className="font-semibold">{item.time}</span>
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="font-medium">{item.member}</div>
                          <div className="text-sm text-slate-400">{item.activity}</div>
                        </div>
                        <div>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              item.status === 'completed'
                                ? 'bg-green-500/20 text-green-400'
                                : 'bg-yellow-500/20 text-yellow-400'
                            }`}
                          >
                            {item.status === 'completed' ? 'Hoàn thành' : 'Sắp tới'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Recent Registrations */}
                <Card>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-display font-bold flex items-center gap-2">
                      <UserPlus className="w-6 h-6 text-orange-400" />
                      Đăng ký gần đây
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {recentRegistrations.map((item) => (
                      <div
                        key={item.id}
                        className="p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="font-medium">{item.name}</div>
                          <div className="text-green-400 font-semibold text-sm">
                            +{item.commission}
                          </div>
                        </div>
                        <div className="text-sm text-slate-400">
                          {item.package} {item.pt !== 'Không' && `+ ${item.pt}`}
                        </div>
                        <div className="text-xs text-slate-500 mt-1">{item.time}</div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </>
          )}

          {activeTab === 'register' && (
            <Card className="max-w-4xl mx-auto">
              <h3 className="text-2xl font-display font-bold mb-6 flex items-center gap-2">
                <UserPlus className="w-7 h-7 text-purple-400" />
                Đăng ký thành viên mới
              </h3>

              <form onSubmit={handleAddMember} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input
                    label="Họ và tên"
                    placeholder="Nguyễn Văn A"
                    value={newMember.name}
                    onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
                    required
                  />
                  <Input
                    label="Số điện thoại"
                    type="tel"
                    placeholder="0901234567"
                    value={newMember.phone}
                    onChange={(e) => setNewMember({ ...newMember, phone: e.target.value })}
                    required
                  />
                </div>

                <Input
                  label="Email"
                  type="email"
                  placeholder="example@email.com"
                  value={newMember.email}
                  onChange={(e) => setNewMember({ ...newMember, email: e.target.value })}
                  required
                />

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-3">
                    Chọn gói tập <span className="text-red-400">*</span>
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {packages.map((pkg) => (
                      <div
                        key={pkg.id}
                        onClick={() => setNewMember({ ...newMember, package: pkg.name })}
                        className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                          newMember.package === pkg.name
                            ? 'border-purple-500 bg-purple-500/10'
                            : 'border-white/10 hover:border-white/20'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="font-semibold text-lg">{pkg.name}</div>
                          <Package className="w-5 h-5 text-purple-400" />
                        </div>
                        <div className="text-slate-400 text-sm mb-2">{pkg.duration}</div>
                        <div className="flex items-center justify-between">
                          <div className="text-orange-400 font-bold">{pkg.price}</div>
                          <div className="text-green-400 text-sm">HH: {pkg.commission}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-3">
                    Gói Personal Trainer (Tùy chọn)
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div
                      onClick={() => setNewMember({ ...newMember, ptOption: 'none' })}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        newMember.ptOption === 'none'
                          ? 'border-purple-500 bg-purple-500/10'
                          : 'border-white/10 hover:border-white/20'
                      }`}
                    >
                      <div className="font-semibold mb-1">Không chọn PT</div>
                      <div className="text-slate-400 text-sm">Tập tự do</div>
                    </div>
                    {ptPackages.map((pt) => (
                      <div
                        key={pt.id}
                        onClick={() => setNewMember({ ...newMember, ptOption: pt.name })}
                        className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                          newMember.ptOption === pt.name
                            ? 'border-purple-500 bg-purple-500/10'
                            : 'border-white/10 hover:border-white/20'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="font-semibold">{pt.name}</div>
                          <Award className="w-5 h-5 text-orange-400" />
                        </div>
                        <div className="text-slate-400 text-sm mb-2">{pt.sessions}</div>
                        <div className="flex items-center justify-between">
                          <div className="text-orange-400 font-bold text-sm">{pt.price}</div>
                          <div className="text-green-400 text-xs">HH: {pt.commission}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {newMember.ptOption !== 'none' && (
                    <Input
                      label="Tên PT được chọn"
                      placeholder="Nhập tên PT hoặc để trống để chọn sau"
                      value={newMember.ptName}
                      onChange={(e) => setNewMember({ ...newMember, ptName: e.target.value })}
                    />
                  )}
                </div>

                <div className="flex gap-4 pt-4">
                  <Button type="submit" variant="primary" className="flex-1">
                    Đăng ký thành viên
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setNewMember({
                      name: '',
                      email: '',
                      phone: '',
                      package: '',
                      ptOption: 'none',
                      ptName: '',
                    })}
                  >
                    Xóa form
                  </Button>
                </div>
              </form>
            </Card>
          )}

          {activeTab === 'packages' && (
            <div className="space-y-6">
              <Card>
                <h3 className="text-2xl font-display font-bold mb-6 flex items-center gap-2">
                  <Package className="w-7 h-7 text-purple-400" />
                  Các gói tập
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {packages.map((pkg) => (
                    <div key={pkg.id} className="p-5 rounded-xl bg-white/5 hover:bg-white/10 transition-all">
                      <div className="font-bold text-xl mb-2">{pkg.name}</div>
                      <div className="text-slate-400 mb-3">{pkg.duration}</div>
                      <div className="text-orange-400 font-bold text-2xl mb-2">{pkg.price}</div>
                      <div className="text-green-400 text-sm">Hoa hồng: {pkg.commission}</div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card>
                <h3 className="text-2xl font-display font-bold mb-6 flex items-center gap-2">
                  <Award className="w-7 h-7 text-orange-400" />
                  Gói Personal Trainer
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {ptPackages.map((pt) => (
                    <div key={pt.id} className="p-5 rounded-xl bg-white/5 hover:bg-white/10 transition-all">
                      <div className="font-bold text-xl mb-2">{pt.name}</div>
                      <div className="text-slate-400 mb-3">{pt.sessions}</div>
                      <div className="text-orange-400 font-bold text-2xl mb-2">{pt.price}</div>
                      <div className="text-green-400 text-sm">Hoa hồng: {pt.commission}</div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default StaffDashboard;
