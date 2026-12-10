import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Input, Button, Card, message, Typography } from 'antd';
import { UserOutlined, LockOutlined, ExperimentOutlined } from '@ant-design/icons';
import { authApi } from '@/api/auth';
import { useAuthStore } from '@/stores/auth';

const { Title, Text } = Typography;
const showDemoControls = import.meta.env.DEV || import.meta.env.VITE_SHOW_DEMO === 'true';

export function LoginPage() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const setAuth = useAuthStore((s) => s.setAuth);

  const onFinish = async (values: { username: string; password: string }) => {
    setLoading(true);
    try {
      const res = await authApi.login(values) as any;
      setAuth({
        accessToken: res.accessToken || res.access_token,
        refreshToken: res.refreshToken || res.refresh_token,
        user: res.user,
        permissions: res.permissions || [],
      });
      message.success('登录成功');
      navigate('/');
    } catch {
      message.error('登录失败，请检查用户名和密码');
    } finally {
      setLoading(false);
    }
  };

  // 演示模式：无需后端，直接进入后台预览
  const handleDemoLogin = () => {
    setAuth({
      accessToken: 'demo-token',
      refreshToken: 'demo-refresh-token',
      user: { id: 1, username: 'admin', realName: '演示管理员', avatar: null },
      permissions: [],
      isSuperuser: true,
    });
    message.success('已进入演示模式（不连接数据库，写入操作不可用）');
    navigate('/');
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #0958D9 0%, #4096FF 100%)',
      }}
    >
      <Card
        style={{
          width: 400,
          borderRadius: 12,
          boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
        }}
        styles={{ body: { padding: '40px 32px' } }}
      >
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <Title level={3} style={{ marginBottom: 8, color: '#1677FF' }}>
            锦囊信息
          </Title>
          <Text type="secondary">后台管理系统</Text>
        </div>
        <Form onFinish={onFinish} size="large" autoComplete="off">
          <Form.Item
            name="username"
            rules={[{ required: true, message: '请输入用户名' }]}
          >
            <Input prefix={<UserOutlined />} placeholder="用户名" />
          </Form.Item>
          <Form.Item
            name="password"
            rules={[{ required: true, message: '请输入密码' }]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="密码" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading} block>
              登 录
            </Button>
          </Form.Item>
        </Form>
        {showDemoControls && (
          <div style={{ textAlign: 'center' }}>
            <Button
              type="text"
              icon={<ExperimentOutlined />}
              onClick={handleDemoLogin}
              style={{ color: '#1677FF', marginBottom: 8 }}
            >
              演示模式（无需后端，直接预览）
            </Button>
            <div>
              <Text type="secondary" style={{ fontSize: 12 }}>
                正式账号: admin / Admin123456（需启动后端与 PostgreSQL）
              </Text>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
