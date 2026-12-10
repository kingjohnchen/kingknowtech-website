import { ImageUpload } from '@/components/ImageUpload';
import { useCallback, useEffect, useState } from 'react';
import { Card, Table, Button, Space, Tag, Modal, Form, Input, InputNumber, Select, Switch, message, Popconfirm, Spin } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import {
  contentApi,
  getErrorMessage,
  type AdminProduct,
  type CategoryOption,
} from '@/api/content';

interface ProductFormValues {
  name_zh: string;
  name_en: string;
  category_id: number;
  price: number;
  brief_zh?: string;
  description_zh?: string;
  is_featured?: boolean;
  is_active?: boolean;
  sort_order?: number;
  cover_image?: string;
}

export function ProductsPage() {
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [categories, setCategories] = useState<CategoryOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [form] = Form.useForm<ProductFormValues>();

  const loadProducts = useCallback(async () => {
    setLoading(true);
    try {
      const [list, categoryList] = await Promise.all([
        contentApi.listProducts(),
        contentApi.getProductCategories(),
      ]);
      setProducts(list.items.map(item => ({ ...item, price: Number(item.price) })));
      setCategories(categoryList);
    } catch (error) {
      message.error(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void loadProducts(); }, [loadProducts]);

  const categoryName = (id: number) => categories.find(c => c.id === id)?.name_zh || '-';

  const columns: ColumnsType<AdminProduct> = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '中文名', dataIndex: 'name_zh' },
    { title: '英文名', dataIndex: 'name_en' },
    { title: '分类', dataIndex: 'category_id', render: (v: number) => <Tag>{categoryName(v)}</Tag> },
    { title: '报价', dataIndex: 'price', render: (v: number) => `¥${Number(v)}` },
    { title: '热门', dataIndex: 'is_featured', render: (v: boolean) => v ? <Tag color="gold">热门</Tag> : '-' },
    { title: '状态', dataIndex: 'is_active', render: (v: boolean) => <Tag color={v ? 'green' : 'red'}>{v ? '上架' : '下架'}</Tag> },
    { title: '排序', dataIndex: 'sort_order', width: 60 },
    {
      title: '操作',
      width: 150,
      render: (_, record) => (
        <Space>
          <Button type="link" size="small" icon={<EditOutlined />} onClick={() => handleOpen(record)}>编辑</Button>
          <Popconfirm title="确认删除？" onConfirm={() => handleDelete(record.id)}>
            <Button type="link" size="small" danger icon={<DeleteOutlined />}>删除</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const handleOpen = (record?: AdminProduct) => {
    setEditingId(record?.id ?? null);
    form.resetFields();
    if (record) {
      form.setFieldsValue({
        name_zh: record.name_zh,
        name_en: record.name_en,
        category_id: record.category_id,
        price: Number(record.price),
        brief_zh: record.brief_zh || '',
        description_zh: record.description_zh || '',
        is_featured: record.is_featured,
        is_active: record.is_active,
        sort_order: record.sort_order,
      });
    } else {
      form.setFieldsValue({ is_active: true, sort_order: 0 });
    }
    setModalOpen(true);
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setSubmitting(true);
      const payload = {
        name_zh: values.name_zh,
        name_en: values.name_en,
        category_id: values.category_id,
        price: values.price,
        brief_zh: values.brief_zh || '',
        description_zh: values.description_zh || '',
        is_featured: !!values.is_featured,
        is_active: values.is_active !== false,
        sort_order: values.sort_order ?? 0,
        cover_image: values.cover_image || '',
      };
      if (editingId) {
        await contentApi.updateProduct(editingId, payload);
      } else {
        await contentApi.createProduct(payload);
      }
      message.success(editingId ? '产品已更新' : '产品已新增');
      setModalOpen(false);
      await loadProducts();
    } catch (error) {
      message.error(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await contentApi.deleteProduct(id);
      message.success('已删除');
      await loadProducts();
    } catch (error) {
      message.error(getErrorMessage(error));
    }
  };

  return (
    <Card
      title="产品管理"
      extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpen()}>新增产品</Button>}
    >
      <Spin spinning={loading}>
        <Table columns={columns} dataSource={products} rowKey="id" pagination={{ pageSize: 10 }} />
      </Spin>
      <Modal
        title={editingId ? '编辑产品' : '新增产品'}
        open={modalOpen}
        width={600}
        onOk={handleSubmit}
        confirmLoading={submitting}
        onCancel={() => setModalOpen(false)}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name_zh" label="中文名称" rules={[{ required: true, message: '请输入中文名称' }]}>
            <Input placeholder="请输入中文名称" />
          </Form.Item>
          <Form.Item name="name_en" label="英文名称" rules={[{ required: true, message: '请输入英文名称' }]}>
            <Input placeholder="请输入英文名称" />
          </Form.Item>
          <Form.Item name="category_id" label="服务分类" rules={[{ required: true, message: '请选择分类' }]}>
            <Select placeholder="请选择分类">
              {categories.map(c => <Select.Option key={c.id} value={c.id}>{c.name_zh}</Select.Option>)}
            </Select>
          </Form.Item>
          <Form.Item name="price" label="报价" rules={[{ required: true, message: '请输入报价' }]}>
            <InputNumber prefix="¥" min={0} style={{ width: '100%' }} placeholder="请输入报价" />
          </Form.Item>
          <Form.Item name="cover_image" label="封面图片">
            <ImageUpload />
          </Form.Item>
          <Form.Item name="brief_zh" label="简要描述">
            <Input.TextArea rows={2} placeholder="请输入简要描述" />
          </Form.Item>
          <Form.Item name="description_zh" label="详细描述">
            <Input.TextArea rows={4} placeholder="请输入详细描述" />
          </Form.Item>
          <Form.Item name="is_featured" label="核心服务" valuePropName="checked">
            <Switch checkedChildren="是" unCheckedChildren="否" />
          </Form.Item>
          <Form.Item name="is_active" label="上架状态" valuePropName="checked">
            <Switch checkedChildren="上架" unCheckedChildren="下架" />
          </Form.Item>
          <Form.Item name="sort_order" label="排序值">
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}
