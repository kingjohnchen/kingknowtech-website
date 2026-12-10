import { useState, useEffect } from 'react';
import { Card, Col, Row, Statistic, Spin, Empty } from 'antd';
import {
  ShopOutlined,
  FileTextOutlined,
  CodeOutlined,
  TeamOutlined,
} from '@ant-design/icons';

interface DashboardStats {
  products: number;
  news: number;
  stores: number;
  franchise: number;
}

interface ActivityItem {
  icon: string;
  label: string;
  title: string;
  time: string;
}

export function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({ products: 0, news: 0, stores: 0, franchise: 0 });
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [actLoading, setActLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const token = localStorage.getItem('token') || '';
        const authHeaders: Record<string, string> = token ? { Authorization: `Bearer ${token}` } : {};
        const [prodRes, newsRes, storesRes, franchiseRes] = await Promise.all([
          fetch('/api/v1/products?page=1&page_size=1'),
          fetch('/api/v1/news?page=1&page_size=1'),
          fetch('/api/v1/stores?page=1&page_size=1'),
          fetch('/api/v1/franchise-applications?page=1&page_size=1', { headers: authHeaders }),
        ]);
        const prodData = await prodRes.json().catch(() => ({ total: 0 }));
        const newsData = await newsRes.json().catch(() => ({ total: 0 }));
        const storesData = await storesRes.json().catch(() => ({ total: 0 }));
        const franchiseData = await franchiseRes.json().catch(() => ({ total: 0 }));
        setStats({
          products: prodData.total ?? 0,
          news: newsData.total ?? 0,
          stores: storesData.total ?? 0,
          franchise: franchiseData.total ?? 0,
        });
      } catch {
        // keep defaults
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, []);

  useEffect(() => {
    async function fetchActivities() {
      try {
        const [newsRes, prodRes] = await Promise.all([
          fetch('/api/v1/news?page=1&page_size=3'),
          fetch('/api/v1/products?page=1&page_size=2'),
        ]);
        const items: ActivityItem[] = [];
        if (newsRes.ok) {
          const newsData = await newsRes.json().catch(() => ({ items: [] }));
          for (const n of (newsData.items || [])) {
            items.push({
              icon: '📰',
              label: '发布新闻',
              title: n.title_zh || n.title || '未知新闻',
              time: n.created_at || '',
            });
          }
        }
        if (prodRes.ok) {
          const prodData = await prodRes.json().catch(() => ({ items: [] }));
          for (const p of (prodData.items || [])) {
            items.push({
              icon: '🔧',
              label: '更新服务',
              title: p.name_zh || p.name || '未知服务',
              time: p.created_at || '',
            });
          }
        }
        setActivities(items);
      } catch {
        setActivities([]);
      } finally {
        setActLoading(false);
      }
    }
    fetchActivities();
  }, []);

  return (
    <div>
      <Spin spinning={loading}>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="服务总数"
                value={stats.products}
                prefix={<CodeOutlined />}
                suffix="款"
                valueStyle={{ color: '#1677FF' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="新闻文章"
                value={stats.news}
                prefix={<FileTextOutlined />}
                suffix="篇"
                valueStyle={{ color: '#1677FF' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="服务网点"
                value={stats.stores}
                prefix={<ShopOutlined />}
                suffix="个"
                valueStyle={{ color: '#1677FF' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="合作申请"
                value={stats.franchise}
                prefix={<TeamOutlined />}
                suffix="条"
                valueStyle={{ color: '#1677FF' }}
              />
            </Card>
          </Col>
        </Row>
      </Spin>
      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col xs={24} lg={16}>
          <Card title="近期动态">
            <Spin spinning={actLoading}>
              {activities.length > 0 ? (
                <div style={{ lineHeight: 2.5 }}>
                  {activities.map((a, i) => (
                    <p key={i}>{a.icon} {a.label} — {a.title}{a.time ? ` — ${a.time}` : ''}</p>
                  ))}
                </div>
              ) : (
                !actLoading && <Empty description="暂无近期动态" image={Empty.PRESENTED_IMAGE_SIMPLE} />
              )}
            </Spin>
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="快捷操作">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <a href="/admin/products">🔧 添加新服务</a>
              <a href="/admin/news">📰 发布新闻</a>
              <a href="/admin/stores">🏪 添加网点</a>
              <a href="/admin/franchise">📋 审核合作申请</a>
              <a href="/admin/users">👤 管理用户</a>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
