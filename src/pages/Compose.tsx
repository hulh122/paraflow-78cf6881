import { useState } from 'react';
import { Link } from 'react-router-dom';

function Compose() {
  const [emailData, setEmailData] = useState({
    to: '',
    cc: '',
    bcc: '',
    subject: '',
    content: ''
  });
  const [showCc, setShowCc] = useState(false);
  const [showBcc, setShowBcc] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setEmailData(prev => ({ ...prev, [name]: value }));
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
          <h1 className="text-xl font-medium text-[#1e2939]">撰写邮件</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-8 h-8 bg-gray-300 rounded-full">
            <i className="fas fa-user text-sm text-gray-600"></i>
          </div>
        </div>
      </header>

      <div className="flex flex-col w-full">
        {/* Email Form Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <label className="w-16 text-sm text-gray-700">收件人:</label>
              <input
                type="email"
                name="to"
                value={emailData.to}
                onChange={handleInputChange}
                placeholder="请输入收件人邮箱地址"
                className="flex-1 p-2 text-sm border border-gray-200 rounded-md"
              />
              <div className="flex gap-2">
                <button
                  onClick={() => setShowCc(!showCc)}
                  className="text-xs text-blue-600 hover:underline"
                >
                  抄送
                </button>
                <button
                  onClick={() => setShowBcc(!showBcc)}
                  className="text-xs text-blue-600 hover:underline"
                >
                  密送
                </button>
              </div>
            </div>

            {showCc && (
              <div className="flex items-center gap-4">
                <label className="w-16 text-sm text-gray-700">抄送:</label>
                <input
                  type="email"
                  name="cc"
                  value={emailData.cc}
                  onChange={handleInputChange}
                  placeholder="请输入抄送邮箱地址"
                  className="flex-1 p-2 text-sm border border-gray-200 rounded-md"
                />
              </div>
            )}

            {showBcc && (
              <div className="flex items-center gap-4">
                <label className="w-16 text-sm text-gray-700">密送:</label>
                <input
                  type="email"
                  name="bcc"
                  value={emailData.bcc}
                  onChange={handleInputChange}
                  placeholder="请输入密送邮箱地址"
                  className="flex-1 p-2 text-sm border border-gray-200 rounded-md"
                />
              </div>
            )}

            <div className="flex items-center gap-4">
              <label className="w-16 text-sm text-gray-700">主题:</label>
              <input
                type="text"
                name="subject"
                value={emailData.subject}
                onChange={handleInputChange}
                placeholder="请输入邮件主题"
                className="flex-1 p-2 text-sm border border-gray-200 rounded-md"
              />
            </div>
          </div>
        </div>

        {/* Email Content Editor */}
        <div className="flex-1 flex flex-col">
          <div className="p-4 border-b border-gray-200 bg-gray-50">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <button className="px-2 py-1 hover:bg-gray-200 rounded">
                <i className="fas fa-bold"></i>
              </button>
              <button className="px-2 py-1 hover:bg-gray-200 rounded">
                <i className="fas fa-italic"></i>
              </button>
              <button className="px-2 py-1 hover:bg-gray-200 rounded">
                <i className="fas fa-underline"></i>
              </button>
              <div className="w-px h-4 bg-gray-300 mx-2"></div>
              <button className="px-2 py-1 hover:bg-gray-200 rounded">
                <i className="fas fa-list-ul"></i>
              </button>
              <button className="px-2 py-1 hover:bg-gray-200 rounded">
                <i className="fas fa-list-ol"></i>
              </button>
              <div className="w-px h-4 bg-gray-300 mx-2"></div>
              <button className="px-2 py-1 hover:bg-gray-200 rounded">
                <i className="fas fa-paperclip"></i>
              </button>
            </div>
          </div>

          <div className="flex-1 p-6">
            <textarea
              name="content"
              value={emailData.content}
              onChange={handleInputChange}
              placeholder="在此撰写您的邮件内容..."
              className="w-full h-80 p-4 text-sm border border-gray-200 rounded-md resize-none focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* AI Assistant Section */}
          <div className="p-4 bg-gray-50 border-t border-gray-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="flex items-center justify-center w-5 h-5">
                <i className="fas fa-brain text-[#314158]"></i>
              </div>
              <h3 className="text-sm font-medium text-[#1e2939]">AI 智能助手</h3>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 text-sm text-white bg-[#314158] rounded-md hover:bg-[#2a3a52]">
                AI一键撰写
              </button>
              <button className="px-4 py-2 text-sm text-[#314158] bg-white border border-[#314158] rounded-md hover:bg-gray-50">
                优化建议
              </button>
              <button className="px-4 py-2 text-sm text-[#314158] bg-white border border-[#314158] rounded-md hover:bg-gray-50">
                语法检查
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="p-4 border-t border-gray-200 bg-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-md">
                  <i className="fas fa-paperclip text-sm"></i>
                  <span>添加附件</span>
                </button>
              </div>
              <div className="flex items-center gap-2">
                <button className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-md">
                  存草稿
                </button>
                <button className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-md">
                  取消
                </button>
                <button className="px-6 py-2 text-sm font-medium text-white bg-[#314158] rounded-md hover:bg-[#2a3a52]">
                  发送
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Compose;