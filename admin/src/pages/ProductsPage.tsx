import { useState } from 'react';
import { Card, Table, Button, Space, Tag, Modal, Form, Input, InputNumber, Select, Switch, message, Popconfirm } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

interface ProductRecord {
  id: number;
  name_zh: string;
  name_en: string;
  category: string;
  price: number;
  is_featured: boolean;
  is_active: boolean;
  sort_order: number;
  created_at: string;
}

const mockProducts: ProductRecord[] = [
  { id: 1, name_zh: '经典拿铁', name_en: 'Classic Latte', category: '经典咖啡', price: 32, is_featured: true, is_active: true, sort_order: 1, created_at: '2026-01-15' },
  { id: 2, name_zh: '醇香摩卡', name_en: 'Mocha', category: '经典咖啡', price: 36, is_featured: true, is_active: true, sort_order: 2, created_at: '2026-01-15' },
  { id: 3, name_zh: '手冲单品', name_en: 'Pour Over', category: '经典咖啡', price: 42, is_featured: true, is_active: true, sort_order: 3, created_at: '2026-02-10' },
  { id: 4, name_zh: '冰萃冷泡', name_en: 'Cold Brew', category: '特调饮品', price: 28, is_featured: true, is_active: true, sort_order: 4, created_at: '2026-03-01' },
  { id: 5, name_zh: '焦糖玛奇朵', name_en: 'Caramel Macchiato', category: '特调饮品', price: 35, is_featured: false, is_active: true, sort_order: 5, created_at: '2026-03-15' },
  { id: 6, name_zh: '抹茶拿铁', name_en: 'Matcha Latte', category: '非咖啡饮品', price: 30, is_featured: false, is_active: true, sort_order: 6, created_at: '2026-04-01' },
];

export function ProductsPage() {
  const [products] = useState(mockProducts);
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();

  const columns: ColumnsType<ProductRecord> = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '中文名', dataIndex: 'name_zh' },
    { title: '英文名', dataIndex: 'name_en' },
    { title: '分类', dataIndex: 'category', render: (v: string) => <Tag>{v}</Tag> },
    { title: '价格', dataIndex: 'price', render: (v: number) => `¥${v}` },
    { title: '招牌', dataIndex: 'is_featured', render: (v: boolean) => v ? <Tag color="gold">招牌</Tag> : '-' },
    { title: '状态', dataIndex: 'is_active', render: (v: boolean) => <Tag color={v ? 'green' : 'red'}>{v ? '上架' : '下架'}</Tag> },
    { title: '排序', dataIndex: 'sort_order', width: 60 },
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
      title="产品管理"
      extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => { form.resetFields(); setModalOpen(true); }}>新增产品</Button>}
    >
      <Table columns={columns} dataSource={products} rowKey="id" pagination={{ pageSize: 10 }} />

      <Modal title="新增产品" open={modalOpen} width={600} onOk={() => { message.success('操作成功'); setModalOpen(false); }} onCancel={() => setModalOpen(false)}>
        <Form form={form} layout="vertical">
          <Form.Item name="name_zh" label="中文名称" rules={[{ required: true }]}>
            <Input placeholder="请输入中文名称" />
          </Form.Item>
          <Form.Item name="name_en" label="英文名称">
            <Input placeholder="请输入英文名称" />
          </Form.Item>
          <Form.Item name="category_id" label="产品分类" rules={[{ required: true }]}>
            <Select placeholder="请选择分类">
              <Select.Option value={1}>经典咖啡</Select.Option>
              <Select.Option value={2}>特调饮品</Select.Option>
              <Select.Option value={3}>非咖啡饮品</Select.Option>
              <Select.Option value={4}>甜点</Select.Option>
              <Select.Option value={5}>轻食</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="price" label="价格" rules={[{ required: true }]}>
            <InputNumber prefix="¥" min={0} style={{ width: '100%' }} placeholder="请输入价格" />
          </Form.Item>
          <Form.Item name="brief_zh" label="简要描述">
            <Input.TextArea rows={2} placeholder="请输入简要描述" />
          </Form.Item>
          <Form.Item name="is_featured" label="招牌推荐" valuePropName="checked">
            <Switch checkedChildren="是" unCheckedChildren="否" />
          </Form.Item>
          <Form.Item name="is_active" label="上架状态" valuePropName="checked" initialValue={true}>
            <Switch checkedChildren="上架" unCheckedChildren="下架" />
          </Form.Item>
          <Form.Item name="sort_order" label="排序值" initialValue={0}>
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}
