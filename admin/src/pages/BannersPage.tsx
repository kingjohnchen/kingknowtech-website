import { ImageUpload } from '@/components/ImageUpload';
import { useEffect, useState } from 'react';
import { Card, Table, Button, Space, Tag, Modal, Form, Input, Switch, message, Popconfirm, InputNumber } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import { contentApi, getErrorMessage } from '@/api/content';
import type { AdminBanner } from '@/api/content';

export function BannersPage() {
  const [banners, setBanners] = useState<AdminBanner[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState<AdminBanner | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [form] = Form.useForm();

  const fetchBanners = async () => {
    setLoading(true);
    try {
      const res = await contentApi.listBanners();
      setBanners(res.items ?? []);
    } catch (err) {
      message.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBanners();
  }, []);

  const handleEdit = (record: AdminBanner) => {
    setEditingBanner(record);
    form.setFieldsValue({
      title_zh: record.title_zh,
      title_en: record.title_en,
      subtitle_zh: record.subtitle_zh ?? '',
      subtitle_en: record.subtitle_en ?? '',
      image_url: record.image_url ?? '',
      link_url: record.link_url ?? '',
      position: record.position,
      sort_order: record.sort_order,
      is_active: record.is_active,
    });
    setModalOpen(true);
  };

  const handleCreate = () => {
    setEditingBanner(null);
    form.resetFields();
    form.setFieldsValue({ is_active: true, sort_order: 0, position: 'home' });
    setModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await contentApi.deleteBanner(id);
      message.success('删除成功');
      fetchBanners();
    } catch (err) {
      message.error(getErrorMessage(err));
    }
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setSubmitting(true);
      if (editingBanner) {
        await contentApi.updateBanner(editingBanner.id, values);
        message.success('更新成功');
      } else {
        await contentApi.createBanner(values);
        message.success('创建成功');
      }
      setModalOpen(false);
      fetchBanners();
    } catch (err) {
      // validateFields throws on validation failure; only show API errors
      if ((err as { errorFields?: unknown })?.errorFields) return;
      message.error(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const columns: ColumnsType<AdminBanner> = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '中文标题', dataIndex: 'title_zh' },
    { title: '英文标题', dataIndex: 'title_en', ellipsis: true },
    { title: '位置', dataIndex: 'position', width: 80 },
    { title: '链接', dataIndex: 'link_url', ellipsis: true },
    { title: '排序', dataIndex: 'sort_order', width: 60 },
    {
      title: '状态',
      dataIndex: 'is_active',
      width: 70,
      render: (v: boolean) => <Tag color={v ? 'green' : 'red'}>{v ? '启用' : '禁用'}</Tag>,
    },
    {
      title: '操作',
      width: 150,
      render: (_, record) => (
        <Space>
          <Button type="link" size="small" icon={<EditOutlined />} onClick={() => handleEdit(record)}>
            编辑
          </Button>
          <Popconfirm title="确认删除？" onConfirm={() => handleDelete(record.id)}>
            <Button type="link" size="small" danger icon={<DeleteOutlined />}>
              删除
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Card
      title="Banner管理"
      extra={
        <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>
          新增Banner
        </Button>
      }
    >
      <Table
        columns={columns}
        dataSource={banners}
        rowKey="id"
        loading={loading}
        pagination={{ pageSize: 10 }}
      />
      <Modal
        title={editingBanner ? '编辑Banner' : '新增Banner'}
        open={modalOpen}
        width={600}
        confirmLoading={submitting}
        onOk={handleSubmit}
        onCancel={() => setModalOpen(false)}
        destroyOnClose
      >
        <Form form={form} layout="vertical">
          <Form.Item name="title_zh" label="中文标题" rules={[{ required: true, message: '请输入中文标题' }]}>
            <Input placeholder="请输入中文标题" />
          </Form.Item>
          <Form.Item name="title_en" label="英文标题" rules={[{ required: true, message: '请输入英文标题' }]}>
            <Input placeholder="请输入英文标题" />
          </Form.Item>
          <Form.Item name="subtitle_zh" label="中文副标题">
            <Input placeholder="请输入中文副标题" />
          </Form.Item>
          <Form.Item name="subtitle_en" label="英文副标题">
            <Input placeholder="请输入英文副标题" />
          </Form.Item>
          <Form.Item name="image_url" label="轮播图片">
            <ImageUpload />
          </Form.Item>
          <Form.Item name="link_url" label="链接地址">
            <Input placeholder="如: /products" />
          </Form.Item>
          <Form.Item name="position" label="展示位置" rules={[{ required: true, message: '请选择展示位置' }]}>
            <Input placeholder="home / product / news" />
          </Form.Item>
          <Form.Item name="is_active" label="启用状态" valuePropName="checked" initialValue={true}>
            <Switch checkedChildren="启用" unCheckedChildren="禁用" />
          </Form.Item>
          <Form.Item name="sort_order" label="排序值" initialValue={0}>
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}
