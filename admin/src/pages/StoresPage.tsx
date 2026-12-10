import { ImageUpload } from '@/components/ImageUpload';
import { useCallback, useEffect, useState } from 'react';
import { Card, Table, Button, Space, Tag, Modal, Form, Input, Switch, message, Popconfirm, Spin } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import {
  contentApi,
  getErrorMessage,
  type AdminStore,
} from '@/api/content';

interface StoreFormValues {
  name: string;
  province?: string;
  city?: string;
  district?: string;
  address: string;
  phone?: string;
  business_hours?: string;
  cover_image?: string;
  is_active?: boolean;
}

export function StoresPage() {
  const [stores, setStores] = useState<AdminStore[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [form] = Form.useForm<StoreFormValues>();

  const loadStores = useCallback(async () => {
    setLoading(true);
    try {
      const list = await contentApi.listStores();
      setStores(list.items);
    } catch (error) {
      message.error(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void loadStores(); }, [loadStores]);

  const columns: ColumnsType<AdminStore> = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '网点名称', dataIndex: 'name' },
    { title: '城市', dataIndex: 'city', render: (v: string) => <Tag>{v || '-'}</Tag> },
    { title: '地址', dataIndex: 'address', ellipsis: true },
    { title: '电话', dataIndex: 'phone' },
    { title: '工作时间', dataIndex: 'business_hours' },
    { title: '状态', dataIndex: 'is_active', render: (v: boolean) => <Tag color={v ? 'green' : 'red'}>{v ? '服务中' : '已关闭'}</Tag> },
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

  const handleOpen = (record?: AdminStore) => {
    setEditingId(record?.id ?? null);
    form.resetFields();
    if (record) {
      form.setFieldsValue({
        name: record.name,
        province: record.province || '',
        city: record.city || '',
        district: record.district || '',
        address: record.address,
        phone: record.phone || '',
        business_hours: record.business_hours || '',
        is_active: record.is_active,
      });
    } else {
      form.setFieldsValue({ is_active: true });
    }
    setModalOpen(true);
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setSubmitting(true);
      const payload = {
        name: values.name,
        province: values.province || '',
        city: values.city || '',
        district: values.district || '',
        address: values.address,
        phone: values.phone || '',
        business_hours: values.business_hours || '',
        cover_image: values.cover_image || '',
        is_active: values.is_active !== false,
      };
      if (editingId) {
        await contentApi.updateStore(editingId, payload);
      } else {
        await contentApi.createStore(payload);
      }
      message.success(editingId ? '网点已更新' : '网点已新增');
      setModalOpen(false);
      await loadStores();
    } catch (error) {
      message.error(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await contentApi.deleteStore(id);
      message.success('已删除');
      await loadStores();
    } catch (error) {
      message.error(getErrorMessage(error));
    }
  };

  return (
    <Card
      title="网点管理"
      extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpen()}>新增网点</Button>}
    >
      <Spin spinning={loading}>
        <Table columns={columns} dataSource={stores} rowKey="id" pagination={{ pageSize: 10 }} />
      </Spin>
      <Modal
        title={editingId ? '编辑网点' : '新增网点'}
        open={modalOpen}
        width={600}
        onOk={handleSubmit}
        confirmLoading={submitting}
        onCancel={() => setModalOpen(false)}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="网点名称" rules={[{ required: true, message: '请输入网点名称' }]}>
            <Input placeholder="请输入网点名称" />
          </Form.Item>
          <Form.Item name="province" label="省份">
            <Input placeholder="如：浙江" />
          </Form.Item>
          <Form.Item name="city" label="城市">
            <Input placeholder="如：宁波" />
          </Form.Item>
          <Form.Item name="district" label="区县">
            <Input placeholder="如：江北区" />
          </Form.Item>
          <Form.Item name="address" label="详细地址" rules={[{ required: true, message: '请输入详细地址' }]}>
            <Input placeholder="请输入详细地址" />
          </Form.Item>
          <Form.Item name="cover_image" label="封面图片">
            <ImageUpload />
          </Form.Item>
          <Form.Item name="phone" label="联系电话">
            <Input placeholder="请输入联系电话" />
          </Form.Item>
          <Form.Item name="business_hours" label="工作时间">
            <Input placeholder="如：09:00-18:00" />
          </Form.Item>
          <Form.Item name="is_active" label="营业状态" valuePropName="checked">
            <Switch checkedChildren="服务中" unCheckedChildren="已关闭" />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}
