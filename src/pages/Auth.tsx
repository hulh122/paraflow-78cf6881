import { useState } from 'react';
import { Link } from 'react-router-dom';

type AuthMode = 'login' | 'register';

function Auth() {
  const [mode, setMode] = useState<AuthMode>('login');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    rememberMe: false
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log('Form submitted:', mode, formData);
  };

  return (
    <div className="w-[1440px] min-h-[900px] font-[-apple-system,BlinkMacSystemFont,'Segoe UI'] bg-white flex items-center justify-center p-6" style={{ lineHeight: 1.4 }}>
      <div className="w-full max-w-112">
        {/* Logo and Brand Section */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center w-16 h-16 bg-[#314158] rounded-md mx-auto mb-4">
            <i className="fas fa-user-shield text-2xl text-white"></i>
          </div>
          <h1 className="text-3xl font-medium text-[#1e2939]">AuthFlow</h1>
          <p className="mt-2 text-gray-500">安全便捷的身份认证平台</p>
        </div>

        {/* Auth Form Container */}
        <div className="bg-white border border-gray-200 rounded-md p-6">
          {/* Tab Switcher */}
          <div className="flex bg-gray-50 rounded-md p-1 mb-6">
            <button
              onClick={() => setMode('login')}
              className={`flex-1 text-sm font-medium py-2 px-4 rounded-sm transition-colors ${
                mode === 'login'
                  ? 'bg-[#314158] text-white'
                  : 'text-gray-500'
              }`}
            >
              登录
            </button>
            <button
              onClick={() => setMode('register')}
              className={`flex-1 text-sm font-medium py-2 px-4 rounded-sm transition-colors ${
                mode === 'register'
                  ? 'bg-[#314158] text-white'
                  : 'text-gray-500'
              }`}
            >
              注册
            </button>
          </div>

          {/* Auth Form */}
          <div className="auth-form-transition">
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-sm text-[#1e2939] mb-2">
                  邮箱/手机号
                </label>
                <input
                  type="text"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="请输入邮箱或手机号"
                  className="w-full p-3 text-sm bg-gray-50 border border-gray-200 rounded-md"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm text-[#1e2939] mb-2">
                  密码
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="请输入密码"
                  className="w-full p-3 text-sm bg-gray-50 border border-gray-200 rounded-md"
                  required
                />
              </div>

              {mode === 'register' && (
                <div className="mb-4">
                  <label className="block text-sm text-[#1e2939] mb-2">
                    确认密码
                  </label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    placeholder="请再次输入密码"
                    className="w-full p-3 text-sm bg-gray-50 border border-gray-200 rounded-md"
                    required
                  />
                </div>
              )}

              <div className="text-sm flex justify-between items-center mb-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleInputChange}
                    className="w-4 h-4 rounded-sm border-gray-200 text-[#314158]"
                  />
                  <span className="ml-2 text-gray-600">
                    {mode === 'login' ? '记住我' : '同意服务条款'}
                  </span>
                </label>
                {mode === 'login' && (
                  <a href="#" className="text-[#314158] hover:underline">
                    忘记密码？
                  </a>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3 text-sm font-medium text-white bg-[#314158] rounded-md hover:bg-[#2a3a52] transition-colors"
              >
                {mode === 'login' ? '登录' : '注册'}
              </button>
            </form>
          </div>

          {/* Third-party Login Options */}
          <div className="flex items-center mt-6 mb-6">
            <div className="flex-1 border-b border-gray-200"></div>
            <span className="px-4 text-sm text-gray-400">或使用以下方式登录</span>
            <div className="flex-1 border-b border-gray-200"></div>
          </div>

          <div>
            <button className="w-full flex items-center justify-center mb-3 py-3 text-sm font-medium text-[#1e2939] bg-white border border-gray-200 rounded-md hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-center w-5 h-5 mr-3">
                <i className="fab fa-google text-red-500"></i>
              </div>
              <span>使用 Google 账户登录</span>
            </button>

            <button className="w-full flex items-center justify-center py-3 text-sm font-medium text-[#1e2939] bg-white border border-gray-200 rounded-md hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-center w-5 h-5 mr-3">
                <i className="fab fa-microsoft text-blue-500"></i>
              </div>
              <span>使用 Microsoft 账户登录</span>
            </button>
          </div>
        </div>

        {/* Terms and Privacy Links */}
        <div className="text-center mt-6">
          <p className="text-xs text-gray-400">
            <span>登录或注册即表示您同意我们的</span>
            <a href="#" className="text-[#314158] hover:underline">服务条款</a>
            <span>和</span>
            <a href="#" className="text-[#314158] hover:underline">隐私政策</a>
          </p>
        </div>

        {/* Navigation Back to App */}
        <div className="text-center mt-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-[#314158]"
          >
            <i className="fas fa-arrow-left text-xs"></i>
            返回应用
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Auth;