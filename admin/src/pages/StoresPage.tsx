import { useState } from 'react';
import { Card, Table, Button, Space, Tag, Modal, Form, Input, Select, Switch, message, Popconfirm } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

interface StoreRecord {
  id: number;
  name: string;
  city: string;
  address: string;
  phone: string;
  business_hours: string;
  is_active: boolean;
}

const mockStores: StoreRecord[] = [
  { id: 1, name: '南京东路旗舰店', city: '上海', address: '上海市黄浦区南京东路100号', phone: '021-6321-8888', business_hours: '07:00-23:00', is_active: true },
  { id: 2, name: '国贸店', city: '北京', address: '北京市朝阳区建国门外大街1号', phone: '010-6505-8888', business_hours: '08:00-22:00', is_active: true },
  { id: 3, name: '太古里店', city: '成都', address: '成都市锦江区中纱帽街8号', phone: '028-8666-8888', business_hours: '08:00-23:00', is_active: true },
  { id: 4, name: '西湖店', city: '杭州', address: '杭州市上城区南山路147号', phone: '0571-8706-8888', business_hours: '07:30-22:30', is_active: true },
  { id: 5, name: '天河城店', city: '广州', address: '广州市天河区天河路208号', phone: '020-8559-8888', business_hours: '08:00-22:00', is_active: true },
  { id: 6, name: '华强北店', city: '深圳', address: '深圳市福田区华强北路1019号', phone: '0755-8376-8888', business_hours: '07:30-22:30', is_active: true },
];

export function StoresPage() {
  const [stores] = useState(mockStores);
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();

  const columns: ColumnsType<StoreRecord> = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '门店名称', dataIndex: 'name' },
    { title: '城市', dataIndex: 'city', render: (v: string) => <Tag>{v}</Tag> },
    { title: '地址', dataIndex: 'address', ellipsis: true },
    { title: '电话', dataIndex: 'phone' },
    { title: '营业时间', dataIndex: 'business_hours' },
    { title: '状态', dataIndex: 'is_active', render: (v: boolean) => <Tag color={v ? 'green' : 'red'}>{v ? '营业中' : '已关闭'}</Tag> },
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
      title="门店管理"
      extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => { form.resetFields(); setModalOpen(true); }}>新增门店</Button>}
    >
      <Table columns={columns} dataSource={stores} rowKey="id" pagination={{ pageSize: 10 }} />

      <Modal title="新增门店" open={modalOpen} width={600} onOk={() => { message.success('操作成功'); setModalOpen(false); }} onCancel={() => setModalOpen(false)}>
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="门店名称" rules={[{ required: true }]}>
            <Input placeholder="请输入门店名称" />
          </Form.Item>
          <Form.Item name="province" label="省份" rules={[{ required: true }]}>
            <Input placeholder="请输入省份" />
          </Form.Item>
          <Form.Item name="city" label="城市" rules={[{ required: true }]}>
            <Select placeholder="请选择城市">
              <Select.Option value="上海">上海</Select.Option>
              <Select.Option value="北京">北京</Select.Option>
              <Select.Option value="广州">广州</Select.Option>
              <Select.Option value="深圳">深圳</Select.Option>
              <Select.Option value="成都">成都</Select.Option>
              <Select.Option value="杭州">杭州</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="address" label="详细地址" rules={[{ required: true }]}>
            <Input placeholder="请输入详细地址" />
          </Form.Item>
          <Form.Item name="phone" label="联系电话" rules={[{ required: true }]}>
            <Input placeholder="请输入联系电话" />
          </Form.Item>
          <Form.Item name="business_hours" label="营业时间">
            <Input placeholder="如: 08:00-22:00" />
          </Form.Item>
          <Form.Item name="is_active" label="营业状态" valuePropName="checked" initialValue={true}>
            <Switch checkedChildren="营业中" unCheckedChildren="已关闭" />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}
