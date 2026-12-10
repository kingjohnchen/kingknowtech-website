import { ImageUpload } from '@/components/ImageUpload';
import { useCallback, useEffect, useState } from 'react';
import { Card, Table, Button, Space, Tag, Modal, Form, Input, InputNumber, Select, Switch, message, Popconfirm } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import {
  contentApi,
  getErrorMessage,
  isDemoMode,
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

const mockCategories: CategoryOption[] = [
  { id: 1, name_zh: '数字化转型', name_en: 'Digital Transformation' },
  { id: 2, name_zh: '企业级物联网', name_en: 'Enterprise IoT' },
  { id: 3, name_zh: '光储充技术', name_en: 'Solar-Storage-Charging' },
  { id: 4, name_zh: '具身智能', name_en: 'Embodied Intelligence' },
  { id: 5, name_zh: '咨询服务', name_en: 'Consulting Services' },
];

const mockProducts: AdminProduct[] = [
  { id: 1, name_zh: '“速派电”充电', name_en: 'Super Electric Charge', brief_zh: '让补能更加智能，致力于构建高效、智能、覆盖广泛的充电网络', description_zh: '用户至上、智能、本分，成为用户最信赖的“电力快递员”', category_id: 1, price: 0, is_featured: true, is_active: true, sort_order: 1 },
  { id: 2, name_zh: '企业资源管理平台', name_en: 'ERP Platform', brief_zh: '一体化企业管理，让业务流程高效协同', category_id: 1, price: 199000, is_featured: true, is_active: true, sort_order: 2 },
  { id: 3, name_zh: '企业级物联网平台', name_en: 'Enterprise IoT Platform', brief_zh: '连接设备与业务，释放数据价值', category_id: 2, price: 158000, is_featured: true, is_active: true, sort_order: 3 },
  { id: 4, name_zh: '工业物联网网关', name_en: 'Industrial IoT Gateway', brief_zh: '打通设备壁垒，实现互联互通', category_id: 2, price: 88000, is_featured: true, is_active: true, sort_order: 4 },
  { id: 5, name_zh: '光储充一体化解决方案', name_en: 'Solar-Storage-Charging Solution', brief_zh: '清洁高效，构建绿色能源未来', category_id: 3, price: 58000, is_featured: false, is_active: true, sort_order: 5 },
  { id: 6, name_zh: '智慧能源管理平台', name_en: 'Smart Energy Platform', brief_zh: '能耗可视可管，优化用能效率', category_id: 3, price: 68000, is_featured: false, is_active: true, sort_order: 6 },
  { id: 7, name_zh: '具身智能开发平台', name_en: 'Embodied Intelligence Platform', brief_zh: '让智能走进物理世界', category_id: 4, price: 280000, is_featured: false, is_active: true, sort_order: 7 },
  { id: 8, name_zh: '智能机器人集成方案', name_en: 'Smart Robot Integration', brief_zh: '场景化机器人应用，提升作业效率', category_id: 4, price: 36000, is_featured: false, is_active: true, sort_order: 8 },
];

export function ProductsPage() {
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [categories, setCategories] = useState<CategoryOption[]>(mockCategories);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [form] = Form.useForm<ProductFormValues>();

  const loadProducts = useCallback(async () => {
    try {
      if (isDemoMode()) {
        setProducts(mockProducts);
        setCategories(mockCategories);
        return;
      }
      const [list, categoryList] = await Promise.all([
        contentApi.listProducts(),
        contentApi.getProductCategories(),
      ]);
      setProducts(list.items.map(item => ({ ...item, price: Number(item.price) })));
      setCategories(categoryList);
    } catch (error) {
      message.error(getErrorMessage(error));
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
      <Table columns={columns} dataSource={products} rowKey="id" pagination={{ pageSize: 10 }} />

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
