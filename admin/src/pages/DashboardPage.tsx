import { Card, Col, Row, Statistic } from 'antd';
import {
  ShopOutlined,
  FileTextOutlined,
  CodeOutlined,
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
              title="服务客户"
              value={200}
              prefix={<ShopOutlined />}
              suffix="家"
              valueStyle={{ color: '#1677FF' }}
            />
            <div style={{ marginTop: 8, fontSize: 12, color: '#999' }}>
              较上月 <span style={{ color: '#52c41a' }}><ArrowUpOutlined /> +5</span>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="服务总数"
              value={48}
              prefix={<CodeOutlined />}
              suffix="款"
              valueStyle={{ color: '#1677FF' }}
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
              valueStyle={{ color: '#1677FF' }}
            />
            <div style={{ marginTop: 8, fontSize: 12, color: '#999' }}>
              较上月 <span style={{ color: '#52c41a' }}><ArrowUpOutlined /> +12</span>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="合作申请"
              value={23}
              prefix={<TeamOutlined />}
              suffix="条"
              valueStyle={{ color: '#1677FF' }}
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
              <p>📋 新增合作申请 — 张先生（成都） — 2小时前</p>
              <p>📰 发布新闻 — 《锦囊信息荣获2026年度优秀服务商》 — 5小时前</p>
              <p>🏪 新增网点 — 杭州分公司 — 1天前</p>
              <p>🔧 更新服务 — 数据分析平台报价调整 — 2天前</p>
              <p>👤 新增用户 — 运营管理员 — 3天前</p>
            </div>
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="快捷操作">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <a href="#/products">🔧 添加新服务</a>
              <a href="#/news">📰 发布新闻</a>
              <a href="#/stores">🏪 添加网点</a>
              <a href="#/franchise">📋 审核合作申请</a>
              <a href="#/users">👤 管理用户</a>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
