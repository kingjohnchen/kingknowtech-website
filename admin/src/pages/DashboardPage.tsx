import { Card, Col, Row, Statistic } from 'antd';
import {
  ShopOutlined,
  CoffeeOutlined,
  FileTextOutlined,
  TeamOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
} from '@ant-design/icons';

export function DashboardPage() {
  return (
    <div>
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="全国门店"
              value={200}
              prefix={<ShopOutlined />}
              suffix="家"
              valueStyle={{ color: '#6B4226' }}
            />
            <div style={{ marginTop: 8, fontSize: 12, color: '#999' }}>
              较上月 <span style={{ color: '#52c41a' }}><ArrowUpOutlined /> +5</span>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="产品总数"
              value={48}
              prefix={<CoffeeOutlined />}
              suffix="款"
              valueStyle={{ color: '#6B4226' }}
            />
            <div style={{ marginTop: 8, fontSize: 12, color: '#999' }}>
              较上月 <span style={{ color: '#52c41a' }}><ArrowUpOutlined /> +3</span>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="新闻文章"
              value={156}
              prefix={<FileTextOutlined />}
              suffix="篇"
              valueStyle={{ color: '#6B4226' }}
            />
            <div style={{ marginTop: 8, fontSize: 12, color: '#999' }}>
              较上月 <span style={{ color: '#52c41a' }}><ArrowUpOutlined /> +12</span>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="加盟申请"
              value={23}
              prefix={<TeamOutlined />}
              suffix="条"
              valueStyle={{ color: '#6B4226' }}
            />
            <div style={{ marginTop: 8, fontSize: 12, color: '#999' }}>
              较上月 <span style={{ color: '#ff4d4f' }}><ArrowDownOutlined /> -2</span>
            </div>
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col xs={24} lg={16}>
          <Card title="近期动态">
            <div style={{ lineHeight: 2.5 }}>
              <p>📋 新增加盟申请 — 张先生（成都） — 2小时前</p>
              <p>📰 发布新闻 — 《醇香咖啡荣获2026年度最佳品牌》 — 5小时前</p>
              <p>🏪 新增门店 — 杭州西湖店 — 1天前</p>
              <p>☕ 更新产品 — 冰萃冷泡价格调整 — 2天前</p>
              <p>👤 新增用户 — 运营管理员 — 3天前</p>
            </div>
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="快捷操作">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <a href="#/products">☕ 添加新产品</a>
              <a href="#/news">📰 发布新闻</a>
              <a href="#/stores">🏪 添加门店</a>
              <a href="#/franchise">📋 审核加盟申请</a>
              <a href="#/users">👤 管理用户</a>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
