import { useState } from 'react';
import { Card, Table, Button, Space, Tag, Modal, Form, Input, Select, Switch, message, Popconfirm } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

interface NewsRecord {
  id: number;
  title_zh: string;
  category: string;
  is_published: boolean;
  published_at: string;
  created_at: string;
}

const mockNews: NewsRecord[] = [
  { id: 1, title_zh: '醇香咖啡荣获"2026年度最佳咖啡连锁品牌"', category: '企业新闻', is_published: true, published_at: '2026-08-15', created_at: '2026-08-14' },
  { id: 2, title_zh: '第200家门店落户成都太古里', category: '门店动态', is_published: true, published_at: '2026-08-10', created_at: '2026-08-09' },
  { id: 3, title_zh: '2026年中国咖啡市场趋势报告', category: '行业资讯', is_published: true, published_at: '2026-08-05', created_at: '2026-08-04' },
  { id: 4, title_zh: '醇香咖啡与云南咖啡产区达成战略合作', category: '企业新闻', is_published: true, published_at: '2026-07-28', created_at: '2026-07-27' },
  { id: 5, title_zh: '夏季新品发布会：冰爽系列惊艳亮相', category: '企业新闻', is_published: true, published_at: '2026-07-20', created_at: '2026-07-19' },
];

export function NewsPage() {
  const [news] = useState(mockNews);
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();

  const columns: ColumnsType<NewsRecord> = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '标题', dataIndex: 'title_zh', ellipsis: true },
    { title: '分类', dataIndex: 'category', render: (v: string) => <Tag color="blue">{v}</Tag> },
    { title: '状态', dataIndex: 'is_published', render: (v: boolean) => <Tag color={v ? 'green' : 'default'}>{v ? '已发布' : '草稿'}</Tag> },
    { title: '发布日期', dataIndex: 'published_at' },
    {
      title: '操作',
      width: 150,
      render: () => (
        <Space>
          <Button type="link" size="small" icon={<EditOutlined />}>编辑</Button>
          <Popconfirm title="确认删除？" onConfirm={() => message.success('已删除')}>
            <Button type="link" size="small" danger icon={<DeleteOutlined />}>删除</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Card
      title="新闻管理"
      extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => { form.resetFields(); setModalOpen(true); }}>发布新闻</Button>}
    >
      <Table columns={columns} dataSource={news} rowKey="id" pagination={{ pageSize: 10 }} />

      <Modal title="发布新闻" open={modalOpen} width={700} onOk={() => { message.success('操作成功'); setModalOpen(false); }} onCancel={() => setModalOpen(false)}>
        <Form form={form} layout="vertical">
          <Form.Item name="title_zh" label="中文标题" rules={[{ required: true }]}>
            <Input placeholder="请输入新闻标题" />
          </Form.Item>
          <Form.Item name="title_en" label="英文标题">
            <Input placeholder="请输入英文标题" />
          </Form.Item>
          <Form.Item name="category_id" label="新闻分类" rules={[{ required: true }]}>
            <Select placeholder="请选择分类">
              <Select.Option value={1}>企业新闻</Select.Option>
              <Select.Option value={2}>行业资讯</Select.Option>
              <Select.Option value={3}>门店动态</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="summary_zh" label="摘要">
            <Input.TextArea rows={3} placeholder="请输入新闻摘要" />
          </Form.Item>
          <Form.Item name="content_zh" label="正文内容">
            <Input.TextArea rows={8} placeholder="请输入新闻正文" />
          </Form.Item>
          <Form.Item name="is_published" label="发布状态" valuePropName="checked">
            <Switch checkedChildren="发布" unCheckedChildren="草稿" />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}
