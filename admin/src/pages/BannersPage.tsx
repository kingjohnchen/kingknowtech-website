import { useState } from 'react';
import { Card, Table, Button, Space, Tag, Modal, Form, Input, Switch, message, Popconfirm } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

interface BannerRecord {
  id: number;
  title_zh: string;
  subtitle_zh: string;
  link_url: string;
  sort_order: number;
  is_active: boolean;
}

const mockBanners: BannerRecord[] = [
  { id: 1, title_zh: '百年传承，匠心烘焙', subtitle_zh: '醇香咖啡，为您带来每一刻的美好时光', link_url: '/products', sort_order: 1, is_active: true },
  { id: 2, title_zh: '源自1905年的咖啡传奇', subtitle_zh: '了解我们的品牌故事', link_url: '/about', sort_order: 2, is_active: true },
  { id: 3, title_zh: '携手共创咖啡事业', subtitle_zh: '200+门店，50+城市，期待您的加入', link_url: '/franchise', sort_order: 3, is_active: true },
];

export function BannersPage() {
  const [banners] = useState(mockBanners);
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();

  const columns: ColumnsType<BannerRecord> = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '标题', dataIndex: 'title_zh' },
    { title: '副标题', dataIndex: 'subtitle_zh', ellipsis: true },
    { title: '链接', dataIndex: 'link_url' },
    { title: '排序', dataIndex: 'sort_order', width: 60 },
    { title: '状态', dataIndex: 'is_active', render: (v: boolean) => <Tag color={v ? 'green' : 'red'}>{v ? '启用' : '禁用'}</Tag> },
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
      title="Banner管理"
      extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => { form.resetFields(); setModalOpen(true); }}>新增Banner</Button>}
    >
      <Table columns={columns} dataSource={banners} rowKey="id" pagination={{ pageSize: 10 }} />

      <Modal title="新增Banner" open={modalOpen} width={600} onOk={() => { message.success('操作成功'); setModalOpen(false); }} onCancel={() => setModalOpen(false)}>
        <Form form={form} layout="vertical">
          <Form.Item name="title_zh" label="中文标题" rules={[{ required: true }]}>
            <Input placeholder="请输入标题" />
          </Form.Item>
          <Form.Item name="subtitle_zh" label="副标题">
            <Input placeholder="请输入副标题" />
          </Form.Item>
          <Form.Item name="link_url" label="链接地址">
            <Input placeholder="如: /products" />
          </Form.Item>
          <Form.Item name="link_text_zh" label="按钮文字">
            <Input placeholder="如: 了解更多" />
          </Form.Item>
          <Form.Item name="is_active" label="启用状态" valuePropName="checked" initialValue={true}>
            <Switch checkedChildren="启用" unCheckedChildren="禁用" />
          </Form.Item>
          <Form.Item name="sort_order" label="排序值" initialValue={0}>
            <Input type="number" min={0} />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}
