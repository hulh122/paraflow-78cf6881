import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { EmailAccount } from '../types';

const mockAccounts: EmailAccount[] = [
  {
    id: '1',
    name: 'work@company.com',
    email: 'work@company.com',
    provider: 'gmail',
    unreadCount: 5
  },
  {
    id: '2',
    name: 'personal@outlook.com',
    email: 'personal@outlook.com',
    provider: 'outlook',
    unreadCount: 2
  }
];

function Settings() {
  const [activeTab, setActiveTab] = useState('general');
  const [formData, setFormData] = useState({
    tone: 'professional',
    formality: 'medium',
    language: 'zh-cn',
    smartCategorization: true,
    autoReply: true,
    contentOptimization: true,
    importantEmailAlerts: true
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  return (
    <div className="w-[1440px] min-h-[900px] font-[-apple-system,BlinkMacSystemFont,'Segoe UI'] bg-white" style={{ lineHeight: 1.4 }}>
      {/* Header */}
      <header className="flex items-center w-full h-16 px-6 border-b border-gray-200 bg-white">
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2 text-[#1e2939] hover:text-blue-600">
            <div className="flex items-center justify-center w-5 h-5">
              <i className="fas fa-arrow-left text-sm"></i>
            </div>
            <span className="text-sm">返回</span>
          </Link>
        </div>
        <div className="flex-1 text-center">
          <h1 className="text-xl font-medium text-[#1e2939]">邮箱设置</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-8 h-8 bg-gray-300 rounded-full">
            <i className="fas fa-user text-sm text-gray-600"></i>
          </div>
        </div>
      </header>

      <div className="flex w-full">
        {/* Sidebar */}
        <aside className="w-64 shrink-0 border-r border-gray-200 bg-white overflow-y-auto">
          <div className="p-4">
            <nav>
              <a 
                href="#" 
                onClick={(e) => { e.preventDefault(); setActiveTab('general'); }}
                className={`flex items-center gap-3 px-3 py-3 text-sm rounded-md mb-2 ${
                  activeTab === 'general' 
                    ? 'bg-[#314158] text-white' 
                    : 'text-[#1e2939] hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-center w-4 h-4">
                  <i className="fas fa-gear text-sm"></i>
                </div>
                <span>通用设置</span>
              </a>
              <a 
                href="#" 
                onClick={(e) => { e.preventDefault(); setActiveTab('accounts'); }}
                className={`flex items-center gap-3 px-3 py-3 text-sm rounded-md mb-2 ${
                  activeTab === 'accounts' 
                    ? 'bg-[#314158] text-white' 
                    : 'text-[#1e2939] hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-center w-4 h-4">
                  <i className="fas fa-envelope text-sm"></i>
                </div>
                <span>账户管理</span>
              </a>
              <a 
                href="#" 
                onClick={(e) => { e.preventDefault(); setActiveTab('notifications'); }}
                className={`flex items-center gap-3 px-3 py-3 text-sm rounded-md mb-2 ${
                  activeTab === 'notifications' 
                    ? 'bg-[#314158] text-white' 
                    : 'text-[#1e2939] hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-center w-4 h-4">
                  <i className="fas fa-bell text-sm"></i>
                </div>
                <span>通知偏好</span>
              </a>
              <a 
                href="#" 
                onClick={(e) => { e.preventDefault(); setActiveTab('security'); }}
                className={`flex items-center gap-3 px-3 py-3 text-sm rounded-md mb-2 ${
                  activeTab === 'security' 
                    ? 'bg-[#314158] text-white' 
                    : 'text-[#1e2939] hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-center w-4 h-4">
                  <i className="fas fa-shield-halved text-sm"></i>
                </div>
                <span>安全与隐私</span>
              </a>
              <a 
                href="#" 
                onClick={(e) => { e.preventDefault(); setActiveTab('ai'); }}
                className={`flex items-center gap-3 px-3 py-3 text-sm rounded-md ${
                  activeTab === 'ai' 
                    ? 'bg-[#314158] text-white' 
                    : 'text-[#1e2939] hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-center w-4 h-4">
                  <i className="fas fa-robot text-sm"></i>
                </div>
                <span>AI偏好设置</span>
              </a>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 bg-white overflow-y-auto">
          <div className="p-6">
            {activeTab === 'accounts' && (
              <div className="mb-8">
                <h2 className="text-lg font-medium text-[#1e2939] mb-4">账户管理</h2>
                <div className="mb-6">
                  {mockAccounts.map(account => (
                    <div key={account.id} className="border border-gray-200 rounded-md p-4 mb-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className={`flex items-center justify-center w-10 h-10 rounded-full ${
                            account.provider === 'gmail' ? 'bg-red-500' : 'bg-blue-500'
                          }`}>
                            <i className={`${
                              account.provider === 'gmail' ? 'fab fa-google' : 'fab fa-microsoft'
                            } text-sm text-white`}></i>
                          </div>
                          <div>
                            <h3 className="text-sm font-medium text-[#1e2939]">{account.email}</h3>
                            <p className="text-xs text-gray-500">
                              {account.provider === 'gmail' ? 'Gmail' : 'Outlook'} - 已连接
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button className="text-xs px-3 py-1 border border-gray-200 rounded-sm text-[#1e2939]">
                            编辑
                          </button>
                          <button className="text-xs px-3 py-1 border border-gray-200 rounded-sm text-[#1e2939]">
                            修改密码
                          </button>
                          <button className="text-xs px-3 py-1 border border-gray-200 rounded-sm text-red-600">
                            断开连接
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                  <button className="w-full p-4 border-2 border-dashed border-gray-300 rounded-md text-gray-500">
                    <div className="flex items-center justify-center gap-2">
                      <div className="flex items-center justify-center w-5 h-5">
                        <i className="fas fa-plus text-sm"></i>
                      </div>
                      <span className="text-sm font-medium">添加新的邮箱账户</span>
                    </div>
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'ai' && (
              <div className="border-t border-gray-200 pt-8">
                <h2 className="text-lg font-medium text-[#1e2939] mb-4">AI偏好设置</h2>
                <div>
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-[#1e2939] mb-2">默认语气</label>
                    <select 
                      name="tone"
                      value={formData.tone}
                      onChange={handleInputChange}
                      className="w-full p-2 text-sm border border-gray-200 rounded-md bg-gray-50"
                    >
                      <option value="professional">专业</option>
                      <option value="friendly">友好</option>
                      <option value="formal">正式</option>
                      <option value="casual">随和</option>
                    </select>
                  </div>
                  
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-[#1e2939] mb-2">正式程度</label>
                    <select 
                      name="formality"
                      value={formData.formality}
                      onChange={handleInputChange}
                      className="w-full p-2 text-sm border border-gray-200 rounded-md bg-gray-50"
                    >
                      <option value="high">高度正式</option>
                      <option value="medium">中等正式</option>
                      <option value="low">轻松随意</option>
                    </select>
                  </div>
                  
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-[#1e2939] mb-2">语言偏好</label>
                    <select 
                      name="language"
                      value={formData.language}
                      onChange={handleInputChange}
                      className="w-full p-2 text-sm border border-gray-200 rounded-md bg-gray-50"
                    >
                      <option value="zh-cn">中文（简体）</option>
                      <option value="en">English</option>
                      <option value="zh-tw">中文（繁体）</option>
                      <option value="ja">日本語</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-[#1e2939] mb-2">AI助手功能</label>
                    <div>
                      <label className="flex items-center gap-2 mb-3">
                        <input
                          type="checkbox"
                          name="smartCategorization"
                          checked={formData.smartCategorization}
                          onChange={handleInputChange}
                          className="w-4 h-4 rounded-sm border-gray-200 text-[#314158]"
                        />
                        <span className="text-sm text-[#1e2939]">智能邮件分类</span>
                      </label>
                      <label className="flex items-center gap-2 mb-3">
                        <input
                          type="checkbox"
                          name="autoReply"
                          checked={formData.autoReply}
                          onChange={handleInputChange}
                          className="w-4 h-4 rounded-sm border-gray-200 text-[#314158]"
                        />
                        <span className="text-sm text-[#1e2939]">自动回复建议</span>
                      </label>
                      <label className="flex items-center gap-2 mb-3">
                        <input
                          type="checkbox"
                          name="contentOptimization"
                          checked={formData.contentOptimization}
                          onChange={handleInputChange}
                          className="w-4 h-4 rounded-sm border-gray-200 text-[#314158]"
                        />
                        <span className="text-sm text-[#1e2939]">邮件内容优化</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          name="importantEmailAlerts"
                          checked={formData.importantEmailAlerts}
                          onChange={handleInputChange}
                          className="w-4 h-4 rounded-sm border-gray-200 text-[#314158]"
                        />
                        <span className="text-sm text-[#1e2939]">重要邮件提醒</span>
                      </label>
                    </div>
                  </div>
                </div>
                <div className="flex justify-end mt-8">
                  <button className="px-6 py-2 text-sm font-medium text-white bg-[#314158] rounded-md">
                    保存设置
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'general' && (
              <div>
                <h2 className="text-lg font-medium text-[#1e2939] mb-4">通用设置</h2>
                <p className="text-gray-500">通用设置功能开发中...</p>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div>
                <h2 className="text-lg font-medium text-[#1e2939] mb-4">通知偏好</h2>
                <p className="text-gray-500">通知偏好设置功能开发中...</p>
              </div>
            )}

            {activeTab === 'security' && (
              <div>
                <h2 className="text-lg font-medium text-[#1e2939] mb-4">安全与隐私</h2>
                <p className="text-gray-500">安全与隐私设置功能开发中...</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default Settings;