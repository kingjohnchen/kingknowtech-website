import { useState, useMemo } from 'react';
import { Outlet, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { Layout, Menu, Avatar, Dropdown, theme } from 'antd';
import {
  DashboardOutlined,
  UserOutlined,
  TeamOutlined,
  SafetyOutlined,
  AppstoreOutlined,
  FileTextOutlined,
  ShopOutlined,
  CameraOutlined,
  BarChartOutlined,
  SettingOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  LogoutOutlined,
} from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { useAuthStore } from '@/stores/auth';

const { Header, Sider, Content } = Layout;

type MenuItem = Required<MenuProps>['items'][number];

// 菜单项与权限码映射
interface MenuConfig {
  key: string;
  icon: React.ReactNode;
  label: string;
  permission?: string;
  superuserOnly?: boolean;
  children?: MenuConfig[];
}

const menuConfig: MenuConfig[] = [
  { key: '/', icon: <DashboardOutlined />, label: '仪表盘', permission: 'dashboard:view' },
  {
    key: 'system',
    icon: <SettingOutlined />,
    label: '系统管理',
    children: [
      { key: '/users', icon: <UserOutlined />, label: '用户管理', permission: 'user:list' },
      { key: '/roles', icon: <TeamOutlined />, label: '角色管理', permission: 'role:list' },
      { key: '/permissions', icon: <SafetyOutlined />, label: '权限管理', permission: 'role:list' },
    ],
  },
  {
    key: 'content',
    icon: <FileTextOutlined />,
    label: '内容管理',
    children: [
      { key: '/products', icon: <AppstoreOutlined />, label: '产品管理', permission: 'product:list' },
      { key: '/news', icon: <FileTextOutlined />, label: '新闻管理', permission: 'news:list' },
      { key: '/banners', icon: <CameraOutlined />, label: 'Banner管理', permission: 'banner:list' },
      { key: '/cases', icon: <TeamOutlined />, label: '案例管理', permission: 'case:list' },
    ],
  },
  {
    key: 'business',
    icon: <ShopOutlined />,
    label: '业务管理',
    children: [
      { key: '/stores', icon: <ShopOutlined />, label: '网点管理', permission: 'store:list' },
      { key: '/franchise', icon: <TeamOutlined />, label: '合作申请', permission: 'franchise:list' },
      { key: '/recruitment', icon: <TeamOutlined />, label: '招聘管理', permission: 'recruitment:list' },
    ],
  },
  { key: '/logs', icon: <BarChartOutlined />, label: '操作日志', permission: 'log:list' },
];

function filterMenuByPermissions(
  items: MenuConfig[],
  permissions: string[],
  isSuperuser: boolean,
): MenuItem[] {
  if (isSuperuser) {
    // superuser 看到所有菜单，转换为 antd MenuItem 格式
    return items.map((item) => {
      if (item.children) {
        return {
          key: item.key,
          icon: item.icon,
          label: item.label,
          children: item.children.map((child) => ({
            key: child.key,
            icon: child.icon,
            label: child.label,
          })),
        };
      }
      return { key: item.key, icon: item.icon, label: item.label };
    });
  }

  const permSet = new Set(permissions);
  const result: MenuItem[] = [];

  for (const item of items) {
    if (item.children) {
      // 父菜单：过滤子菜单，若全部无权限则隐藏整个父菜单
      const visibleChildren = item.children.filter(
        (child) => !child.permission || permSet.has(child.permission),
      );
      if (visibleChildren.length > 0) {
        result.push({
          key: item.key,
          icon: item.icon,
          label: item.label,
          children: visibleChildren.map((child) => ({
            key: child.key,
            icon: child.icon,
            label: child.label,
          })),
        });
      }
    } else {
      // 顶级菜单项
      if (!item.permission || permSet.has(item.permission)) {
        result.push({ key: item.key, icon: item.icon, label: item.label });
      }
    }
  }

  return result;
}

export function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout, permissions, isSuperuser } = useAuthStore();
  const { token: themeToken } = theme.useToken();

  if (!useAuthStore.getState().accessToken) {
    return <Navigate to="/login" replace />;
  }

  const filteredMenuItems = useMemo(
    () => filterMenuByPermissions(menuConfig, permissions, isSuperuser),
    [permissions, isSuperuser],
  );

  const handleMenuClick: MenuProps['onClick'] = ({ key }) => {
    navigate(key);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const userMenuItems: MenuProps['items'] = [
    { key: 'profile', icon: <UserOutlined />, label: '个人信息' },
    { type: 'divider' },
    { key: 'logout', icon: <LogoutOutlined />, label: '退出登录', danger: true },
  ];

  const handleUserMenu: MenuProps['onClick'] = ({ key }) => {
    if (key === 'logout') handleLogout();
  };

  const selectedKey = location.pathname;
  const openKey = filteredMenuItems.find(
    (item) => 'children' in (item || {}) && (item as any).children?.some((c: any) => c.key === selectedKey),
  )?.key as string;

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        width={220}
        style={{
          overflow: 'auto',
          height: '100vh',
          position: 'fixed',
          left: 0,
          top: 0,
          bottom: 0,
          background: '#fff',
          borderRight: '1px solid #f0f0f0',
        }}
      >
        <div
          style={{
            height: 64,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderBottom: '1px solid #f0f0f0',
          }}
        >
          <h1
            style={{
              fontSize: collapsed ? 16 : 20,
              fontWeight: 700,
              color: themeToken.colorPrimary,
              margin: 0,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
            }}
          >
            {collapsed ? '锦囊' : '锦囊信息管理'}
          </h1>
        </div>
        <Menu
          mode="inline"
          selectedKeys={[selectedKey]}
          defaultOpenKeys={openKey ? [openKey] : []}
          items={filteredMenuItems}
          onClick={handleMenuClick}
          style={{ borderRight: 0 }}
        />
      </Sider>
      <Layout style={{ marginLeft: collapsed ? 80 : 220, transition: 'margin-left 0.2s' }}>
        <Header
          style={{
            padding: '0 24px',
            background: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid #f0f0f0',
            position: 'sticky',
            top: 0,
            zIndex: 100,
            boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
          }}
        >
          <div
            style={{ cursor: 'pointer', fontSize: 18 }}
            onClick={() => setCollapsed(!collapsed)}
          >
            {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          </div>
          <Dropdown menu={{ items: userMenuItems, onClick: handleUserMenu }} placement="bottomRight">
            <div style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Avatar icon={<UserOutlined />} style={{ backgroundColor: themeToken.colorPrimary }} />
              <span>{user?.realName || '管理员'}</span>
            </div>
          </Dropdown>
        </Header>
        <Content style={{ margin: 24, minHeight: 280 }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}
