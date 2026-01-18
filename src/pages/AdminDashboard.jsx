import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  MapPin,
  Dumbbell,
  Settings,
  LogOut,
  TrendingUp,
  UserPlus,
  Building2,
  Activity,
  Menu,
  X,
} from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  const stats = [
    {
      title: 'Tổng thành viên',
      value: '2,543',
      change: '+12.5%',
      icon: Users,
      color: 'from-orange-500 to-red-500',
    },
    {
      title: 'Chi nhánh',
      value: '12',
      change: '+2',
      icon: Building2,
      color: 'from-purple-500 to-indigo-500',
    },
    {
      title: 'Nhân viên',
      value: '156',
      change: '+8',
      icon: UserPlus,
      color: 'from-cyan-500 to-blue-500',
    },
    {
      title: 'Hoạt động hôm nay',
      value: '1,234',
      change: '+5.2%',
      icon: Activity,
      color: 'from-green-500 to-emerald-500',
    },
  ];

  const recentMembers = [
    { id: 1, name: 'Nguyễn Văn A', email: 'nguyenvana@email.com', branch: 'Hà Nội', status: 'active' },
    { id: 2, name: 'Trần Thị B', email: 'tranthib@email.com', branch: 'HCM', status: 'active' },
    { id: 3, name: 'Lê Văn C', email: 'levanc@email.com', branch: 'Đà Nẵng', status: 'pending' },
    { id: 4, name: 'Phạm Thị D', email: 'phamthid@email.com', branch: 'Hà Nội', status: 'active' },
  ];

  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'members', name: 'Thành viên', icon: Users },
    { id: 'branches', name: 'Chi nhánh', icon: MapPin },
    { id: 'equipment', name: 'Thiết bị', icon: Dumbbell },
    { id: 'settings', name: 'Cài đặt', icon: Settings },
  ];

  const handleLogout = () => {
    navigate('/login');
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
              <div className="p-2 rounded-xl bg-gradient-to-r from-orange-500 to-red-500">
                <Dumbbell className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-display font-bold gradient-text">
                  FitGym Pro
                </h1>
                <p className="text-xs text-slate-400">Admin Panel</p>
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
                    ? 'bg-orange-500/20 text-orange-400'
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
                  Chào mừng, Admin
                </h2>
                <p className="text-slate-400 text-sm">
                  Quản lý hệ thống FitGym Pro
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-3 px-4 py-2 rounded-xl bg-white/5">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center text-white font-bold">
                  A
                </div>
                <div className="text-sm">
                  <div className="font-semibold">Admin User</div>
                  <div className="text-slate-400">admin@fitgympro.vn</div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-6 space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} hover={false} className="relative overflow-hidden">
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${stat.color} opacity-10 rounded-full blur-2xl`}></div>
                <div className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${stat.color}`}>
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-green-400 text-sm font-semibold flex items-center gap-1">
                      <TrendingUp className="w-4 h-4" />
                      {stat.change}
                    </span>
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

          {/* Recent Members Table */}
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-display font-bold">
                Thành viên mới nhất
              </h3>
              <Button variant="outline" className="text-sm">
                Xem tất cả
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-3 px-4 text-slate-400 font-semibold">
                      Tên
                    </th>
                    <th className="text-left py-3 px-4 text-slate-400 font-semibold">
                      Email
                    </th>
                    <th className="text-left py-3 px-4 text-slate-400 font-semibold">
                      Chi nhánh
                    </th>
                    <th className="text-left py-3 px-4 text-slate-400 font-semibold">
                      Trạng thái
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {recentMembers.map((member) => (
                    <tr
                      key={member.id}
                      className="border-b border-white/5 hover:bg-white/5 transition-colors"
                    >
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center text-white font-bold">
                            {member.name.charAt(0)}
                          </div>
                          <span className="font-medium">{member.name}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-slate-400">
                        {member.email}
                      </td>
                      <td className="py-4 px-4 text-slate-400">
                        {member.branch}
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            member.status === 'active'
                              ? 'bg-green-500/20 text-green-400'
                              : 'bg-yellow-500/20 text-yellow-400'
                          }`}
                        >
                          {member.status === 'active' ? 'Hoạt động' : 'Chờ duyệt'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="text-center cursor-pointer hover:scale-105 transition-transform">
              <div className="inline-flex p-4 rounded-2xl bg-gradient-to-r from-orange-500/20 to-red-500/20 mb-4">
                <UserPlus className="w-8 h-8 text-orange-400" />
              </div>
              <h3 className="text-lg font-display font-semibold mb-2">
                Thêm thành viên
              </h3>
              <p className="text-slate-400 text-sm">
                Đăng ký thành viên mới
              </p>
            </Card>

            <Card className="text-center cursor-pointer hover:scale-105 transition-transform">
              <div className="inline-flex p-4 rounded-2xl bg-gradient-to-r from-purple-500/20 to-indigo-500/20 mb-4">
                <Building2 className="w-8 h-8 text-purple-400" />
              </div>
              <h3 className="text-lg font-display font-semibold mb-2">
                Quản lý chi nhánh
              </h3>
              <p className="text-slate-400 text-sm">
                Xem và chỉnh sửa chi nhánh
              </p>
            </Card>

            <Card className="text-center cursor-pointer hover:scale-105 transition-transform">
              <div className="inline-flex p-4 rounded-2xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 mb-4">
                <Dumbbell className="w-8 h-8 text-cyan-400" />
              </div>
              <h3 className="text-lg font-display font-semibold mb-2">
                Quản lý thiết bị
              </h3>
              <p className="text-slate-400 text-sm">
                Theo dõi tình trạng thiết bị
              </p>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
